"use client";

import {
  getAnonymousId,
  trackEvent,
} from "@/app/lib/clientEvents";
import { validateContact } from "@/app/lib/contactValidation";
import { getGuidedSession } from "@/app/lib/guidedSessions";
import type { QuizAnswers } from "@/app/lib/quizTypes";
import type { SleepResult } from "@/app/lib/resultEngine";
import {
  useCallback,
  useEffect,
  useState,
} from "react";

type LeadCaptureModalProps = {
  open: boolean;
  result: SleepResult;
  answers: QuizAnswers;
  onClose: () => void;
};

const messengerPageUrl =
  process.env.NEXT_PUBLIC_MESSENGER_PAGE_URL?.trim() ??
  "";

type ModalView =
  | "messenger"
  | "email"
  | "email-success";

type LeadApiResponse = {
  ok?: boolean;
  error?: string;
  brevoContactSync?:
    | "synced"
    | "not-configured"
    | "missing-audio"
    | "failed";
};

export function LeadCaptureModal({
  open,
  result,
  answers,
  onClose,
}: LeadCaptureModalProps) {
  const [view, setView] =
    useState<ModalView>("messenger");

  const [email, setEmail] =
    useState("");

  const [emailError, setEmailError] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const guidedSession = getGuidedSession(
    result.sessionId,
  );

  const keyword =
    guidedSession.messengerKeyword;

  const messengerUrl = messengerPageUrl
    ? `${messengerPageUrl}?text=${encodeURIComponent(
        keyword,
      )}`
    : "";

  const hasMessengerPage =
    messengerUrl.length > 0;

  const handleClose = useCallback(() => {
    setView("messenger");
    setEmail("");
    setEmailError("");
    setIsSubmitting(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    function handleKeyDown(
      event: KeyboardEvent,
    ) {
      if (event.key === "Escape") {
        handleClose();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [handleClose, open]);

  function handleOpenMessenger() {
    void trackEvent({
      eventName:
        "messenger_receive_clicked",
      resultId: result.id,
      comboId: result.comboId,
      metadata: {
        sessionId: result.sessionId,
        keyword,
      },
    });
  }

  function showEmailForm() {
    setEmailError("");
    setView("email");

    void trackEvent({
      eventName:
        "email_receive_option_clicked",
      resultId: result.id,
      comboId: result.comboId,
      metadata: {
        sessionId: result.sessionId,
      },
    });
  }

  async function handleEmailSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const cleanEmail = email.trim();
    const validation =
      validateContact(cleanEmail);

    if (
      !validation.valid ||
      validation.type !== "email"
    ) {
      setEmailError(
        "Hãy nhập một địa chỉ email hợp lệ.",
      );

      return;
    }

    setEmailError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "/api/leads",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            anonymousId:
              getAnonymousId(),
            contact: cleanEmail,

            /**
             * Giữ resultId tương thích
             * với API hiện tại trong lúc
             * chuyển đổi từng file.
             */
            resultId:
              result.sessionId,

            profileId:
              result.profileId,

            sessionId:
              result.sessionId,

            comboId:
              result.comboId,

            answers,
          }),
        },
      );

      const data =
        (await response.json()) as LeadApiResponse;

      if (
        !response.ok ||
        data.ok !== true ||
        data.brevoContactSync !==
          "synced"
      ) {
        setEmailError(
          data.error ??
            "Hiện chưa thể gửi qua email. Bạn có thể nhận audio và PDF qua Messenger.",
        );

        return;
      }

      void trackEvent({
        eventName:
          "session_email_queued",
        resultId: result.id,
        comboId: result.comboId,
        metadata: {
          sessionId:
            result.sessionId,
        },
      });

      setView("email-success");
    } catch {
      setEmailError(
        "Không thể kết nối. Vui lòng kiểm tra mạng và thử lại.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div
      role="presentation"
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          handleClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/72 px-3 pb-3 backdrop-blur-sm md:items-center md:p-5"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="messenger-modal-title"
        className="max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto rounded-[2rem] border border-white/12 bg-[#090d20] p-5 shadow-[0_0_80px_rgba(139,92,246,0.35)] md:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-blue-500/25 text-xl">
            {view ===
            "email-success" ? (
              <span className="text-sky-300">
                ✓
              </span>
            ) : view === "email" ? (
              <span
                aria-hidden="true"
                className="text-sky-300"
              >
                ✉
              </span>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-sky-300"
              >
                <path
                  d="M21 11.6c0 4.65-4.03 8.4-9 8.4-.88 0-1.73-.12-2.53-.34L5.5 21.5l.75-3.44C4.25 16.53 3 14.21 3 11.6 3 6.95 7.03 3.2 12 3.2s9 3.75 9 8.4Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />

                <path
                  d="m7.6 14.2 3.1-3.3 2.2 1.7 3.5-3.8-3.1 3.3-2.2-1.7-3.5 3.8Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Đóng"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.045] text-white/50 transition hover:border-white/16 hover:bg-white/[0.08] hover:text-white/75 active:scale-95"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-[18px] w-[18px]"
            >
              <path
                d="m8 8 8 8M16 8l-8 8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {view === "messenger" && (
          <>
            <div className="mt-5">
              <p className="text-xs font-medium tracking-wide text-sky-300/85">
                NHẬN QUA MESSENGER
              </p>

              <h2
                id="messenger-modal-title"
                className="mt-2 text-2xl font-semibold leading-tight"
              >
                Nhận audio đầy đủ và PDF miễn phí
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/62">
                Bạn sẽ nhận được phiên nghe đầy đủ và PDF hướng dẫn đi kèm. Trong PDF, hãy bắt đầu từ {guidedSession.recommendedGuideSection}.
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-sky-300/10 bg-sky-300/[0.05] px-4 py-3.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-300/10 text-sky-200">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="m7 12 3 3 7-7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="text-sm leading-6 text-white/60">
                Sau khi Messenger mở, hãy gửi mã
                <span className="mx-1 font-medium text-white/88">
                  {keyword}
                </span>
                để nhận đúng audio và PDF.
              </p>
            </div>

            {hasMessengerPage ? (
              <a
                href={messengerUrl}
                target="_blank"
                rel="noreferrer"
                onClick={
                  handleOpenMessenger
                }
                className="mt-4 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-4 text-sm font-semibold text-white shadow-[0_0_36px_rgba(139,92,246,0.35)] transition active:scale-[0.99]"
              >
                Nhận audio và PDF qua Messenger
              </a>
            ) : (
              <div className="mt-4 rounded-2xl border border-amber-300/15 bg-amber-300/[0.06] p-4">
                <p className="text-sm leading-6 text-amber-100/75">
                  Hiện chưa thể nhận qua
                  Messenger. Bạn vẫn có
                  thể chọn nhận qua email
                  bên dưới.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={showEmailForm}
              className="mt-4 w-full text-center text-sm text-white/60 transition hover:text-white/78"
            >
              Hoặc{" "}
              <span className="underline underline-offset-4">
                nhận qua email
              </span>
            </button>

            <p className="mt-3 text-center text-[11px] leading-5 text-white/46">
              Nếu tin nhắn chưa có sẵn,
              hãy gửi mã
              <code className="ml-1 rounded-md bg-white/[0.06] px-1.5 py-0.5 font-medium tracking-wide text-white/68">
                {keyword}
              </code>
            </p>
          </>
        )}

        {view === "email" && (
          <>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  setEmailError("");
                  setView("messenger");
                }}
                className="text-xs font-medium text-sky-300/85"
              >
                ← Quay lại Messenger
              </button>

              <h2
                id="messenger-modal-title"
                className="mt-3 text-2xl font-semibold leading-tight"
              >
                Nhận audio và PDF qua email
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/55">
                Nhập email để nhận phiên nghe đầy đủ, PDF hướng dẫn đi kèm và gợi ý phần nên đọc trước.
              </p>
            </div>

            <form
              onSubmit={
                handleEmailSubmit
              }
              className="mt-5"
            >
              <label
                htmlFor="lead-email"
                className="text-sm font-medium text-white/75"
              >
                Email của bạn
              </label>

              <input
                id="lead-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(
                    event.target.value,
                  );

                  if (emailError) {
                    setEmailError("");
                  }
                }}
                placeholder="tenban@email.com"
                aria-invalid={Boolean(
                  emailError,
                )}
                aria-describedby={
                  emailError
                    ? "lead-email-error"
                    : undefined
                }
                className={[
                  "mt-3 w-full rounded-2xl border bg-white/[0.06] px-4 py-4 text-base text-white outline-none placeholder:text-white/28",
                  emailError
                    ? "border-red-300/60 focus:border-red-300/80"
                    : "border-white/10 focus:border-violet-300/60",
                ].join(" ")}
              />

              {emailError && (
                <p
                  id="lead-email-error"
                  className="mt-2 text-xs leading-5 text-red-300/85"
                >
                  {emailError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 w-full rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-4 text-sm font-semibold text-white shadow-[0_0_36px_rgba(139,92,246,0.35)] transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-55"
              >
                {isSubmitting
                  ? "Đang gửi..."
                  : "Gửi audio và PDF cho tôi"}
              </button>
            </form>

            <p className="mt-4 text-center text-[11px] leading-5 text-white/36">
              Không cần tạo tài khoản.
              Khi gửi yêu cầu, bạn đồng ý
              nhận audio, PDF và nội dung
              liên quan từ Vào Giấc qua
              email. Bạn có thể hủy đăng
              ký bất cứ lúc nào.
            </p>
          </>
        )}

        {view ===
          "email-success" && (
          <>
            <div className="mt-5 text-center">
              <p className="text-xs font-medium tracking-wide text-sky-300/85">
                YÊU CẦU ĐÃ ĐƯỢC GHI NHẬN
              </p>

              <h2
                id="messenger-modal-title"
                className="mt-2 text-2xl font-semibold leading-tight"
              >
                Audio và PDF sẽ được gửi tới email của bạn
              </h2>

              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/55">
                Hãy kiểm tra hộp thư
                <span className="mx-1 break-all font-medium text-white/78">
                  {email}.
                </span>
                Nếu chưa thấy, hãy xem thêm
                mục Thư rác hoặc Quảng cáo.
              </p>
            </div>

            {hasMessengerPage && (
              <a
                href={messengerUrl}
                target="_blank"
                rel="noreferrer"
                onClick={
                  handleOpenMessenger
                }
                className="mt-5 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-4 text-sm font-semibold text-white shadow-[0_0_36px_rgba(139,92,246,0.35)] transition active:scale-[0.99]"
              >
                Chưa nhận được email? Nhận
                qua Messenger
              </a>
            )}

            <button
              type="button"
              onClick={handleClose}
              className="mt-4 w-full text-center text-sm text-white/45"
            >
              Đóng
            </button>
          </>
        )}
      </section>
    </div>
  );
}