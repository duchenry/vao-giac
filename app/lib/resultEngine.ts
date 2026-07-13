import {
  getGuidedSession,
  GuidedSessionId,
} from "./guidedSessions";
import type { QuizAnswers } from "./quizTypes";

export type SleepResult = {
  id: GuidedSessionId;
  sessionId: GuidedSessionId;
  title: string;
  subtitle: string;
  description: string;
  chips: string[];
  comboId: string;
};

type SessionScore = Record<GuidedSessionId, number>;

const sessionComboIds: Record<GuidedSessionId, string> = {
  "session-1": "overthinking-kit",
  "session-2": "body-calm-kit",
  "session-3": "light-sleeper-kit",
};

function getArrayValue(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.length > 0) return [value];
  return [];
}

function getStringValue(value: string | string[] | undefined): string {
  if (typeof value === "string") return value;
  return "";
}

function createSleepResult(sessionId: GuidedSessionId): SleepResult {
  const session = getGuidedSession(sessionId);

  return {
    id: sessionId,
    sessionId,
    title: session.title,

    // TODO: Điền nội dung phụ sau khi chốt nội dung của ba phiên.
    subtitle: "",

    description: session.description,

    // TODO: Điền các dấu hiệu ghép phiên sau khi chốt lại bộ câu hỏi.
    chips: [],

    comboId: sessionComboIds[sessionId],
  };
}

function getHighestScoringSession(score: SessionScore): GuidedSessionId {
  return (Object.entries(score) as Array<[GuidedSessionId, number]>).sort(
    (firstSession, secondSession) => secondSession[1] - firstSession[1],
  )[0][0];
}

export function getSleepResult(answers: QuizAnswers): SleepResult {
  const mainProblem = getArrayValue(answers.mainProblem);
  const sleepPattern = getStringValue(answers.sleepPattern);

  const score: SessionScore = {
    // Phiên 1 hiện nhận các tín hiệu liên quan tới đầu óc còn hoạt động.
    "session-1": 1,

    // Phiên 2 hiện nhận các tín hiệu liên quan tới căng hoặc bồn chồn cơ thể.
    "session-2": 0,

    // Phiên 3 hiện nhận các tín hiệu liên quan tới tỉnh giữa đêm hoặc ngủ chập chờn.
    "session-3": 0,
  };

  if (mainProblem.includes("Suy nghĩ nhiều")) {
    score["session-1"] += 4;
  }

  if (mainProblem.includes("Dùng điện thoại khuya")) {
    score["session-1"] += 3;
  }

  if (mainProblem.includes("Căng thẳng")) {
    score["session-1"] += 2;
    score["session-2"] += 1;
  }

  if (mainProblem.includes("Bồn chồn cơ thể")) {
    score["session-2"] += 5;
  }

  if (mainProblem.includes("Hay tỉnh lúc 2AM")) {
    score["session-3"] += 4;
  }

  if (mainProblem.includes("Ngủ chập chờn")) {
    score["session-3"] += 4;
  }

  if (mainProblem.includes("Nhạy tiếng ồn")) {
    score["session-3"] += 2;
  }

  if (sleepPattern === "Khó vào giấc") {
    score["session-1"] += 2;
  }

  if (
    sleepPattern === "Hay tỉnh giữa đêm" ||
    sleepPattern === "Tỉnh lúc 2–3AM" ||
    sleepPattern === "Dậy sớm rồi không ngủ lại được" ||
    sleepPattern === "Ngủ chập chờn"
  ) {
    score["session-3"] += 3;
  }

  const sessionId = getHighestScoringSession(score);

  return createSleepResult(sessionId);
}