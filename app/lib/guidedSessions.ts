export type GuidedSessionId =
  | "session-1"
  | "session-2"
  | "session-3";

export type GuidedSessionAudioFormat =
  | "mp3"
  | "wav";

export type GuidedSession = {
  id: GuidedSessionId;
  title: string;
  description: string;
  audioUrl: string;
  audioFormat: GuidedSessionAudioFormat;
  previewSeconds: number;
  messengerKeyword: string;
  guideUrl: string;
  recommendedGuideSection: string;
};

export const GUIDED_SESSION_PREVIEW_SECONDS = 30;

/**
 * Cả ba phiên dùng chung một PDF. Mỗi phiên chỉ khác phần được gợi ý đọc trước.
 * Đặt file PDF thật tại public/guides/huong-dan-truoc-khi-ngu.pdf.
 */
export const SHARED_SLEEP_GUIDE_URL =
  "/guides/huong-dan-truoc-khi-ngu.pdf";

export const guidedSessions: Record<
  GuidedSessionId,
  GuidedSession
> = {
  "session-1": {
    id: "session-1",
    title: "Để đầu óc chậm lại",
    description:
      "Lời dẫn nhẹ giúp bạn rời khỏi dòng suy nghĩ và chuyển dần sang trạng thái nghỉ.",
    audioUrl: "https://audio.vaogiac.com/calm-the-mind-v1.MP3",
    audioFormat: "mp3",
    previewSeconds:
      GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC1",
    guideUrl: SHARED_SLEEP_GUIDE_URL,
    recommendedGuideSection:
      "Phần A — Khi đầu óc vẫn còn nhiều suy nghĩ",
  },

  "session-2": {
    id: "session-2",
    title: "Để cơ thể thả lỏng",
    description:
      "Lời dẫn đưa sự chú ý về cơ thể và giúp từng vùng căng dịu xuống từ từ.",
    audioUrl: "https://audio.vaogiac.com/relax-the-body-v1.MP3",
    audioFormat: "mp3",
    previewSeconds:
      GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC2",
    guideUrl: SHARED_SLEEP_GUIDE_URL,
    recommendedGuideSection:
      "Phần B — Khi cơ thể vẫn còn căng",
  },

  "session-3": {
    id: "session-3",
    title: "Để bình tĩnh và ngủ lại",
    description:
      "Lời dẫn đủ nhẹ để bạn quay về trạng thái nghỉ sau khi tỉnh giấc.",
    audioUrl: "https://audio.vaogiac.com/return-to-sleep-v1.MP3",
    audioFormat: "mp3",
    previewSeconds:
      GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC3",
    guideUrl: SHARED_SLEEP_GUIDE_URL,
    recommendedGuideSection:
      "Phần C — Khi tỉnh giấc và khó ngủ lại",
  },
};

export function getGuidedSession(
  sessionId: GuidedSessionId,
): GuidedSession {
  return guidedSessions[sessionId];
}
