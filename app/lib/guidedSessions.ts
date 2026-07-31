export type GuidedSessionId =
  | "session-1"
  | "session-2"
  | "session-3";

export type GuidedSessionSlug =
  | "dau-oc-cham-lai"
  | "co-the-tha-long"
  | "ngu-lai";

export type GuidedSessionAudioFormat =
  | "mp3"
  | "wav";

export type GuidedSessionProductComboId =
  | "mind-active-kit"
  | "body-tension-kit"
  | "early-return-kit";

export type GuidedSession = {
  id: GuidedSessionId;
  slug: GuidedSessionSlug;
  title: string;
  description: string;
  audioUrl: string;
  audioFormat: GuidedSessionAudioFormat;
  previewSeconds: number;
  messengerKeyword: string;
  guideUrl: string;
  recommendedGuideSection: string;
  productComboId: GuidedSessionProductComboId;
};

export const GUIDED_SESSION_PREVIEW_SECONDS = 30;

/**
 * Cả ba phiên dùng chung một PDF. Mỗi phiên chỉ khác phần
 * được gợi ý đọc trước.
 *
 * Đặt bản PDF hoàn chỉnh tại:
 * public/guides/vao-giac-so-tay-toi-nay.pdf
 */
export const SHARED_SLEEP_GUIDE_URL =
  "https://pdf.vaogiac.com/vao-giac-so-tay-toi-nay.pdf";

export const guidedSessionSlugs: GuidedSessionSlug[] = [
  "dau-oc-cham-lai",
  "co-the-tha-long",
  "ngu-lai",
];

export const guidedSessions: Record<
  GuidedSessionId,
  GuidedSession
> = {
  "session-1": {
    id: "session-1",
    slug: "dau-oc-cham-lai",
    title: "Để đầu óc chậm lại",
    description:
      "Lời dẫn giúp bạn tạm rời những điều đang chạy trong đầu và quay lại với cảm giác đang nằm nghỉ.",
    audioUrl:
      "https://audio.vaogiac.com/calm-the-mind-v1.MP3",
    audioFormat: "mp3",
    previewSeconds:
      GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC1",
    guideUrl: SHARED_SLEEP_GUIDE_URL,
    recommendedGuideSection:
      "Audio 1 - Khi đầu óc vẫn còn bận rộn",
    productComboId: "mind-active-kit",
  },

  "session-2": {
    id: "session-2",
    slug: "co-the-tha-long",
    title: "Để cơ thể thả lỏng",
    description:
      "Lời dẫn đưa sự chú ý lần lượt qua cơ thể để bạn nhận ra và bớt giữ căng ở từng vùng.",
    audioUrl:
      "https://audio.vaogiac.com/relax-the-body-v1.MP3",
    audioFormat: "mp3",
    previewSeconds:
      GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC2",
    guideUrl: SHARED_SLEEP_GUIDE_URL,
    recommendedGuideSection:
      "Audio 2 — Khi cơ thể vẫn còn căng",
    productComboId: "body-tension-kit",
  },

  "session-3": {
    id: "session-3",
    slug: "ngu-lai",
    title: "Để bình tĩnh và ngủ lại",
    description:
      "Lời dẫn dành cho lúc bạn tỉnh giấc và muốn trở lại trạng thái nghỉ mà không làm đầu óc tỉnh thêm.",
    audioUrl:
      "https://audio.vaogiac.com/return-to-sleep-v1.MP3",
    audioFormat: "mp3",
    previewSeconds:
      GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC3",
    guideUrl: SHARED_SLEEP_GUIDE_URL,
    recommendedGuideSection:
      "Audio 3 — Khi tỉnh giấc và khó ngủ lại",
    productComboId: "early-return-kit",
  },
};

const guidedSessionsBySlug: Record<
  GuidedSessionSlug,
  GuidedSession
> = {
  "dau-oc-cham-lai":
    guidedSessions["session-1"],
  "co-the-tha-long":
    guidedSessions["session-2"],
  "ngu-lai":
    guidedSessions["session-3"],
};

export function isGuidedSessionSlug(
  value: string,
): value is GuidedSessionSlug {
  return Object.prototype.hasOwnProperty.call(
    guidedSessionsBySlug,
    value,
  );
}

export function getGuidedSession(
  sessionId: GuidedSessionId,
): GuidedSession {
  return guidedSessions[sessionId];
}

export function getGuidedSessionBySlug(
  slug: string,
): GuidedSession | undefined {
  if (!isGuidedSessionSlug(slug)) {
    return undefined;
  }

  return guidedSessionsBySlug[slug];
}

export function getGuidedSessionListenPath(
  session: GuidedSession,
): string {
  return `/nghe/${session.slug}`;
}