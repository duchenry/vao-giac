"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QuizAnswers, QuizStep } from "../lib/quizTypes";
import { quizSteps } from "../lib/quizSteps";
import { clearSleepCheck, loadSleepCheck, saveSleepCheck } from "../lib/sleepStorage";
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

  useEffect(() => {
    const storedData = loadSleepCheck();
    setAnswers(storedData.answers);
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

    console.log("Sleep Check answers:", answers);

    // Bước sau mình sẽ chuyển sang /result ở đây.
    router.push("/result");
  }

  function resetQuiz() {
    clearSleepCheck();
    setAnswers({});
    setCurrentStepIndex(0);
  }

  return (
    <main className="cosmic-shell min-h-screen px-4 py-5">
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        <header className="flex items-center justify-between">
          <button
            onClick={goBack}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-lg text-white/80"
          >
            ←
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

        <section className="pt-8">
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>Sleep Check</span>
              <span>{currentStep.progress}%</span>
            </div>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400 transition-all"
                style={{ width: `${currentStep.progress}%` }}
              />
            </div>
          </div>

          <QuizStepView
            step={currentStep}
            answers={answers}
            onChange={handleAnswersChange}
          />
        </section>

        <div className="mt-auto pb-5 pt-8">
          <button
            onClick={goNext}
            disabled={!canContinue}
            className={[
              "w-full rounded-2xl px-5 py-4 text-sm font-medium transition active:scale-[0.99]",
              canContinue
                ? "bg-gradient-to-r from-violet-500 to-blue-500 text-white shadow-[0_0_36px_rgba(139,92,246,0.35)]"
                : "cursor-not-allowed bg-white/10 text-white/35",
            ].join(" ")}
          >
            {isLastStep ? "Xem kết quả →" : "Tiếp tục →"}
          </button>

          {!canContinue && currentStep.allowOther && (
            <p className="mt-3 text-center text-xs text-white/45">
              Nếu chọn “Khác”, hãy mô tả ngắn vấn đề của bạn để tiếp tục.
            </p>
          )}

          <button
            onClick={resetQuiz}
            className="mt-4 w-full text-center text-sm text-white/45"
          >
            Xóa lựa chọn
          </button>
        </div>
      </div>
    </main>
  );
}