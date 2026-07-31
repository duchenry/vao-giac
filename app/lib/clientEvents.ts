const ANONYMOUS_ID_KEY =
  "vao_giac_anonymous_id";

const MAX_ANONYMOUS_ID_LENGTH = 128;

let memoryAnonymousId = "";

export type ClientEventName =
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
  metadata?: Record<
    string,
    unknown
  >;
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
          ...(pagePath
            ? { pagePath }
            : {}),
          ...(input.metadata ?? {}),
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