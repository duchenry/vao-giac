const ANONYMOUS_ID_KEY =
  "vao_giac_anonymous_id";

const ATTRIBUTION_STORAGE_KEY =
  "vao_giac_attribution";

const MAX_ANONYMOUS_ID_LENGTH = 128;
const MAX_ATTRIBUTION_VALUE_LENGTH = 200;

let memoryAnonymousId = "";

export type ClientEventName =
  | "landing_page_viewed"
  | "quiz_started"
  | "quiz_step_completed"
  | "quiz_completed"
  | "result_viewed"
  | "lead_modal_opened"
  | "audio_preview_started"
  | "audio_preview_stopped"
  | "audio_preview_completed"
  | "messenger_receive_clicked"
  | "email_receive_option_clicked"
  | "session_email_queued"
  | "listen_page_viewed"
  | "full_audio_started"
  | "full_audio_paused"
  | "full_audio_completed"
  | "guide_opened"
  | "affiliate_clicked";

export type TrackEventInput = {
  eventName: ClientEventName;
  resultId?: string;
  comboId?: string;
  productId?: string;
  metadata?: Record<string, unknown>;
};

type AttributionMetadata = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  landingPath?: string;
  referrerHost?: string;
};

function createAnonymousId() {
  if (
    typeof crypto !== "undefined" &&
    "randomUUID" in crypto
  ) {
    return crypto.randomUUID();
  }

  return `anon_${Date.now()}_${Math.random()
    .toString(16)
    .slice(2)}`;
}

function getMemoryAnonymousId() {
  if (!memoryAnonymousId) {
    memoryAnonymousId =
      createAnonymousId();
  }

  return memoryAnonymousId;
}

export function getAnonymousId() {
  if (typeof window === "undefined") {
    return "";
  }

  try {
    const existingId =
      window.localStorage.getItem(
        ANONYMOUS_ID_KEY,
      );

    if (
      existingId &&
      existingId.length <=
        MAX_ANONYMOUS_ID_LENGTH
    ) {
      return existingId;
    }

    const newId =
      createAnonymousId();

    window.localStorage.setItem(
      ANONYMOUS_ID_KEY,
      newId,
    );

    return newId;
  } catch {
    /**
     * Một số trình duyệt hoặc chế độ
     * riêng tư có thể chặn localStorage.
     * Giữ ID trong bộ nhớ để tracking
     * vẫn hoạt động trong phiên hiện tại.
     */
    return getMemoryAnonymousId();
  }
}

function sanitizeAttributionValue(
  value: string | null | undefined,
) {
  if (!value) return undefined;

  const cleanValue = value
    .trim()
    .slice(0, MAX_ATTRIBUTION_VALUE_LENGTH);

  return cleanValue || undefined;
}

function getReferrerHost() {
  if (
    typeof document === "undefined" ||
    !document.referrer
  ) {
    return undefined;
  }

  try {
    return sanitizeAttributionValue(
      new URL(document.referrer).hostname,
    );
  } catch {
    return undefined;
  }
}

function readStoredAttribution():
  | AttributionMetadata
  | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const storedValue =
      window.sessionStorage.getItem(
        ATTRIBUTION_STORAGE_KEY,
      );

    if (!storedValue) {
      return undefined;
    }

    const parsedValue =
      JSON.parse(storedValue);

    if (
      typeof parsedValue !== "object" ||
      parsedValue === null ||
      Array.isArray(parsedValue)
    ) {
      return undefined;
    }

    return parsedValue as AttributionMetadata;
  } catch {
    return undefined;
  }
}

function saveAttribution(
  attribution: AttributionMetadata,
) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify(attribution),
    );
  } catch {
    /**
     * Tracking vẫn tiếp tục nếu
     * sessionStorage không khả dụng.
     */
  }
}

function getAttributionMetadata():
  AttributionMetadata {
  if (typeof window === "undefined") {
    return {};
  }

  const searchParams =
    new URLSearchParams(
      window.location.search,
    );

  const currentAttribution: AttributionMetadata =
    {
      utmSource:
        sanitizeAttributionValue(
          searchParams.get("utm_source"),
        ),
      utmMedium:
        sanitizeAttributionValue(
          searchParams.get("utm_medium"),
        ),
      utmCampaign:
        sanitizeAttributionValue(
          searchParams.get("utm_campaign"),
        ),
      utmContent:
        sanitizeAttributionValue(
          searchParams.get("utm_content"),
        ),
      utmTerm:
        sanitizeAttributionValue(
          searchParams.get("utm_term"),
        ),
      landingPath:
        sanitizeAttributionValue(
          `${window.location.pathname}${window.location.search}`,
        ),
      referrerHost:
        getReferrerHost(),
    };

  const hasCurrentUtm = Boolean(
    currentAttribution.utmSource ||
      currentAttribution.utmMedium ||
      currentAttribution.utmCampaign ||
      currentAttribution.utmContent ||
      currentAttribution.utmTerm,
  );

  const storedAttribution =
    readStoredAttribution();

  if (
    storedAttribution &&
    !hasCurrentUtm
  ) {
    return storedAttribution;
  }

  saveAttribution(
    currentAttribution,
  );

  return currentAttribution;
}

function getCurrentPagePath() {
  if (typeof window === "undefined") {
    return undefined;
  }

  return `${window.location.pathname}${window.location.search}`;
}

export async function trackEvent(
  input: TrackEventInput,
): Promise<void> {
  const pagePath =
    getCurrentPagePath();

  const attribution =
    getAttributionMetadata();

  try {
    await fetch("/api/events", {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      credentials: "same-origin",
      cache: "no-store",
      keepalive: true,
      body: JSON.stringify({
        anonymousId:
          getAnonymousId(),
        eventName: input.eventName,
        resultId: input.resultId,
        comboId: input.comboId,
        productId: input.productId,
        metadata: {
          ...(input.metadata ?? {}),
          ...attribution,
          ...(pagePath
            ? { pagePath }
            : {}),
        },
      }),
    });
  } catch {
    /**
     * Tracking không được làm gián
     * đoạn trải nghiệm người dùng.
     */
  }
}