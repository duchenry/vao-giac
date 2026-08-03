"use client";

import {
  useEffect,
  useRef,
} from "react";
import { useRouter } from "next/navigation";
import {
  saveSleepCheck,
} from "./lib/sleepStorage";
import {
  trackEvent,
} from "./lib/clientEvents";
import { QuizIcon } from "./components/quiz/QuizIcon";

export default function HomePage() {
  const router = useRouter();

  const hasTrackedPageView =
    useRef(false);

  useEffect(() => {
    if (
      hasTrackedPageView.current
    ) {
      return;
    }

    hasTrackedPageView.current = true;

    void trackEvent({
      eventName:
        "landing_page_viewed",
      metadata: {
        pageVariant: "home_v1",
      },
    });
  }, []);

  function startSleepCheck() {
    void trackEvent({
      eventName: "quiz_started",
      metadata: {
        entryPoint:
          "home_primary_cta",
      },
    });

    saveSleepCheck({});
    router.push("/quiz");
  }

  return (
    <main className="cosmic-shell min-h-dvh px-4 py-5">
      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-2.5rem)] w-full max-w-md flex-col">
        <header className="flex items-center">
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
        </header>

        <section className="flex flex-1 flex-col justify-center py-12 text-center">
          <div className="mx-auto rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
            Miễn phí · Khoảng 1 phút
          </div>

          <h1 className="mx-auto mt-6 max-w-sm text-4xl font-semibold leading-tight tracking-tight">
            Tối nay bạn{" "}
            <span className="bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">
              khó ngủ
            </span>{" "}
            kiểu gì?
          </h1>

          <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-white/68">
            Trả lời vài câu ngắn để
            nhận một phiên hướng dẫn
            phù hợp với trạng thái của
            bạn tối nay.
          </p>

          <button
            type="button"
            onClick={startSleepCheck}
            className="relative isolate mx-auto mt-8 flex h-44 w-44 items-center justify-center rounded-full text-center active:scale-95"
          >
            <span
              aria-hidden="true"
              className="hero-orb soft-pulse absolute inset-0 rounded-full"
            />

            <span className="relative z-10 text-xl font-semibold tracking-tight">
              Bắt đầu
            </span>
          </button>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-white/60">
            <span>
              Không cần tạo tài khoản
            </span>

            <span aria-hidden="true">
              ·
            </span>

            <span>
              Lưu trên thiết bị
            </span>
          </div>
        </section>

        <section className="glass-card rounded-[2rem] p-5 text-left">
          <p className="text-sm font-semibold text-white/90">
            Sau vài câu ngắn, bạn sẽ
            nhận được
          </p>

          <div className="mt-4 space-y-3">
            {[
              "Kết quả về trạng thái nổi bật tối nay",
              "Một phiên hướng dẫn bằng giọng đọc phù hợp",
              "Bản nghe thử 30 giây trước khi nhận phiên đầy đủ",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-xs text-violet-200">
                  ✓
                </span>

                <span className="text-sm leading-5 text-white/62">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        <p className="px-3 pb-2 pt-6 text-center text-[11px] leading-5 text-white/38">
          Vào Giấc cung cấp nội dung
          thư giãn và không thay thế
          tư vấn y tế.
        </p>
      </div>
    </main>
  );
}