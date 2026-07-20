"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SleepSoundPreview } from "../components/audio/SleepSoundPreview";
import { LeadCaptureModal } from "../components/leads/LeadCaptureModal";
import { ProductComboSection } from "../components/products/ProductComboSection";
import { trackEvent } from "../lib/clientEvents";
import { getGuidedSession } from "../lib/guidedSessions";
import {
  getVisibleQuizQuestions,
  quizSteps,
} from "../lib/quizSteps";
import {
  getSleepResult,
  type SleepResult,
} from "../lib/resultEngine";
import {
  getSafetyNotice,
  severityDescriptions,
} from "../lib/sleepProfiles";
import { loadSleepCheck } from "../lib/sleepStorage";
import type {
  QuizAnswers,
  QuizQuestion,
} from "../lib/quizTypes";
import { QuizIcon } from "../components/quiz/QuizIcon";

function getAnswerValues(
  value: string | string[] | undefined,
): string[] {
  if (Array.isArray(value)) {
    return value;
  }

  if (
    typeof value === "string" &&
    value.length > 0
  ) {
    return [value];
  }

  return [];
}

function isQuestionComplete(
  question: QuizQuestion,
  answers: QuizAnswers,
): boolean {
  if (question.required === false) {
    return true;
  }

  const answer =
    answers[question.id];

  const selectedValues =
    getAnswerValues(answer);

  const validOptionValues =
    new Set(
      question.options.map(
        (option) => option.value,
      ),
    );

  if (question.type === "single") {
    if (
      typeof answer !== "string" ||
      !validOptionValues.has(answer)
    ) {
      return false;
    }
  } else {
    if (
      !Array.isArray(answer) ||
      selectedValues.length === 0 ||
      selectedValues.some(
        (value) =>
          !validOptionValues.has(value),
      )
    ) {
      return false;
    }

    if (
      typeof question.maxSelections ===
        "number" &&
      selectedValues.length >
        question.maxSelections
    ) {
      return false;
    }

    if (
      question.exclusiveOptionValue &&
      selectedValues.includes(
        question.exclusiveOptionValue,
      ) &&
      selectedValues.length > 1
    ) {
      return false;
    }
  }

  if (
    !question.allowOther ||
    !question.otherAnswerKey
  ) {
    return true;
  }

  const otherValue =
    question.otherOptionValue ??
    "other";

  if (
    !selectedValues.includes(otherValue)
  ) {
    return true;
  }

  const otherAnswer =
    answers[
      question.otherAnswerKey
    ];

  return (
    typeof otherAnswer === "string" &&
    otherAnswer.trim().length >= 2
  );
}

function hasCompletedQuiz(
  answers: QuizAnswers,
): boolean {
  return quizSteps.every((step) => {
    const visibleQuestions =
      getVisibleQuizQuestions(
        step,
        answers,
      );

    return (
      visibleQuestions.length > 0 &&
      visibleQuestions.every(
        (question) =>
          isQuestionComplete(
            question,
            answers,
          ),
      )
    );
  });
}

