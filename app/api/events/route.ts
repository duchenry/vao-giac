import { createSupabaseAdmin } from "@/app/lib/supabaseAdmin";
import { NextResponse } from "next/server";

const ALLOWED_EVENT_NAMES = new Set([
  "landing_page_viewed",
  "quiz_started",
  "quiz_step_completed",
  "quiz_completed",
  "result_viewed",
  "lead_modal_opened",
  "audio_preview_started",
  "audio_preview_stopped",
  "audio_preview_completed",
  "messenger_receive_clicked",
  "email_receive_option_clicked",
  "session_email_queued",
  "listen_page_viewed",
  "full_audio_started",
  "full_audio_paused",
  "full_audio_completed",
  "guide_opened",
  "affiliate_clicked",
]);

const MAX_REQUEST_BYTES = 16_384;
const MAX_METADATA_BYTES = 8_192;
const MAX_ID_LENGTH = 128;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 90;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

type EventRequestBody = {
  anonymousId?: unknown;
  eventName?: unknown;
  resultId?: unknown;
  comboId?: unknown;
  productId?: unknown;
  metadata?: unknown;
};

type OptionalStringResult =
  | {
      valid: true;
      value: string | null;
    }
  | {
      valid: false;
      value: null;
    };

const rateLimitStore = new Map<
  string,
  RateLimitEntry
>();

let requestsSinceCleanup = 0;

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders?: HeadersInit,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function getClientKey(
  request: Request,
): string {
  const forwardedAddress =
    request.headers
      .get(
        "x-nf-client-connection-ip",
      )
      ?.trim() ||
    request.headers
      .get("cf-connecting-ip")
      ?.trim() ||
    request.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      ?.trim();

  return (
    forwardedAddress ||
    "unknown-client"
  ).slice(0, MAX_ID_LENGTH);
}

function cleanExpiredRateLimits(
  now: number,
) {
  requestsSinceCleanup += 1;

  if (
    requestsSinceCleanup < 100 &&
    rateLimitStore.size < 5_000
  ) {
    return;
  }

  requestsSinceCleanup = 0;

  rateLimitStore.forEach(
    (entry, key) => {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    },
  );
}

function consumeRateLimit(
  key: string,
): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();

  cleanExpiredRateLimits(now);

  const existing =
    rateLimitStore.get(key);

  if (
    !existing ||
    existing.resetAt <= now
  ) {
    rateLimitStore.set(key, {
      count: 1,
      resetAt:
        now +
        RATE_LIMIT_WINDOW_MS,
    });

    return {
      allowed: true,
      retryAfterSeconds: 0,
    };
  }

  if (
    existing.count >=
    RATE_LIMIT_MAX_REQUESTS
  ) {
    return {
      allowed: false,
      retryAfterSeconds:
        Math.max(
          1,
          Math.ceil(
            (existing.resetAt -
              now) /
              1_000,
          ),
        ),
    };
  }

  existing.count += 1;

  rateLimitStore.set(
    key,
    existing,
  );

  return {
    allowed: true,
    retryAfterSeconds: 0,
  };
}

function parseOptionalString(
  value: unknown,
): OptionalStringResult {
  if (
    value === undefined ||
    value === null
  ) {
    return {
      valid: true,
      value: null,
    };
  }

  if (typeof value !== "string") {
    return {
      valid: false,
      value: null,
    };
  }

  const normalized =
    value.trim();

  if (!normalized) {
    return {
      valid: true,
      value: null,
    };
  }

  if (
    normalized.length >
    MAX_ID_LENGTH
  ) {
    return {
      valid: false,
      value: null,
    };
  }

  return {
    valid: true,
    value: normalized,
  };
}

function isRecord(
  value: unknown,
): value is Record<
  string,
  unknown
> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getJsonByteLength(
  value: unknown,
) {
  return new TextEncoder().encode(
    JSON.stringify(value),
  ).byteLength;
}

export async function POST(
  request: Request,
) {
  const contentType =
    request.headers.get(
      "content-type",
    ) ?? "";

  if (
    !contentType
      .toLowerCase()
      .startsWith(
        "application/json",
      )
  ) {
    return jsonResponse(
      {
        error:
          "Content-Type must be application/json.",
      },
      415,
    );
  }

  const contentLength =
    Number(
      request.headers.get(
        "content-length",
      ) ?? "0",
    );

  if (
    Number.isFinite(
      contentLength,
    ) &&
    contentLength >
      MAX_REQUEST_BYTES
  ) {
    return jsonResponse(
      {
        error:
          "Request is too large.",
      },
      413,
    );
  }

  const rateLimit =
    consumeRateLimit(
      getClientKey(request),
    );

  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        error:
          "Too many requests.",
      },
      429,
      {
        "Retry-After":
          rateLimit.retryAfterSeconds.toString(),
      },
    );
  }

  let body: EventRequestBody;

  try {
    const parsedBody: unknown =
      await request.json();

    if (!isRecord(parsedBody)) {
      return jsonResponse(
        {
          error:
            "Invalid request body.",
        },
        400,
      );
    }

    if (
      getJsonByteLength(
        parsedBody,
      ) > MAX_REQUEST_BYTES
    ) {
      return jsonResponse(
        {
          error:
            "Request is too large.",
        },
        413,
      );
    }

    body = parsedBody;
  } catch {
    return jsonResponse(
      {
        error:
          "Invalid JSON body.",
      },
      400,
    );
  }

  const eventName =
    typeof body.eventName ===
    "string"
      ? body.eventName.trim()
      : "";

  if (
    !eventName ||
    !ALLOWED_EVENT_NAMES.has(
      eventName,
    )
  ) {
    return jsonResponse(
      {
        error:
          "Unsupported eventName.",
      },
      400,
    );
  }

  const anonymousId =
    parseOptionalString(
      body.anonymousId,
    );

  const resultId =
    parseOptionalString(
      body.resultId,
    );

  const comboId =
    parseOptionalString(
      body.comboId,
    );

  const productId =
    parseOptionalString(
      body.productId,
    );

  if (
    !anonymousId.valid ||
    !resultId.valid ||
    !comboId.valid ||
    !productId.valid
  ) {
    return jsonResponse(
      {
        error:
          "One or more identifiers are invalid.",
      },
      400,
    );
  }

  const metadata =
    body.metadata === undefined
      ? {}
      : body.metadata;

  if (!isRecord(metadata)) {
    return jsonResponse(
      {
        error:
          "metadata must be an object.",
      },
      400,
    );
  }

  if (
    getJsonByteLength(metadata) >
    MAX_METADATA_BYTES
  ) {
    return jsonResponse(
      {
        error:
          "metadata is too large.",
      },
      413,
    );
  }

  try {
    const supabase =
      createSupabaseAdmin();

    const { error } =
      await supabase
        .from("events")
        .insert({
          anonymous_id:
            anonymousId.value,
          event_name:
            eventName,
          result_id:
            resultId.value,
          combo_id:
            comboId.value,
          product_id:
            productId.value,
          metadata,
        });

    if (error) {
      console.error(
        "Event insert error:",
        error,
      );

      return jsonResponse(
        {
          error:
            "Cannot save event.",
        },
        500,
      );
    }

    return jsonResponse({
      ok: true,
    });
  } catch (error) {
    console.error(
      "Event API error:",
      error,
    );

    return jsonResponse(
      {
        error:
          "Có lỗi xảy ra.",
      },
      500,
    );
  }
}