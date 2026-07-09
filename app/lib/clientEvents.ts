const ANONYMOUS_ID_KEY = "vao_giac_anonymous_id";

function createAnonymousId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `anon_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function getAnonymousId() {
  if (typeof window === "undefined") return "";

  const existingId = window.localStorage.getItem(ANONYMOUS_ID_KEY);

  if (existingId) return existingId;

  const newId = createAnonymousId();

  window.localStorage.setItem(ANONYMOUS_ID_KEY, newId);

  return newId;
}

type TrackEventInput = {
  eventName: string;
  resultId?: string;
  comboId?: string;
  productId?: string;
  metadata?: Record<string, unknown>;
};

export async function trackEvent(input: TrackEventInput) {
  try {
    await fetch("/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        anonymousId: getAnonymousId(),
        eventName: input.eventName,
        resultId: input.resultId,
        comboId: input.comboId,
        productId: input.productId,
        metadata: input.metadata ?? {},
      }),
    });
  } catch {
    // Tracking không được làm hỏng UX.
  }
}