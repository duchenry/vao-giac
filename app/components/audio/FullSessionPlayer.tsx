"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";
import { trackEvent } from "../../lib/clientEvents";
import type { GuidedSession } from "../../lib/guidedSessions";

type FullSessionPlayerProps = {
  session: GuidedSession;
};

type PlayerPhase =
  | "idle"
  | "playing"
  | "paused"
  | "completed";

function formatTime(seconds: number) {
  if (
    !Number.isFinite(seconds) ||
    seconds < 0
  ) {
    return "0:00";
  }

  const wholeSeconds =
    Math.floor(seconds);
  const minutes = Math.floor(
    wholeSeconds / 60,
  );
  const remainingSeconds =
    wholeSeconds % 60;

  return `${minutes}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;
}

export function FullSessionPlayer({
  session,
}: FullSessionPlayerProps) {
  const audioRef =
    useRef<HTMLAudioElement | null>(
      null,
    );

  const hasStartedRef =
    useRef(false);
  const hasCompletedRef =
    useRef(false);

  const [phase, setPhase] =
    useState<PlayerPhase>("idle");
  const [
    currentTime,
    setCurrentTime,
  ] = useState(0);
  const [duration, setDuration] =
    useState(0);
  const [
    hasAudioError,
    setHasAudioError,
  ] = useState(false);

  const isPlaying =
    phase === "playing";
  const canSeek = duration > 0;

  const progress = canSeek
    ? Math.min(
        100,
        (currentTime / duration) *
          100,
      )
    : 0;

  const audioMimeType =
    session.audioFormat === "wav"
      ? "audio/wav"
      : "audio/mpeg";

  useEffect(() => {
    const audio = audioRef.current;

    return () => {
      audio?.pause();
    };
  }, []);

  function reportStarted() {
    if (hasStartedRef.current) {
      return;
    }

    hasStartedRef.current = true;

    void trackEvent({
      eventName:
        "full_audio_started",
      resultId: session.id,
      comboId:
        session.productComboId,
      metadata: {
        sessionId: session.id,
        audioFormat:
          session.audioFormat,
      },
    });
  }

  function reportPaused(
    elapsedSeconds: number,
  ) {
    void trackEvent({
      eventName:
        "full_audio_paused",
      resultId: session.id,
      comboId:
        session.productComboId,
      metadata: {
        sessionId: session.id,
        elapsedSeconds:
          Math.max(
            0,
            Math.round(
              elapsedSeconds,
            ),
          ),
        durationSeconds:
          Math.max(
            0,
            Math.round(duration),
          ),
      },
    });
  }

  function reportCompleted() {
    if (
      hasCompletedRef.current
    ) {
      return;
    }

    hasCompletedRef.current = true;
    hasStartedRef.current = false;

    void trackEvent({
      eventName:
        "full_audio_completed",
      resultId: session.id,
      comboId:
        session.productComboId,
      metadata: {
        sessionId: session.id,
        durationSeconds:
          Math.max(
            0,
            Math.round(duration),
          ),
      },
    });
  }

  async function playAudio() {
    const audio =
      audioRef.current;

    if (
      !audio ||
      hasAudioError
    ) {
      return;
    }

    if (
      phase === "completed" ||
      audio.ended
    ) {
      audio.currentTime = 0;
      setCurrentTime(0);
      hasCompletedRef.current =
        false;
    }

    try {
      await audio.play();
    } catch {
      setHasAudioError(true);
      setPhase("idle");
    }
  }

  function pauseAudio() {
    audioRef.current?.pause();
  }

  function togglePlayback() {
    if (isPlaying) {
      pauseAudio();
      return;
    }

    void playAudio();
  }

  function seekTo(
    nextTime: number,
  ) {
    const audio =
      audioRef.current;

    if (
      !audio ||
      !canSeek
    ) {
      return;
    }

    const safeTime = Math.min(
      duration,
      Math.max(0, nextTime),
    );

    audio.currentTime = safeTime;
    setCurrentTime(safeTime);

    if (
      safeTime < duration
    ) {
      hasCompletedRef.current =
        false;

      if (
        phase === "completed"
      ) {
        setPhase("paused");
      }
    }
  }

  return (
    <section
      aria-labelledby="full-session-player-title"
      className="glass-card rounded-[2rem] p-5"
    >
      <audio
        ref={audioRef}
        preload="metadata"
        playsInline
        onLoadedMetadata={(
          event,
        ) => {
          const nextDuration =
            event.currentTarget
              .duration;

          if (
            Number.isFinite(
              nextDuration,
            )
          ) {
            setDuration(
              nextDuration,
            );
          }
        }}
        onDurationChange={(
          event,
        ) => {
          const nextDuration =
            event.currentTarget
              .duration;

          if (
            Number.isFinite(
              nextDuration,
            )
          ) {
            setDuration(
              nextDuration,
            );
          }
        }}
        onTimeUpdate={(event) => {
          setCurrentTime(
            event.currentTarget
              .currentTime,
          );
        }}
        onPlay={() => {
          setPhase("playing");
          reportStarted();
        }}
        onPause={(event) => {
          const audio =
            event.currentTarget;

          if (
            audio.ended ||
            hasCompletedRef.current
          ) {
            return;
          }

          setPhase(
            audio.currentTime > 0
              ? "paused"
              : "idle",
          );

          if (
            audio.currentTime > 0 &&
            hasStartedRef.current
          ) {
            reportPaused(
              audio.currentTime,
            );
          }
        }}
        onEnded={(event) => {
          const audio =
            event.currentTarget;

          setCurrentTime(
            Number.isFinite(
              audio.duration,
            )
              ? audio.duration
              : duration,
          );
          setPhase("completed");
          reportCompleted();
        }}
        onError={() => {
          setHasAudioError(true);
          setPhase("idle");
        }}
      >
        <source
          src={session.audioUrl}
          type={audioMimeType}
        />
      </audio>

      <div>
        <p className="text-[11px] font-medium tracking-wide text-violet-200/70">
          PHIÊN NGHE ĐẦY ĐỦ
        </p>

        <h2
          id="full-session-player-title"
          className="mt-1.5 text-lg font-semibold leading-6 text-white/92"
        >
          {session.title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-white/55">
          Bạn có thể đặt điện thoại
          xuống sau khi bắt đầu. Không
          cần tiếp tục nhìn màn hình.
        </p>
      </div>

      <div className="mt-5 rounded-3xl border border-white/8 bg-black/10 p-4">
        <div className="flex items-center justify-between text-xs text-white/45">
          <span>
            {formatTime(
              currentTime,
            )}
          </span>

          <span>
            {formatTime(duration)}
          </span>
        </div>

        <div
          className="relative mt-3 h-2 overflow-hidden rounded-full bg-white/10"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400 transition-[width] duration-200"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <label
          htmlFor="full-session-progress"
          className="sr-only"
        >
          Tiến trình phiên nghe
        </label>

        <input
          id="full-session-progress"
          type="range"
          min={0}
          max={
            canSeek ? duration : 1
          }
          step={1}
          value={
            canSeek
              ? Math.min(
                  currentTime,
                  duration,
                )
              : 0
          }
          disabled={!canSeek}
          onChange={(event) => {
            seekTo(
              Number(
                event.target.value,
              ),
            );
          }}
          aria-valuetext={`${formatTime(
            currentTime,
          )} trên ${formatTime(
            duration,
          )}`}
          className="mt-2 h-6 w-full cursor-pointer accent-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
        />
      </div>

      {hasAudioError && (
        <p
          role="alert"
          className="mt-4 rounded-2xl border border-rose-300/15 bg-rose-300/[0.055] px-4 py-3 text-sm leading-5 text-rose-100/75"
        >
          Hiện chưa thể tải phiên
          nghe. Hãy kiểm tra kết nối
          mạng và thử lại.
        </p>
      )}

      <button
        type="button"
        onClick={togglePlayback}
        disabled={hasAudioError}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-4 text-center text-sm font-semibold text-white shadow-[0_0_32px_rgba(139,92,246,0.3)] transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          aria-hidden="true"
          className="text-base"
        >
          {isPlaying ? "Ⅱ" : "▶"}
        </span>

        <span>
          {isPlaying
            ? "Tạm dừng"
            : phase === "paused"
              ? "Tiếp tục nghe"
              : phase ===
                  "completed"
                ? "Nghe lại từ đầu"
                : "Bắt đầu phiên nghe"}
        </span>
      </button>

      <p className="mt-4 text-center text-[11px] leading-5 text-white/38">
        Chỉ nghe khi bạn đang nằm
        hoặc ngồi ở nơi an toàn.
        Không nghe khi lái xe hoặc
        làm việc cần tập trung.
      </p>
    </section>
  );
}