import type { QuizAnswers, SleepCheckData } from "./quizTypes";

export const SLEEP_CHECK_STORAGE_KEY = "vao_giac_sleep_check";

export function loadSleepCheck(): SleepCheckData {
  if (typeof window === "undefined") {
    return {
      answers: {},
      updatedAt: new Date().toISOString(),
    };
  }

  const raw = localStorage.getItem(SLEEP_CHECK_STORAGE_KEY);

  if (!raw) {
    return {
      answers: {},
      updatedAt: new Date().toISOString(),
    };
  }

  try {
    const data = JSON.parse(raw) as Partial<SleepCheckData>;

    return {
      answers: data.answers ?? {},
      updatedAt: data.updatedAt ?? new Date().toISOString(),
    };
  } catch {
    localStorage.removeItem(SLEEP_CHECK_STORAGE_KEY);

    return {
      answers: {},
      updatedAt: new Date().toISOString(),
    };
  }
}

export function saveSleepCheck(answers: QuizAnswers) {
  if (typeof window === "undefined") return;

  const payload: SleepCheckData = {
    answers,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(SLEEP_CHECK_STORAGE_KEY, JSON.stringify(payload));
}

export function clearSleepCheck() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(SLEEP_CHECK_STORAGE_KEY);
}