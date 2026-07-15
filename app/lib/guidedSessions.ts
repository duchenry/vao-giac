export type GuidedSessionId = "session-1" | "session-2" | "session-3";

export type GuidedSessionAudioFormat = "mp3" | "wav";

export type GuidedSession = {
  id: GuidedSessionId;
  title: string;
  description: string;
  audioUrl: string;
  audioFormat: GuidedSessionAudioFormat;
  previewSeconds: number;
  messengerKeyword: string;
};

export const GUIDED_SESSION_PREVIEW_SECONDS = 30;

export const guidedSessions: Record<GuidedSessionId, GuidedSession> = {
  "session-1": {
    id: "session-1",

    // TODO: Điền tên phiên thứ nhất.
    title: "",

    // TODO: Điền mô tả ngắn cho phiên thứ nhất.
    description: "",

    // TODO: Đặt file trong public/audio rồi điền đường dẫn, ví dụ:
    // "/audio/session-1.mp3" hoặc "/audio/session-1.wav".
    audioUrl: "/audio/test1.mp3",
    audioFormat: "mp3",
    previewSeconds: GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC1",
  },

  "session-2": {
    id: "session-2",

    // TODO: Điền tên phiên thứ hai.
    title: "",

    // TODO: Điền mô tả ngắn cho phiên thứ hai.
    description: "",

    // TODO: Đặt file trong public/audio rồi điền đường dẫn, ví dụ:
    // "/audio/session-2.mp3" hoặc "/audio/session-2.wav".
    audioUrl: "/audio/test1.mp3",
    audioFormat: "mp3",
    previewSeconds: GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC2",
  },

  "session-3": {
    id: "session-3",

    // TODO: Điền tên phiên thứ ba.
    title: "",

    // TODO: Điền mô tả ngắn cho phiên thứ ba.
    description: "",

    // TODO: Đặt file trong public/audio rồi điền đường dẫn, ví dụ:
    // "/audio/session-3.mp3" hoặc "/audio/session-3.wav".
    audioUrl: "/audio/test1.mp3",
    audioFormat: "mp3",
    previewSeconds: GUIDED_SESSION_PREVIEW_SECONDS,
    messengerKeyword: "VAOGIAC3",
  },
};

export function getGuidedSession(sessionId: GuidedSessionId): GuidedSession {
  return guidedSessions[sessionId];
}