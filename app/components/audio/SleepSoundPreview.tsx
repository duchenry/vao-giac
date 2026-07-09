"use client";

import { useEffect, useRef, useState } from "react";

type RequestFullSource = "stopped" | "completed" | "manual";

type SleepSoundPreviewProps = {
  durationSeconds?: number;
  onRequestFull?: (source: RequestFullSource) => void;
  onStarted?: () => void;
  onStopped?: (payload: { elapsedSeconds: number }) => void;
  onCompleted?: () => void;
};

type PreviewPhase = "idle" | "playing" | "completed";

type AudioNodes = {
  context: AudioContext;
  masterGain: GainNode;
  noiseSource: AudioBufferSourceNode;
  leftOsc: OscillatorNode;
  rightOsc: OscillatorNode;
  humOsc: OscillatorNode;
};

type AudioContextConstructor = typeof AudioContext;

function createBrownNoiseBuffer(context: AudioContext) {
  const seconds = 2;
  const length = context.sampleRate * seconds;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);

  let lastOut = 0;

  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.02 * white) / 1.02;
    data[i] = lastOut * 3.5;
  }

  return buffer;
}

const waveBars = Array.from({ length: 32 }).map((_, index) => {
  return {
    height: 12 + ((index * 9) % 34),
    delay: index * 42,
    duration: 900 + ((index * 37) % 420),
  };
});

