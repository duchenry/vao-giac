"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getVisibleQuizQuestions,
  pruneHiddenQuizAnswers,
  QUIZ_STEP_COUNT,
  quizSteps,
} from "../lib/quizSteps";
import type {
  QuizAnswers,
  QuizQuestion,
  QuizStep,
} from "../lib/quizTypes";
import {
  loadSleepCheck,
  saveSleepCheck,
} from "../lib/sleepStorage";
import { QuizIcon } from "../components/quiz/QuizIcon";
import { QuizStepView } from "../components/quiz/QuizStepView";

function getArrayValue(
  value: string | string[] | undefined,
): string[] {
  if (Array.isArray(value)) return value;

  if (
    typeof value === "string" &&
    value.length > 0
  ) {
    return [value];
  }

  return [];
}

function getStringValue(
  value: string | string[] | undefined,
): string {
  return typeof value === "string" ? value : "";
}

function isQuestionComplete(
  question: QuizQuestion,
  answers: QuizAnswers,
): boolean {
  if (question.required === false) {
    return true;
  }

  const answer = answers[question.id];

  if (question.type === "single") {
    if (!getStringValue(answer)) {
      return false;
    }
  } else if (
    getArrayValue(answer).length === 0
  ) {
    return false;
  }

  if (
    !question.allowOther ||
    !question.otherAnswerKey
  ) {
    return true;
  }

  const otherValue =
    question.otherOptionValue ?? "other";

  const selectedOther =
    question.type === "single"
      ? getStringValue(answer) === otherValue
      : getArrayValue(answer).includes(
          otherValue,
        );

  if (!selectedOther) {
    return true;
  }

  return (
    getStringValue(
      answers[question.otherAnswerKey],
    ).trim().length >= 2
  );
}

function isStepComplete(
  step: QuizStep,
  answers: QuizAnswers,
): boolean {
  const visibleQuestions =
    getVisibleQuizQuestions(step, answers);

  return (
    visibleQuestions.length > 0 &&
    visibleQuestions.every((question) =>
      isQuestionComplete(
        question,
        answers,
      ),
    )
  );
}

export default function QuizPage() {
  const router = useRouter();

  const [
    currentStepIndex,
    setCurrentStepIndex,
  ] = useState(0);

  const [answers, setAnswers] =
    useState<QuizAnswers>({});

  const currentStep =
    quizSteps[currentStepIndex];

  const isLastStep =
    currentStepIndex ===
    QUIZ_STEP_COUNT - 1;

  const canContinue = isStepComplete(
    currentStep,
    answers,
  );

  const progress = Math.round(
    ((currentStepIndex + 1) /
      QUIZ_STEP_COUNT) *
      100,
  );

  useEffect(() => {
    const frameId =
      window.requestAnimationFrame(() => {
        const storedData =
          loadSleepCheck();

        setAnswers(
          pruneHiddenQuizAnswers(
            storedData.answers,
          ),
        );
      });

    return () =>
      window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion
        ? "auto"
        : "smooth",
    });
  }, [currentStepIndex]);

  function handleAnswersChange(
    nextAnswers: QuizAnswers,
  ) {
    const normalizedAnswers =
      pruneHiddenQuizAnswers(nextAnswers);

    setAnswers(normalizedAnswers);
    saveSleepCheck(normalizedAnswers);
  }

  function goBack() {
    if (currentStepIndex === 0) {
      router.push("/");
      return;
    }

    setCurrentStepIndex(
      (stepIndex) => stepIndex - 1,
    );
  }

  function goNext() {
    if (!canContinue) return;

    if (!isLastStep) {
      setCurrentStepIndex(
        (stepIndex) => stepIndex + 1,
      );

      return;
    }

    saveSleepCheck(answers);
    router.push("/result");
  }

  return (
    <main className="cosmic-shell min-h-dvh px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]">
      <div className="relative z-10 mx-auto w-full max-w-[27rem]">
        <header className="relative flex min-h-11 items-center justify-center">
          <button
            type="button"
            onClick={goBack}
            aria-label="Quay lại"
            className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.055] text-white/72 transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/70"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
            >
              <path
                d="m14.5 6-6 6 6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-300/20 bg-gradient-to-br from-violet-500/25 to-blue-500/20 text-violet-200 shadow-[0_0_24px_rgba(139,92,246,0.18)]">
              <QuizIcon
                name="late-moon"
                className="h-[18px] w-[18px]"
              />
            </span>

            <span className="text-[15px] font-semibold tracking-wide text-white/95">
              Vào Giấc
            </span>
          </div>
        </header>

        <div className="mt-7 flex items-center gap-3">
          <div
            role="progressbar"
            aria-label={`Tiến độ câu ${
              currentStepIndex + 1
            } trên ${QUIZ_STEP_COUNT}`}
            aria-valuemin={1}
            aria-valuemax={
              QUIZ_STEP_COUNT
            }
            aria-valuenow={
              currentStepIndex + 1
            }
            className="h-1.5 flex-1 overflow-hidden rounded-full border border-white/[0.04] bg-white/10"
          >
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-violet-500 via-violet-400 to-sky-400 transition-[width] duration-500 ease-out"
              style={{
                width: `${progress}%`,
              }}
            >
              <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(125,211,252,0.95)]" />
            </div>
          </div>

          <span className="w-10 text-right text-xs font-medium tabular-nums text-white/58">
            {currentStepIndex + 1} /{" "}
            {QUIZ_STEP_COUNT}
          </span>
        </div>

        <div
          key={currentStep.id}
          className="quiz-step-enter pt-7"
        >
          <QuizStepView
            step={currentStep}
            answers={answers}
            onChange={
              handleAnswersChange
            }
          />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#050816] via-[#050816]/98 to-transparent px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-8">
        <div className="mx-auto w-full max-w-[27rem]">
          <button
            type="button"
            onClick={goNext}
            disabled={!canContinue}
            className={[
              "flex min-h-14 w-full items-center justify-center rounded-2xl px-5 py-3.5 text-base font-semibold transition-[background-color,box-shadow,opacity,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] active:scale-[0.985] disabled:cursor-not-allowed disabled:active:scale-100",
              canContinue
                ? "bg-gradient-to-r from-violet-600 via-violet-500 to-blue-500 text-white shadow-[0_14px_38px_rgba(76,29,149,0.34),0_0_28px_rgba(59,130,246,0.14),inset_0_1px_0_rgba(255,255,255,0.22)]"
                : "border border-white/[0.06] bg-white/[0.07] text-white/32 shadow-none",
            ].join(" ")}
          >
            {isLastStep
              ? "Xem kết quả"
              : "Tiếp tục"}
          </button>
        </div>
      </div>
    </main>
  );
}