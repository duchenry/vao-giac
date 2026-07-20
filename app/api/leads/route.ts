import {
  normalizeContact,
  validateContact,
} from "@/app/lib/contactValidation";
import {
  getGuidedSession,
  type GuidedSessionId,
} from "@/app/lib/guidedSessions";
import type { SleepProfileId } from "@/app/lib/quizTypes";
import { sleepProfiles } from "@/app/lib/sleepProfiles";
import { createSupabaseAdmin } from "@/app/lib/supabaseAdmin";
import { NextResponse } from "next/server";

type LeadRequestBody = {
  anonymousId?: string;
  contact?: string;

  /**
   * Giữ lại để tương thích trong
   * giai đoạn chuyển đổi.
   */
  resultId?: string;

  profileId?: string;
  sessionId?: string;
  comboId?: string;
  answers?: Record<string, unknown>;
};

type BrevoContactSyncStatus =
  | "synced"
  | "not-configured"
  | "missing-audio"
  | "failed";

const brevoSyncErrors: Record<
  Exclude<
    BrevoContactSyncStatus,
    "synced"
  >,
  {
    message: string;
    status: number;
  }
> = {
  "not-configured": {
    message:
      "Kênh email đang được hoàn thiện. Bạn có thể nhận phiên ngay qua Messenger.",
    status: 503,
  },

  "missing-audio": {
    message:
      "Phiên nghe này chưa sẵn sàng để gửi qua email. Bạn có thể nhận phiên qua Messenger.",
    status: 503,
  },

  failed: {
    message:
      "Chưa thể chuyển yêu cầu sang hệ thống email. Bạn có thể thử lại sau hoặc nhận phiên qua Messenger.",
    status: 502,
  },
};

const guidedSessionIds: GuidedSessionId[] =
  [
    "session-1",
    "session-2",
    "session-3",
  ];

function isGuidedSessionId(
  value: string,
): value is GuidedSessionId {
  return guidedSessionIds.includes(
    value as GuidedSessionId,
  );
}

function isSleepProfileId(
  value: string,
): value is SleepProfileId {
  return Object.prototype.hasOwnProperty.call(
    sleepProfiles,
    value,
  );
}

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getOtherText(
  answers: Record<string, unknown>,
) {
  const otherAnswerKeys = [
    "onset_detail_other",
    "general_detail_other",
  ];

  for (const answerKey of otherAnswerKeys) {
    const value = answers[answerKey];

    if (typeof value !== "string") {
      continue;
    }

    const cleanValue = value.trim();

    if (cleanValue.length > 0) {
      return cleanValue;
    }
  }

  return null;
}

function getAbsoluteUrl(
  path: string,
  requestUrl: string,
) {
  const configuredSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim();

  const baseUrl =
    configuredSiteUrl ||
    new URL(requestUrl).origin;

  return new URL(path, baseUrl).toString();
}

function getPositiveInteger(
  value: string | undefined,
) {
  const parsedValue = Number(
    value?.trim(),
  );

  return Number.isInteger(parsedValue) &&
    parsedValue > 0
    ? parsedValue
    : null;
}

async function syncBrevoContact({
  email,
  sessionId,
  requestUrl,
}: {
  email: string;
  sessionId: GuidedSessionId;
  requestUrl: string;
}): Promise<BrevoContactSyncStatus> {
  const brevoApiKey =
    process.env.BREVO_API_KEY?.trim();

  const brevoListId =
    getPositiveInteger(
      process.env.BREVO_LIST_ID,
    );

  const session =
    getGuidedSession(sessionId);

  /**
   * Trong Brevo cần có:
   *
   * - Một List với ID trong BREVO_LIST_ID.
   * - VAOGIAC_SESSION dạng text.
   * - VAOGIAC_TITLE dạng text.
   * - VAOGIAC_AUDIO_URL dạng text.
   * - VAOGIAC_PDF_URL dạng text.
   * - VAOGIAC_PDF_SECTION dạng text.
   */
  if (!brevoApiKey || !brevoListId) {
    return "not-configured";
  }

  if (!session.audioUrl) {
    return "missing-audio";
  }

  const sessionTitle =
    session.title ||
    "Phiên nghe dành cho tối nay";

  const audioUrl = getAbsoluteUrl(
    session.audioUrl,
    requestUrl,
  );

  const guideUrl = getAbsoluteUrl(
    session.guideUrl,
    requestUrl,
  );

  try {
    const response = await fetch(
      "https://api.brevo.com/v3/contacts",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "api-key": brevoApiKey,
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          email,
          listIds: [brevoListId],
          updateEnabled: true,
          attributes: {
            VAOGIAC_SESSION:
              sessionId,
            VAOGIAC_TITLE:
              sessionTitle,
            VAOGIAC_AUDIO_URL:
              audioUrl,
            VAOGIAC_PDF_URL:
              guideUrl,
            VAOGIAC_PDF_SECTION:
              session.recommendedGuideSection,
          },
        }),
      },
    );

    if (!response.ok) {
      console.error(
        "Brevo contact sync error:",
        await response.text(),
      );

      return "failed";
    }

    return "synced";
  } catch (error) {
    console.error(
      "Brevo contact connection error:",
      error,
    );

    return "failed";
  }
}

