"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
} from "react";
import { FullSessionPlayer } from "../audio/FullSessionPlayer";
import { ProductComboSection } from "../products/ProductComboSection";
import { trackEvent } from "../../lib/clientEvents";
import type { GuidedSession } from "../../lib/guidedSessions";
import { QuizIcon } from "../quiz/QuizIcon";

type GuidedSessionListenPageProps = {
  session: GuidedSession;
};

export function GuidedSessionListenPage({
  session,
}: GuidedSessionListenPageProps) {
  const hasTrackedViewRef =
    useRef(false);

  useEffect(() => {
    if (
      hasTrackedViewRef.current
    ) {
      return;
    }

    hasTrackedViewRef.current = true;

    void trackEvent({
      eventName:
        "listen_page_viewed",
      resultId: session.id,
      comboId:
        session.productComboId,
      metadata: {
        sessionId: session.id,
        sessionSlug:
          session.slug,
      },
    });
  }, [session]);

  function trackGuideOpened() {
    void trackEvent({
      eventName: "guide_opened",
      resultId: session.id,
      comboId:
        session.productComboId,
      metadata: {
        sessionId: session.id,
        recommendedGuideSection:
          session.recommendedGuideSection,
      },
    });
  }

  return (
    <main className="cosmic-shell min-h-dvh px-4 py-5">
      <div className="relative z-10 mx-auto w-full max-w-md">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="Về trang chính"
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
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/70"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm">
              <QuizIcon
                name="late-moon"
                className="h-[18px] w-[18px]"
               />
            </div>

            <span className="text-base font-semibold tracking-wide text-white">
              Vào Giấc
            </span>
          </Link>

          <div
            aria-hidden="true"
            className="h-10 w-10"
          />
        </header>

        <section className="pb-8 pt-6">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] shadow-[0_0_40px_rgba(139,92,246,0.2)]">
              <div className="hero-orb h-11 w-11 rounded-full" />
            </div>

            <p className="mt-4 text-[11px] font-medium tracking-wide text-violet-200/75">
              PHIÊN NGHE DÀNH CHO TỐI NAY
            </p>

            <h1 className="mt-2 text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] text-white">
              {session.title}
            </h1>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/58">
              {session.description}
            </p>
          </div>

          <div className="mt-6">
            <FullSessionPlayer
              session={session}
            />
          </div>

          <section
            aria-labelledby="sleep-guide-title"
            className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-5"
          >
            <p className="text-[11px] font-medium tracking-wide text-sky-200/70">
              PDF HƯỚNG DẪN ĐI KÈM
            </p>

            <h2
              id="sleep-guide-title"
              className="mt-1.5 text-lg font-semibold leading-6 text-white/92"
            >
              Sổ tay cho tối nay
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/55">
              Nếu muốn chuẩn bị trước
              khi nghe, hãy bắt đầu từ{" "}
              <span className="text-white/78">
                {
                  session.recommendedGuideSection
                }
              </span>
              .
            </p>

            <a
              href={session.guideUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={
                trackGuideOpened
              }
              className="mt-4 flex w-full items-center justify-center rounded-2xl border border-sky-300/18 bg-sky-300/[0.075] px-5 py-3.5 text-center text-sm font-medium text-sky-100 transition hover:bg-sky-300/[0.11] active:scale-[0.99]"
            >
              Mở PDF hướng dẫn
            </a>
          </section>

          <ProductComboSection
            comboId={
              session.productComboId
            }
            resultId={session.id}
            placement="listen"
          />

          <section className="mt-6 rounded-3xl border border-white/8 bg-black/10 px-5 py-4">
            <h2 className="text-sm font-medium text-white/78">
              Lưu ý
            </h2>

            <p className="mt-1.5 text-xs leading-5 text-white/42">
              Audio và tài liệu này
              hỗ trợ thư giãn, không
              dùng để chẩn đoán hoặc
              thay thế thăm khám. Nếu
              khó ngủ kéo dài hoặc ảnh
              hưởng rõ đến sinh hoạt,
              hãy trao đổi với chuyên
              gia y tế.
            </p>
          </section>

          <Link
            href="/"
            className="mt-5 flex w-full items-center justify-center rounded-2xl border border-white/12 bg-white/[0.045] px-5 py-4 text-center text-sm text-white/62 transition hover:bg-white/[0.07] active:scale-[0.99]"
          >
            Về trang chính
          </Link>
        </section>
      </div>
    </main>
  );
}