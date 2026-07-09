"use client";

import { getAnonymousId } from "@/app/lib/clientEvents";
import { validateContact } from "@/app/lib/contactValidation";
import { QuizAnswers } from "@/app/lib/quizTypes";
import { SleepResult } from "@/app/lib/resultEngine";
import { useEffect, useState } from "react";

type LeadCaptureModalProps = {
  open: boolean;
  result: SleepResult;
  answers: QuizAnswers;
  onClose: () => void;
};

export function LeadCaptureModal({
  open,
  result,
  answers,
  onClose,
}: LeadCaptureModalProps) {
  const [contactValue, setContactValue] = useState("");
  const [contactError, setContactError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactValidation = validateContact(contactValue);
  const canSubmitLead = contactValidation.valid && !isSubmitting;

  useEffect(() => {
    if (!open) return;

    setContactError("");
    setIsSubmitted(false);
    setIsSubmitting(false);
  }, [open]);

  async function handleSubmitLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanContact = contactValue.trim();
    const validation = validateContact(cleanContact);

    if (!validation.valid) {
      setContactError(validation.message ?? "Thông tin chưa hợp lệ.");
      return;
    }

    setContactError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          anonymousId: getAnonymousId(),
          contact: cleanContact,
          resultId: result.id,
          comboId: result.comboId,
          answers,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setContactError(data.error ?? "Không thể lưu thông tin.");
        return;
      }

      setIsSubmitted(true);
    } catch {
      setContactError("Có lỗi kết nối. Hãy thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 px-4 pb-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[2rem] border border-white/12 bg-[#090d20] p-5 shadow-[0_0_80px_rgba(139,92,246,0.35)]">
        {!isSubmitted ? (
          <>
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-violet-500/20 text-2xl">
              ☾
            </div>

            <h2 className="text-center text-2xl font-semibold leading-tight">
              Nhận bản full cho tối nay
            </h2>

            <p className="mx-auto mt-3 max-w-xs text-center text-sm leading-6 text-white/55">
              Để nhận phiên âm thanh đầy đủ theo kết quả của bạn, hãy để lại
              email hoặc số điện thoại.
            </p>

            <form onSubmit={handleSubmitLead} className="mt-6">
              <label
                htmlFor="lead-contact"
                className="text-sm font-medium text-white/80"
              >
                Email hoặc số điện thoại
              </label>

              <input
                id="lead-contact"
                value={contactValue}
                onChange={(event) => {
                  setContactValue(event.target.value);

                  if (contactError) {
                    const validation = validateContact(event.target.value);

                    setContactError(
                      validation.valid ? "" : validation.message ?? ""
                    );
                  }
                }}
                onBlur={() => {
                  const validation = validateContact(contactValue);

                  setContactError(
                    validation.valid ? "" : validation.message ?? ""
                  );
                }}
                placeholder="Ví dụ: email@gmail.com hoặc 09..."
                className={[
                  "mt-3 w-full rounded-2xl border bg-white/[0.06] px-4 py-4 text-sm text-white outline-none placeholder:text-white/28",
                  contactError
                    ? "border-red-300/60 focus:border-red-300/80"
                    : "border-white/10 focus:border-violet-300/60",
                ].join(" ")}
              />

              {contactError && (
                <p className="mt-2 text-xs leading-5 text-red-300/85">
                  {contactError}
                </p>
              )}

              <button
                type="submit"
                disabled={!canSubmitLead}
                className={[
                  "mt-4 w-full rounded-2xl px-5 py-4 text-sm font-medium transition active:scale-[0.99]",
                  canSubmitLead
                    ? "bg-gradient-to-r from-violet-500 to-blue-500 text-white shadow-[0_0_36px_rgba(139,92,246,0.35)]"
                    : "cursor-not-allowed bg-white/10 text-white/35",
                ].join(" ")}
              >
                {isSubmitting ? "Đang lưu..." : "Nhận bản full →"}
              </button>
            </form>

            <button
              onClick={onClose}
              className="mt-4 w-full text-center text-sm text-white/45"
            >
              Để sau
            </button>

            <p className="mt-4 text-center text-[11px] leading-5 text-white/35">
              Không cần tạo tài khoản. Thông tin này chỉ dùng để gửi lại phiên
              nghe phù hợp với kết quả của bạn.
            </p>
          </>
        ) : (
          <>
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-sky-500/20 text-2xl">
              ✓
            </div>

            <h2 className="text-center text-2xl font-semibold leading-tight">
              Đã ghi nhận
            </h2>

            <p className="mx-auto mt-3 max-w-xs text-center text-sm leading-6 text-white/55">
              Thông tin của bạn đã được lưu. Bước sau mình sẽ nối phần gửi bản
              full qua email/Zalo.
            </p>

            <button
              onClick={onClose}
              className="mt-6 w-full rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-4 text-sm font-medium text-white shadow-[0_0_36px_rgba(139,92,246,0.35)] active:scale-[0.99]"
            >
              Đóng
            </button>
          </>
        )}
      </div>
    </div>
  );
}