import { QUIZ_SCHEMA_VERSION } from "./quizSteps";
import type {
  QuizAnswers,
  SleepCheckData,
} from "./quizTypes";

export const SLEEP_CHECK_STORAGE_KEY =
  "vao_giac_sleep_check";

type VersionedSleepCheckData = Omit<
  SleepCheckData,
  "schemaVersion"
> & {
  schemaVersion: number;
};

function createEmptySleepCheckData(): VersionedSleepCheckData {
  return {
    schemaVersion: QUIZ_SCHEMA_VERSION,
    answers: {},
    updatedAt: new Date().toISOString(),
  };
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

function isQuizAnswers(
  value: unknown,
): value is QuizAnswers {
  if (!isRecord(value)) {
    return false;
  }

  return Object.values(value).every(
    (answer) => {
      if (typeof answer === "string") {
        return true;
      }

      return (
        Array.isArray(answer) &&
        answer.every(
          (item) =>
            typeof item === "string",
        )
      );
    },
  );
}

function removeStoredSleepCheck() {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.removeItem(
      SLEEP_CHECK_STORAGE_KEY,
    );
  } catch {
    /**
     * Trình duyệt có thể chặn localStorage.
     * Quiz vẫn tiếp tục bằng state hiện tại.
     */
  }
}

export function loadSleepCheck(): VersionedSleepCheckData {
  const emptyData =
    createEmptySleepCheckData();

  if (typeof window === "undefined") {
    return emptyData;
  }

  let raw: string | null;

  try {
    raw = window.localStorage.getItem(
      SLEEP_CHECK_STORAGE_KEY,
    );
  } catch {
    return emptyData;
  }

  if (!raw) {
    return emptyData;
  }

  try {
    const data: unknown =
      JSON.parse(raw);

    if (
      !isRecord(data) ||
      data.schemaVersion !==
        QUIZ_SCHEMA_VERSION ||
      !isQuizAnswers(data.answers)
    ) {
      removeStoredSleepCheck();
      return emptyData;
    }

    return {
      schemaVersion:
        QUIZ_SCHEMA_VERSION,
      answers: data.answers,
      updatedAt:
        typeof data.updatedAt ===
        "string"
          ? data.updatedAt
          : emptyData.updatedAt,
    };
  } catch {
    removeStoredSleepCheck();
    return emptyData;
  }
}

export function saveSleepCheck(
  answers: QuizAnswers,
) {
  if (typeof window === "undefined") {
    return;
  }

  const payload: VersionedSleepCheckData = {
    schemaVersion:
      QUIZ_SCHEMA_VERSION,
    answers,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(
      SLEEP_CHECK_STORAGE_KEY,
      JSON.stringify(payload),
    );
  } catch {
    /**
     * Không chặn người dùng tiếp tục
     * nếu trình duyệt không cho lưu.
     */
  }
}

export function clearSleepCheck() {
  removeStoredSleepCheck();
}