"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

type RequestFullSource =
  | "stopped"
  | "completed"
  | "manual";

type SleepSoundPreviewProps = {
  audioUrl?: string;
  durationSeconds?: number;
  onRequestFull?: (
    source: RequestFullSource,
  ) => void;
  onStarted?: () => void;
  onStopped?: (payload: {
    elapsedSeconds: number;
  }) => void;
  onCompleted?: () => void;
};

type PreviewPhase =
  | "idle"
  | "playing"
  | "paused"
  | "completed";

const waveBars = Array.from(
  { length: 24 },
  (_, index) => ({
    height: 10 + ((index * 9) % 30),
    delay: index * 45,
    duration:
      850 + ((index * 37) % 380),
  }),
);

export function SleepSoundPreview({
  audioUrl = "",
  durationSeconds = 30,
  onRequestFull,
  onStarted,
  onStopped,
  onCompleted,
}: SleepSoundPreviewProps) {
  const audioRef =
    useRef<HTMLAudioElement | null>(
      null,
    );

  const hasStartedRef =
    useRef(false);

  const hasCompletedRef =
    useRef(false);

  const [phase, setPhase] =
    useState<PreviewPhase>("idle");

  const [
    elapsedSeconds,
    setElapsedSeconds,
  ] = useState(0);

  const [
    hasAudioError,
    setHasAudioError,
  ] = useState(false);

  const previewLimit =
    Number.isFinite(durationSeconds)
      ? Math.max(
          1,
          durationSeconds,
        )
      : 30;

  const progress = Math.min(
    100,
    (elapsedSeconds / previewLimit) *
      100,
  );

  const timeLeft = Math.max(
    0,
    Math.ceil(
      previewLimit - elapsedSeconds,
    ),
  );

  const isPlaying =
    phase === "playing";

  const canPlay =
    Boolean(audioUrl) &&
    !hasAudioError;

  function reportStopped(
    currentTime: number,
  ) {
    onStopped?.({
      elapsedSeconds: Math.max(
        0,
        Math.round(currentTime),
      ),
    });
  }

  function pausePreview({
    report = true,
  }: {
    report?: boolean;
  } = {}) {
    const audio = audioRef.current;

    if (!audio) return;

    audio.pause();

    setElapsedSeconds(
      Math.min(
        audio.currentTime,
        previewLimit,
      ),
    );

    setPhase("paused");

    if (report) {
      reportStopped(
        audio.currentTime,
      );
    }
  }

  function completePreview() {
    if (hasCompletedRef.current) {
      return;
    }

    const audio = audioRef.current;

    hasCompletedRef.current = true;
    audio?.pause();

    if (audio) {
      const completionTime =
        Number.isFinite(audio.duration) &&
        audio.duration > 0
          ? Math.min(
              previewLimit,
              audio.duration,
            )
          : previewLimit;

      audio.currentTime =
        completionTime;
    }

    setElapsedSeconds(previewLimit);
    setPhase("completed");
    onCompleted?.();
  }

  async function playPreview() {
    const audio = audioRef.current;

    if (!audio || !canPlay) {
      return;
    }

    if (phase === "completed") {
      audio.currentTime = 0;
      setElapsedSeconds(0);
      hasCompletedRef.current = false;
    }

    try {
      await audio.play();
      setPhase("playing");

      if (!hasStartedRef.current) {
        hasStartedRef.current = true;
        onStarted?.();
      }
    } catch {
      setHasAudioError(true);
      setPhase("idle");
    }
  }

  function handleReceiveFile() {
    const audio = audioRef.current;

    if (audio && !audio.paused) {
      pausePreview();
    }

    onRequestFull?.("manual");
  }

  useEffect(() => {
    const audio = audioRef.current;

    audio?.pause();

    if (audio) {
      audio.currentTime = 0;
    }

    hasStartedRef.current = false;
    hasCompletedRef.current = false;

    setPhase("idle");
    setElapsedSeconds(0);
    setHasAudioError(false);
  }, [audioUrl, previewLimit]);

  useEffect(() => {
    const audio = audioRef.current;

    return () => {
      audio?.pause();
    };
  }, []);

  return (
    <section
      aria-labelledby="audio-preview-title"
      className="glass-card rounded-[2rem] p-5"
    >
      <audio
        ref={audioRef}
        src={audioUrl || undefined}
        preload="metadata"
        onLoadedMetadata={() =>
          setHasAudioError(false)
        }
        onTimeUpdate={(event) => {
          const currentTime =
            event.currentTarget
              .currentTime;

          if (
            currentTime >=
            previewLimit
          ) {
            completePreview();
            return;
          }

          setElapsedSeconds(
            currentTime,
          );
        }}
        onEnded={completePreview}
        onError={() => {
          setHasAudioError(true);
          setPhase("idle");
        }}
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <h2
            id="audio-preview-title"
            className="text-sm font-medium text-white/90"
          >
            Nghe thử phiên này
          </h2>

          <p className="mt-2 text-sm leading-6 text-white/52">
            Nghe thử tối đa{" "}
            {previewLimit} giây trước
            khi nhận audio đầy đủ và
            PDF hướng dẫn đi kèm.
          </p>
        </div>

        <div
          aria-live="polite"
          className="shrink-0 rounded-full border border-white/12 bg-white/8 px-3 py-1 text-xs text-white/65"
        >
          {phase === "completed"
            ? "Đã nghe thử"
            : `${timeLeft} giây`}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl border border-white/8 bg-black/10 px-4 pb-3 pt-4">
        <div
          aria-hidden="true"
          className="flex h-12 items-center justify-center gap-1"
        >
          {waveBars.map(
            (bar, index) => (
              <div
                key={index}
                className={[
                  "w-1 rounded-full bg-gradient-to-t from-violet-400/60 to-sky-300/85 transition-opacity",
                  isPlaying
                    ? "animate-[soundBar_1.2s_ease-in-out_infinite]"
                    : "",
                ].join(" ")}
                style={{
                  height: `${bar.height}px`,
                  opacity: isPlaying
                    ? 0.9
                    : 0.25,
                  animationDelay: `${bar.delay}ms`,
                  animationDuration: `${bar.duration}ms`,
                }}
              />
            ),
          )}
        </div>

        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400 transition-[width] duration-200"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          if (isPlaying) {
            pausePreview();
          } else {
            void playPreview();
          }
        }}
        disabled={!canPlay}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/14 bg-white/8 px-5 py-4 text-center text-sm font-medium text-white/85 transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          aria-hidden="true"
          className="text-base"
        >
          {isPlaying ? "Ⅱ" : "▶"}
        </span>

        <span>
          {!audioUrl
            ? "Chưa có audio nghe thử"
            : hasAudioError
              ? "Không thể phát audio"
              : isPlaying
                ? "Tạm dừng"
                : phase === "paused"
                  ? "Tiếp tục nghe"
                  : phase ===
                      "completed"
                    ? "Nghe lại từ đầu"
                    : `Nghe thử ${previewLimit} giây`}
        </span>
      </button>

      <button
        type="button"
        onClick={handleReceiveFile}
        className="mt-3 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-4 text-center text-sm font-semibold text-white shadow-[0_0_32px_rgba(139,92,246,0.3)] transition active:scale-[0.99]"
      >
        Nhận audio và PDF miễn phí
      </button>

      <p className="mt-3 text-center text-[11px] leading-5 text-white/40">
        Bạn có thể nhận ngay mà
        không cần nghe hết phần
        nghe thử.
      </p>
    </section>
  );
}