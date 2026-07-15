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
import { getGuidedSession } from "../lib/guidedSessions";

export default function ResultPage() {
  const router = useRouter();

  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [result, setResult] = useState<SleepResult | null>(null);
  const [showLeadModal, setShowLeadModal] = useState(false);
  
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const storedData = loadSleepCheck();
      const nextResult = getSleepResult(storedData.answers);
      
      setAnswers(storedData.answers);
      setResult(nextResult);
      
      trackEvent({
        eventName: "result_viewed",
        resultId: nextResult.id,
        comboId: nextResult.comboId,
      });
    });
    
    return () => window.cancelAnimationFrame(frameId);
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
      <main className="cosmic-shell min-h-dvh px-4 py-5">
        <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-2.5rem)] w-full max-w-md items-center justify-center">
          <p className="text-sm text-white/60">Đang tạo kết quả...</p>
        </div>
      </main>
    );
  }
  const guidedSession = getGuidedSession(result.sessionId);
  
  return (
    <main className="cosmic-shell min-h-dvh px-4 py-5">
      <div className="relative z-10 mx-auto w-full max-w-md">
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.push("/quiz")}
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

        <section className="py-8">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] shadow-[0_0_45px_rgba(139,92,246,0.22)]">
            <div className="hero-orb h-14 w-14 rounded-full" />
          </div>

          <div className="mt-5 text-center">
            <p className="text-xs font-medium tracking-wide text-violet-200/80">
              Phiên phù hợp với bạn
            </p>

            <h1 className="mt-2 text-[1.6rem] font-semibold leading-tight tracking-tight">
              {result.title || "Phiên hướng dẫn cho tối nay"}
            </h1>

            {result.subtitle && (
              <p className="mt-3 text-base leading-6 text-white/72">
                {result.subtitle}
              </p>
            )}

            {result.description && (
              <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-white/55">
                {result.description}
              </p>
            )}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
            <p className="text-sm font-medium text-white/82">
              Vì sao bạn nhận phiên này?
            </p>

            <p className="mt-2 text-sm leading-6 text-white/52">
              Dựa trên những gì bạn vừa chọn, đây là phiên phù hợp nhất với
              trạng thái của bạn tối nay.
            </p>
          </div>

          <div className="mt-6">
            <SleepSoundPreview
              audioUrl={guidedSession.audioUrl}
              durationSeconds={guidedSession.previewSeconds}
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
                openLeadModal("completed");
              }}
              onRequestFull={(source) => {
                openLeadModal(source);
              }}
            />
          </div>

          <ProductComboSection comboId={result.comboId} resultId={result.id} />

          <button
            type="button"
            onClick={() => router.push("/quiz")}
            className="mt-5 w-full rounded-2xl border border-white/12 bg-white/8 px-5 py-4 text-sm text-white/72 active:scale-[0.99]"
          >
            Chọn lại
          </button>

          <p className="px-3 pb-2 pt-6 text-center text-[11px] leading-5 text-white/38">
            Vào Giấc cung cấp nội dung thư giãn và không thay thế tư vấn y tế.
          </p>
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