export async function POST(
  request: Request,
) {
  try {
    const body =
      (await request.json()) as LeadRequestBody;

    const cleanEmail =
      body.contact?.trim() ?? "";

    const validation =
      validateContact(cleanEmail);

    if (
      !validation.valid ||
      validation.type !== "email"
    ) {
      return NextResponse.json(
        {
          error:
            "Hãy nhập một địa chỉ email hợp lệ.",
        },
        {
          status: 400,
        },
      );
    }

    const legacyResultId =
      body.resultId?.trim() ?? "";

    const rawSessionId =
      body.sessionId?.trim() ||
      (isGuidedSessionId(
        legacyResultId,
      )
        ? legacyResultId
        : "");

    const rawProfileId =
      body.profileId?.trim() ||
      (isSleepProfileId(
        legacyResultId,
      )
        ? legacyResultId
        : "");

    if (
      !isGuidedSessionId(rawSessionId)
    ) {
      return NextResponse.json(
        {
          error:
            "Không xác định được phiên nghe phù hợp.",
        },
        {
          status: 400,
        },
      );
    }

    if (
      !isSleepProfileId(rawProfileId)
    ) {
      return NextResponse.json(
        {
          error:
            "Không xác định được kết quả giấc ngủ.",
        },
        {
          status: 400,
        },
      );
    }

    const now =
      new Date().toISOString();

    const answers = isRecord(
      body.answers,
    )
      ? body.answers
      : {};

    const profileId = rawProfileId;
    const sessionId = rawSessionId;
    const comboId =
      body.comboId ?? null;

    const anonymousId =
      body.anonymousId ?? null;

    const normalizedContact =
      normalizeContact(
        cleanEmail,
        "email",
      );

    const supabase =
      createSupabaseAdmin();

    const {
      data: lead,
      error: leadError,
    } = await supabase
      .from("leads")
      .upsert(
        {
          anonymous_id:
            anonymousId,
          normalized_contact:
            normalizedContact,
          contact: cleanEmail,
          contact_type: "email",
          result_id: profileId,
          combo_id: comboId,
          updated_at: now,
        },
        {
          onConflict:
            "normalized_contact",
        },
      )
      .select("id")
      .single();

    if (leadError || !lead) {
      console.error(
        "Lead upsert error:",
        leadError,
      );

      return NextResponse.json(
        {
          error:
            "Không thể lưu email lúc này.",
        },
        {
          status: 500,
        },
      );
    }

    const {
      error: submissionError,
    } = await supabase
      .from(
        "sleep_check_submissions",
      )
      .upsert(
        {
          lead_id: lead.id,
          anonymous_id:
            anonymousId,
          answers,
          result_id: profileId,
          combo_id: comboId,
          other_text:
            getOtherText(answers),
          updated_at: now,
        },
        {
          onConflict: "lead_id",
        },
      );

    if (submissionError) {
      console.error(
        "Submission upsert error:",
        submissionError,
      );
    }

    const brevoContactSync =
      await syncBrevoContact({
        email: cleanEmail,
        sessionId,
        requestUrl: request.url,
      });

    await supabase
      .from("events")
      .insert({
        anonymous_id:
          anonymousId,
        event_name:
          "lead_submitted",
        result_id: profileId,
        combo_id: comboId,
        metadata: {
          contactType: "email",
          leadId: lead.id,
          sessionId,
          brevoContactSync,
        },
      });

    if (
      brevoContactSync !== "synced"
    ) {
      const syncError =
        brevoSyncErrors[
          brevoContactSync
        ];

      return NextResponse.json(
        {
          ok: false,
          leadSaved: true,
          leadId: lead.id,
          brevoContactSync,
          error: syncError.message,
        },
        {
          status: syncError.status,
        },
      );
    }

    return NextResponse.json({
      ok: true,
      leadId: lead.id,
      profileId,
      sessionId,
      brevoContactSync,
    });
  } catch (error) {
    console.error(
      "Lead API error:",
      error,
    );

    return NextResponse.json(
      {
        error:
          "Có lỗi xảy ra khi lưu email.",
      },
      {
        status: 500,
      },
    );
  }
}
