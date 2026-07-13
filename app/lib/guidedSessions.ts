export type GuidedSessionId = "session-1" | "session-2" | "session-3";

export type GuidedSessionAudioFormat = "mp3" | "wav";

export type GuidedSession = {
  id: GuidedSessionId;
  title: string;
  description: string;
  audioUrl: string;
  audioFormat: GuidedSessionAudioFormat;
  previewSeconds: number;
};

export const guidedSessions: Record<GuidedSessionId, GuidedSession> = {
  "session-1": {
    id: "session-1",

    // TODO: Điền tên phiên thứ nhất.
    title: "",

    // TODO: Điền mô tả ngắn cho phiên thứ nhất.
    description: "",

    // TODO: Điền đường dẫn tới một file MP3 hoặc WAV.
    audioUrl: "",
    audioFormat: "mp3",
    previewSeconds: 30,
  },

  "session-2": {
    id: "session-2",

    // TODO: Điền tên phiên thứ hai.
    title: "",

    // TODO: Điền mô tả ngắn cho phiên thứ hai.
    description: "",

    // TODO: Điền đường dẫn tới một file MP3 hoặc WAV.
    audioUrl: "",
    audioFormat: "mp3",
    previewSeconds: 30,
  },

  "session-3": {
    id: "session-3",

    // TODO: Điền tên phiên thứ ba.
    title: "",

    // TODO: Điền mô tả ngắn cho phiên thứ ba.
    description: "",

    // TODO: Điền đường dẫn tới một file MP3 hoặc WAV.
    audioUrl: "",
    audioFormat: "mp3",
    previewSeconds: 30,
  },
};

export function getGuidedSession(sessionId: GuidedSessionId): GuidedSession {
  return guidedSessions[sessionId];
}