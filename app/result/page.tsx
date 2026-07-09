"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSleepResult, SleepResult } from "../lib/resultEngine";
import { QuizAnswers } from "../lib/quizTypes";
import { loadSleepCheck } from "../lib/sleepStorage";
import { trackEvent } from "../lib/clientEvents";
import { SleepSoundPreview } from "../components/audio/SleepSoundPreview";
import { ProductComboSection } from "../components/products/ProductComboSection";
import { LeadCaptureModal } from "../components/leads/LeadCaptureModal";

export default function ResultPage() {
  const router = useRouter();

  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [result, setResult] = useState<SleepResult | null>(null);
  const [showLeadModal, setShowLeadModal] = useState(false);

  useEffect(() => {
    const storedData = loadSleepCheck();
    const nextResult = getSleepResult(storedData.answers);

    setAnswers(storedData.answers);
    setResult(nextResult);

    trackEvent({
      eventName: "result_viewed",
      resultId: nextResult.id,
      comboId: nextResult.comboId,
    });
  }, []);

  function openLeadModal(source = "unknown") {
    if (result) {
      trackEvent({
        eventName: "lead_modal_opened",
        resultId: result.id,
        comboId: result.comboId,
        metadata: {
          source,
        },
      });
    }

    setShowLeadModal(true);
  }

  function closeLeadModal() {
    setShowLeadModal(false);
  }

  if (!result) {
    return (
      <main className="cosmic-shell min-h-screen px-4 py-5">
        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md items-center justify-center">
          <p className="text-sm text-white/60">Đang tạo kết quả...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="cosmic-shell min-h-screen px-4 py-5">
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        <header className="flex items-center justify-between">
          <button
            onClick={() => router.push("/quiz")}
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

        <section className="flex flex-1 flex-col justify-center py-10">
          <div className="mx-auto mb-7 flex h-40 w-40 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-[0_0_70px_rgba(139,92,246,0.35)]">
            <div className="hero-orb h-28 w-28 rounded-full" />
          </div>

          <div className="text-center">
            <p className="text-sm text-violet-200/80">Kết quả Sleep Check</p>

            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight">
              {result.title}
            </h1>

            <p className="mt-3 text-base leading-6 text-white/72">
              {result.subtitle}
            </p>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-white/55">
              {result.description}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {result.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/12 bg-white/8 px-3 py-2 text-xs text-white/72"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <SleepSoundPreview
            durationSeconds={30}
            onStarted={() => {
              trackEvent({
                eventName: "audio_preview_started",
                resultId: result.id,
                comboId: result.comboId,
              });
            }}
            onStopped={({ elapsedSeconds }) => {
              trackEvent({
                eventName: "audio_preview_stopped",
                resultId: result.id,
                comboId: result.comboId,
                metadata: {
                  elapsedSeconds,
                },
              });
            }}
            onCompleted={() => {
              trackEvent({
                eventName: "audio_preview_completed",
                resultId: result.id,
                comboId: result.comboId,
              });
            }}
            onRequestFull={(source) => {
              openLeadModal(source);
            }}
          />
          </div>

          <ProductComboSection comboId={result.comboId} resultId={result.id} />

          <button
            onClick={() => router.push("/quiz")}
            className="mt-5 w-full rounded-2xl border border-white/12 bg-white/8 px-5 py-4 text-sm text-white/72 active:scale-[0.99]"
          >
            Làm lại Sleep Check
          </button>
        </section>
      </div>

      <LeadCaptureModal
        open={showLeadModal}
        result={result}
        answers={answers}
        onClose={closeLeadModal}
      />
    </main>
  );
}