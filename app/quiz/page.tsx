"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QuizAnswers, QuizStep } from "../lib/quizTypes";
import { quizSteps } from "../lib/quizSteps";
import { loadSleepCheck, saveSleepCheck } from "../lib/sleepStorage";
import { QuizStepView } from "../components/quiz/QuizStepView";

function getArrayValue(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.length > 0) return [value];
  return [];
}

function getStringValue(value: string | string[] | undefined): string {
  if (typeof value === "string") return value;
  return "";
}

function isStepComplete(step: QuizStep, answers: QuizAnswers) {
  const value = answers[step.id];

  if (step.type === "multi") {
    const selectedValues = getArrayValue(value);

    if (selectedValues.length === 0) return false;

    if (step.allowOther) {
      const otherLabel = step.otherOptionLabel ?? "Khác";
      const hasSelectedOther = selectedValues.includes(otherLabel);

      if (hasSelectedOther && step.otherAnswerKey) {
        const otherText = getStringValue(answers[step.otherAnswerKey]);
        return otherText.trim().length >= 2;
      }
    }

    return true;
  }

  if (step.type === "single") {
    const selectedValue = getStringValue(value);

    if (!selectedValue) return false;

    if (step.allowOther) {
      const otherLabel = step.otherOptionLabel ?? "Khác";

      if (selectedValue === otherLabel && step.otherAnswerKey) {
        const otherText = getStringValue(answers[step.otherAnswerKey]);
        return otherText.trim().length >= 2;
      }
    }

    return true;
  }

  return false;
}

export default function QuizPage() {
  const router = useRouter();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});

  const currentStep = quizSteps[currentStepIndex];
  const isLastStep = currentStepIndex === quizSteps.length - 1;
  const canContinue = isStepComplete(currentStep, answers);
  const progress = Math.round(
    ((currentStepIndex + 1) / quizSteps.length) * 100,
  );
  const displayedStep: QuizStep = {
    ...currentStep,
    stepLabel: `Câu ${currentStepIndex + 1} / ${quizSteps.length}`,
  };
  const otherOptionLabel = currentStep.otherOptionLabel ?? "Khác";
  const hasSelectedOther =
    currentStep.type === "multi"
      ? getArrayValue(answers[currentStep.id]).includes(otherOptionLabel)
      : getStringValue(answers[currentStep.id]) === otherOptionLabel;
  const otherText = currentStep.otherAnswerKey
    ? getStringValue(answers[currentStep.otherAnswerKey])
    : "";
  const needsOtherDetails =
    currentStep.allowOther &&
    hasSelectedOther &&
    Boolean(currentStep.otherAnswerKey) &&
    otherText.trim().length < 2;

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const storedData = loadSleepCheck();
      setAnswers(storedData.answers);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  function handleAnswersChange(nextAnswers: QuizAnswers) {
    setAnswers(nextAnswers);
    saveSleepCheck(nextAnswers);
  }

  function goBack() {
    if (currentStepIndex === 0) {
      router.push("/");
      return;
    }

    setCurrentStepIndex((stepIndex) => stepIndex - 1);
  }

  function goNext() {
    if (!canContinue) return;

    if (!isLastStep) {
      setCurrentStepIndex((stepIndex) => stepIndex + 1);
      return;
    }

    router.push("/result");
  }

  return (
    <main className="cosmic-shell min-h-dvh px-4 py-5">
      <div className="relative z-10 mx-auto w-full max-w-md">
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={goBack}
            aria-label="Quay lại"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/85 active:scale-95"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
            >
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm">
              ☾
            </div>

            <span className="text-base font-semibold tracking-wide">
              Vào Giấc
            </span>
          </div>

          <div className="h-10 w-10" />
        </header>

        <section className="pb-32 pt-7">
          <div
            role="progressbar"
            aria-label="Tiến độ"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="mb-7 h-1.5 overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400 transition-[width] duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <QuizStepView
            step={displayedStep}
            answers={answers}
            onChange={handleAnswersChange}
          />
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#050816]/90 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-md">
          <button
            type="button"
            onClick={goNext}
            disabled={!canContinue}
            className={[
              "w-full rounded-2xl px-5 py-4 text-sm font-medium transition active:scale-[0.99]",
              canContinue
                ? "bg-gradient-to-r from-violet-500 to-blue-500 text-white shadow-[0_0_36px_rgba(139,92,246,0.35)]"
                : "cursor-not-allowed bg-white/10 text-white/35",
            ].join(" ")}
          >
            {isLastStep ? "Xem kết quả" : "Tiếp tục"}
          </button>

          {needsOtherDetails && (
            <p className="mt-3 text-center text-xs text-white/45">
              Nếu chọn “Khác”, hãy mô tả ngắn vấn đề của bạn để tiếp tục.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}