export function SleepSoundPreview({
  durationSeconds = 30,
  onRequestFull,
  onStarted,
  onStopped,
  onCompleted,
}: SleepSoundPreviewProps) {
  const [phase, setPhase] = useState<PreviewPhase>("idle");
  const [elapsedMs, setElapsedMs] = useState(0);

  const nodesRef = useRef<AudioNodes | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const startedAtRef = useRef(0);
  const hasCompletedRef = useRef(false);

  const durationMs = durationSeconds * 1000;
  const timeLeft = Math.max(0, Math.ceil((durationMs - elapsedMs) / 1000));

  const isPlaying = phase === "playing";
  const isCompleted = phase === "completed";

  function getCurrentElapsedMs() {
    if (phase !== "playing") return elapsedMs;

    return Math.min(performance.now() - startedAtRef.current, durationMs);
  }

  function stopProgressAnimation() {
    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }

  function fadeAndCloseAudio() {
    const nodes = nodesRef.current;

    if (!nodes) return;

    const now = nodes.context.currentTime;

    try {
      nodes.masterGain.gain.cancelScheduledValues(now);
      nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
      nodes.masterGain.gain.linearRampToValueAtTime(0, now + 0.45);

      nodes.noiseSource.stop(now + 0.55);
      nodes.leftOsc.stop(now + 0.55);
      nodes.rightOsc.stop(now + 0.55);
      nodes.humOsc.stop(now + 0.55);
    } catch {
      // Nodes may already be stopped.
    }

    window.setTimeout(() => {
      nodes.context.close().catch(() => undefined);
    }, 750);

    nodesRef.current = null;
  }

  function requestFullVersion(source: RequestFullSource) {
    const currentElapsedMs = getCurrentElapsedMs();

    stopProgressAnimation();
    fadeAndCloseAudio();

    hasCompletedRef.current = true;
    setElapsedMs(currentElapsedMs);
    setPhase("completed");

    onRequestFull?.(source);
  }

  function completePreview() {
    if (hasCompletedRef.current) return;

    hasCompletedRef.current = true;

    stopProgressAnimation();
    fadeAndCloseAudio();

    setElapsedMs(durationMs);
    setPhase("completed");

    onCompleted?.();

    window.setTimeout(() => {
      onRequestFull?.("completed");
    }, 250);
  }

  function startProgressAnimation() {
    startedAtRef.current = performance.now();

    function tick(now: number) {
      const elapsed = Math.min(now - startedAtRef.current, durationMs);

      setElapsedMs(elapsed);

      if (elapsed >= durationMs) {
        completePreview();
        return;
      }

      if (nodesRef.current) {
        animationFrameRef.current = window.requestAnimationFrame(tick);
      }
    }

    animationFrameRef.current = window.requestAnimationFrame(tick);
  }

  async function startAudio() {
    hasCompletedRef.current = false;
    setElapsedMs(0);

    const AudioContextClass =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: AudioContextConstructor })
        .webkitAudioContext;

    if (!AudioContextClass) {
      alert("Trình duyệt của bạn chưa hỗ trợ Web Audio API.");
      return;
    }

    const context = new AudioContextClass();

    if (context.state === "suspended") {
      await context.resume();
    }

    const masterGain = context.createGain();
    masterGain.gain.setValueAtTime(0, context.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.72, context.currentTime + 2);
    masterGain.connect(context.destination);

    const noiseBuffer = createBrownNoiseBuffer(context);
    const noiseSource = context.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const noiseGain = context.createGain();
    noiseGain.gain.value = 0.17;

    noiseSource.connect(noiseGain);
    noiseGain.connect(masterGain);

    const leftOsc = context.createOscillator();
    const rightOsc = context.createOscillator();

    leftOsc.type = "sine";
    rightOsc.type = "sine";
    leftOsc.frequency.value = 200;
    rightOsc.frequency.value = 204;

    const leftGain = context.createGain();
    const rightGain = context.createGain();

    leftGain.gain.value = 0.025;
    rightGain.gain.value = 0.025;

    const leftPan = context.createStereoPanner();
    const rightPan = context.createStereoPanner();

    leftPan.pan.value = -1;
    rightPan.pan.value = 1;

    leftOsc.connect(leftGain);
    leftGain.connect(leftPan);
    leftPan.connect(masterGain);

    rightOsc.connect(rightGain);
    rightGain.connect(rightPan);
    rightPan.connect(masterGain);

    const humOsc = context.createOscillator();
    humOsc.type = "sine";
    humOsc.frequency.value = 432;

    const humGain = context.createGain();
    humGain.gain.value = 0.012;

    humOsc.connect(humGain);
    humGain.connect(masterGain);

    noiseSource.start();
    leftOsc.start();
    rightOsc.start();
    humOsc.start();

    nodesRef.current = {
      context,
      masterGain,
      noiseSource,
      leftOsc,
      rightOsc,
      humOsc,
    };

    setPhase("playing");
    onStarted?.();

    startProgressAnimation();
  }

  async function handlePrimaryClick() {
    if (phase === "idle") {
      await startAudio();
      return;
    }

    if (phase === "playing") {
      const currentElapsedMs = getCurrentElapsedMs();
      const elapsedSeconds = Math.max(1, Math.round(currentElapsedMs / 1000));

      onStopped?.({
        elapsedSeconds,
      });

      requestFullVersion("stopped");
      return;
    }

    if (phase === "completed") {
      onRequestFull?.("manual");
    }
  }

  function resetPreview() {
    stopProgressAnimation();
    fadeAndCloseAudio();

    hasCompletedRef.current = false;

    setElapsedMs(0);
    setPhase("idle");
  }

  useEffect(() => {
    return () => {
      stopProgressAnimation();
      fadeAndCloseAudio();
    };
  }, []);

  return (
    <div className="glass-card rounded-[2rem] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-white/85">
            Nghe thử phiên âm thanh
          </p>

          <p className="mt-2 text-sm leading-6 text-white/52">
            Nghe thử 30 giây. Khi bạn tạm dừng hoặc nghe hết preview, Vào Giấc
            sẽ mở bản full cho tối nay.
          </p>
        </div>

        <div className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-xs text-white/60">
          {isCompleted ? "Full" : `${timeLeft}s`}
        </div>
      </div>

      <div className="mt-6 flex h-16 items-end justify-center gap-1 overflow-hidden rounded-3xl border border-white/8 bg-black/10 px-4 py-3">
        {waveBars.map((bar, index) => (
          <div
            key={index}
            className={[
              "w-1.5 rounded-full bg-gradient-to-t from-violet-400/60 to-sky-300/80 transition-opacity",
              isPlaying ? "animate-[soundBar_1.2s_ease-in-out_infinite]" : "",
            ].join(" ")}
            style={{
              height: `${bar.height}px`,
              opacity: isPlaying ? 0.85 : 0.25,
              animationDelay: `${bar.delay}ms`,
              animationDuration: `${bar.duration}ms`,
            }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={handlePrimaryClick}
        className="mt-5 w-full rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-4 text-sm font-medium text-white shadow-[0_0_36px_rgba(139,92,246,0.35)] active:scale-[0.99]"
      >
        {phase === "idle" && "Nghe thử 30 giây"}
        {phase === "playing" && "Tạm dừng"}
        {phase === "completed" && "Nhận bản full"}
      </button>

      {isCompleted && (
        <button
          type="button"
          onClick={resetPreview}
          className="mt-3 w-full text-center text-sm text-white/45"
        >
          Nghe lại preview
        </button>
      )}

      <p className="mt-3 text-center text-[11px] leading-5 text-white/38">
        Nên nghe bằng tai nghe để cảm nhận lớp binaural nhẹ.
      </p>
    </div>
  );
}