export default function ResultPage() {
  const router = useRouter();

  const [answers, setAnswers] =
    useState<QuizAnswers>({});

  const [result, setResult] =
    useState<SleepResult | null>(
      null,
    );

  const [
    showLeadModal,
    setShowLeadModal,
  ] = useState(false);

  useEffect(() => {
    const frameId =
      window.requestAnimationFrame(
        () => {
          const storedData =
            loadSleepCheck();

          if (
            !hasCompletedQuiz(
              storedData.answers,
            )
          ) {
            router.replace("/quiz");
            return;
          }

          const nextResult =
            getSleepResult(
              storedData.answers,
            );

          setAnswers(
            storedData.answers,
          );

          setResult(nextResult);

          void trackEvent({
            eventName:
              "result_viewed",
            resultId:
              nextResult.id,
            comboId:
              nextResult.comboId,
            metadata: {
              sessionId:
                nextResult.sessionId,
              severityLabel:
                nextResult.severityLabel,
              safetyFlags:
                nextResult.safetyFlags,
            },
          });
        },
      );

    return () =>
      window.cancelAnimationFrame(
        frameId,
      );
  }, [router]);

  function openLeadModal(
    source = "unknown",
  ) {
    if (result) {
      void trackEvent({
        eventName:
          "lead_modal_opened",
        resultId: result.id,
        comboId: result.comboId,
        metadata: {
          source,
          sessionId:
            result.sessionId,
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
          <p className="text-sm text-white/60">
            Đang kiểm tra kết quả...
          </p>
        </div>
      </main>
    );
  }

  const guidedSession =
    getGuidedSession(
      result.sessionId,
    );

  const safetyNotices =
    result.safetyFlags.map(
      (flag) => ({
        flag,
        ...getSafetyNotice(flag),
      }),
    );

  return (
    <main className="cosmic-shell min-h-dvh px-4 py-5">
      <div className="relative z-10 mx-auto w-full max-w-md">
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() =>
              router.push("/quiz")
            }
            aria-label="Quay lại"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/85 transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/70"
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
              <QuizIcon
              name="late-moon"
              className="h-[18px] w-[18px]"
               />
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
              PHIÊN PHÙ HỢP VỚI MỤC TIÊU TỐI NAY
            </p>

            <h1 className="mt-2 text-[1.75rem] font-semibold leading-tight tracking-[-0.025em]">
              {result.title}
            </h1>

            <p className="mt-3 text-base leading-6 text-white/72">
              {result.subtitle}
            </p>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-white/55">
              {result.description}
            </p>
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-violet-400/10 text-sm text-violet-200">
                ✓
              </span>

              <div>
              <p className="text-sm font-medium text-white/86">
                  Vì sao phiên này được chọn?
                </p>

                <p className="mt-1.5 text-sm leading-6 text-white/55">
                  {result.reason}
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-white/8 pt-4">
              <p className="text-sm font-medium text-white/86">
                Mức ảnh hưởng hiện tại
              </p>

              <p className="mt-1.5 text-sm leading-6 text-white/55">
                {
                  severityDescriptions[
                    result.severityLabel
                  ]
                }
              </p>
            </div>

            <div className="mt-4 border-t border-white/8 pt-4">
              <p className="text-sm font-medium text-white/86">
                Gợi ý cho tối nay
              </p>

              <p className="mt-1.5 text-sm leading-6 text-white/55">
                {result.guidance}
              </p>
            </div>
          </div>

          {safetyNotices.length >
            0 && (
            <section
              aria-labelledby="safety-title"
              className="mt-5 rounded-3xl border border-amber-300/15 bg-amber-300/[0.055] p-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-amber-300/10 text-amber-200">
                  !
                </span>

                <div>
                  <p className="text-[11px] font-medium tracking-wide text-amber-200/65">
                    KHÔNG PHẢI CHẨN
                    ĐOÁN
                  </p>

                  <h2
                    id="safety-title"
                    className="mt-0.5 text-base font-semibold text-white/90"
                  >
                    Một vài dấu hiệu
                    cần lưu ý
                  </h2>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {safetyNotices.map(
                  (notice) => (
                    <div
                      key={
                        notice.flag
                      }
                      className={[
                        "rounded-2xl border p-4",
                        notice.urgent
                          ? "border-rose-300/20 bg-rose-300/[0.06]"
                          : "border-white/8 bg-black/10",
                      ].join(" ")}
                    >
                      <h3 className="text-sm font-medium text-white/86">
                        {
                          notice.title
                        }
                      </h3>

                      <p className="mt-1.5 text-xs leading-5 text-white/52">
                        {
                          notice.description
                        }
                      </p>
                    </div>
                  ),
                )}
              </div>
            </section>
          )}

          <div className="mt-6">
            <SleepSoundPreview
              audioUrl={
                guidedSession.audioUrl
              }
              durationSeconds={
                guidedSession.previewSeconds
              }
              onStarted={() => {
                void trackEvent({
                  eventName:
                    "audio_preview_started",
                  resultId:
                    result.id,
                  comboId:
                    result.comboId,
                  metadata: {
                    sessionId:
                      result.sessionId,
                  },
                });
              }}
              onStopped={({
                elapsedSeconds,
              }) => {
                void trackEvent({
                  eventName:
                    "audio_preview_stopped",
                  resultId:
                    result.id,
                  comboId:
                    result.comboId,
                  metadata: {
                    sessionId:
                      result.sessionId,
                    elapsedSeconds,
                  },
                });
              }}
              onCompleted={() => {
                void trackEvent({
                  eventName:
                    "audio_preview_completed",
                  resultId:
                    result.id,
                  comboId:
                    result.comboId,
                  metadata: {
                    sessionId:
                      result.sessionId,
                  },
                });

                openLeadModal(
                  "completed",
                );
              }}
              onRequestFull={(
                source,
              ) => {
                openLeadModal(source);
              }}
            />
          </div>

          <ProductComboSection
            comboId={result.comboId}
            resultId={result.id}
          />

          <button
            type="button"
            onClick={() =>
              router.push("/quiz")
            }
            className="mt-5 w-full rounded-2xl border border-white/12 bg-white/8 px-5 py-4 text-sm text-white/72 transition active:scale-[0.99]"
          >
            Chọn lại
          </button>

          <p className="px-3 pb-2 pt-6 text-center text-[11px] leading-5 text-white/38">
            Vào Giấc cung cấp nội dung
            thư giãn và không thay thế
            tư vấn y tế.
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
