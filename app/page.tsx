"use client";

import { useRouter } from "next/navigation";

const STORAGE_KEY = "vao_giac_sleep_check";

const painBubbles = [
  "Suy nghĩ nhiều",
  "Hay tỉnh lúc 2AM",
  "Dùng điện thoại khuya",
  "Nhạy tiếng ồn",
  "Căng thẳng",
  "Ngủ chập chờn",
  "Bồn chồn cơ thể",
  "Khác",
];

export default function HomePage() {
  const router = useRouter();

  function startSleepCheck(firstChoice?: string) {
    const payload = {
      answers: {
        mainProblem: firstChoice ? [firstChoice] : [],
      },
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    router.push("/quiz");
  }

  return (
    <main className="cosmic-shell min-h-screen px-4 py-5">
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm">
              ☾
            </div>

            <span className="text-base font-semibold tracking-wide">
              Vào Giấc
            </span>
          </div>

          <button className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/80">
            Ủng hộ
          </button>
        </header>

        <section className="flex flex-1 flex-col items-center justify-center pb-8 pt-12 text-center">
          <div className="mb-5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
            Công cụ miễn phí giúp bạn hiểu giấc ngủ của mình
          </div>

          <h1 className="max-w-sm text-4xl font-semibold leading-tight tracking-tight">
            Tối nay bạn{" "}
            <span className="bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">
              khó ngủ
            </span>{" "}
            kiểu gì?
          </h1>

          <p className="mt-5 max-w-xs text-sm leading-6 text-white/68">
            Làm Sleep Check 30 giây để biết đầu óc bạn đang ở trạng thái nào và
            nhận gợi ý phù hợp cho tối nay.
          </p>

          <button
            onClick={() => startSleepCheck()}
            className="hero-orb soft-pulse mt-9 flex h-44 w-44 flex-col items-center justify-center rounded-full text-center active:scale-95"
          >
            <span className="text-xl font-semibold leading-tight">
              Bắt đầu
              <br />
              Sleep Check
            </span>

            <span className="mt-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-xl">
              →
            </span>
          </button>

          <div className="mt-6 flex items-center gap-2 text-[11px] text-white/55">
            <span>Miễn phí</span>
            <span>•</span>
            <span>Không cần đăng ký</span>
            <span>•</span>
            <span>Lưu trên máy của bạn</span>
          </div>
        </section>

        <section className="pb-8">
          <h2 className="text-center text-xl font-semibold">
            Tối nay bạn đang gặp điều gì?
          </h2>

          <p className="mt-2 text-center text-xs text-white/55">
            Chọn điều gần nhất với bạn để bắt đầu.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {painBubbles.map((item) => (
              <button
                key={item}
                onClick={() => startSleepCheck(item)}
                className="glass-card min-h-20 rounded-3xl px-3 py-4 text-sm text-white/88 active:scale-[0.98]"
              >
                {item}
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}