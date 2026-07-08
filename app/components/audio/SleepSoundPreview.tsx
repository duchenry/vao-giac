"use client";

import { useEffect, useRef, useState } from "react";

type SleepSoundPreviewProps = {
  durationSeconds?: number;
  onComplete?: () => void;
};

type AudioNodes = {
  context: AudioContext;
  masterGain: GainNode;
  noiseSource: AudioBufferSourceNode;
  leftOsc: OscillatorNode;
  rightOsc: OscillatorNode;
  humOsc: OscillatorNode;
};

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

export function SleepSoundPreview({
  durationSeconds = 30,
  onComplete,
}: SleepSoundPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(durationSeconds);

  const nodesRef = useRef<AudioNodes | null>(null);
  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const hasCompletedRef = useRef(false);

  function stopSound({ completed = false }: { completed?: boolean } = {}) {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    const nodes = nodesRef.current;

    if (nodes) {
      const now = nodes.context.currentTime;

      try {
        nodes.masterGain.gain.cancelScheduledValues(now);
        nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
        nodes.masterGain.gain.linearRampToValueAtTime(0, now + 0.6);

        nodes.noiseSource.stop(now + 0.7);
        nodes.leftOsc.stop(now + 0.7);
        nodes.rightOsc.stop(now + 0.7);
        nodes.humOsc.stop(now + 0.7);
      } catch {
        // Avoid errors if nodes already stopped.
      }

      window.setTimeout(() => {
        nodes.context.close().catch(() => undefined);
      }, 900);

      nodesRef.current = null;
    }

    setIsPlaying(false);

    if (!completed) {
      setTimeLeft(durationSeconds);
      hasCompletedRef.current = false;
    }
  }

  async function startSound() {
    if (isPlaying) {
      stopSound();
      return;
    }

    hasCompletedRef.current = false;
    setTimeLeft(durationSeconds);

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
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
    masterGain.gain.linearRampToValueAtTime(0.72, context.currentTime + 2.2);
    masterGain.connect(context.destination);

    // Brown noise layer
    const noiseBuffer = createBrownNoiseBuffer(context);
    const noiseSource = context.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const noiseGain = context.createGain();
    noiseGain.gain.value = 0.17;

    noiseSource.connect(noiseGain);
    noiseGain.connect(masterGain);

    // Binaural theta layer: 200Hz left / 204Hz right = 4Hz difference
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

    // Very subtle 432Hz hum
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

    setIsPlaying(true);

    intervalRef.current = window.setInterval(() => {
      setTimeLeft((current) => {
        if (current <= 1) return 0;
        return current - 1;
      });
    }, 1000);

    timeoutRef.current = window.setTimeout(() => {
      if (hasCompletedRef.current) return;

      hasCompletedRef.current = true;
      stopSound({ completed: true });
      setTimeLeft(0);
      onComplete?.();
    }, durationSeconds * 1000);
  }

  useEffect(() => {
    return () => {
      stopSound();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progressPercent =
    ((durationSeconds - timeLeft) / durationSeconds) * 100;

  return (
    <div className="glass-card rounded-[2rem] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-white/85">
            Nghe thử phiên âm thanh
          </p>

          <p className="mt-2 text-sm leading-6 text-white/52">
            Bản preview 30 giây. Hết thời gian, bạn có thể để lại email hoặc số
            điện thoại để nhận bản full.
          </p>
        </div>

        <div className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-xs text-white/60">
          {timeLeft}s
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400 transition-all"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mt-5 grid grid-cols-12 items-end gap-1">
        {Array.from({ length: 28 }).map((_, index) => (
          <div
            key={index}
            className="rounded-full bg-white/20"
            style={{
              height: `${10 + ((index * 7) % 28)}px`,
              opacity: isPlaying ? 0.75 : 0.28,
            }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={startSound}
        className="mt-5 w-full rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-4 text-sm font-medium text-white shadow-[0_0_36px_rgba(139,92,246,0.35)] active:scale-[0.99]"
      >
        {isPlaying ? "Dừng nghe thử" : "Nghe thử 30 giây"}
      </button>

      <p className="mt-3 text-center text-[11px] leading-5 text-white/38">
        Nên nghe bằng tai nghe để cảm nhận lớp binaural nhẹ.
      </p>
    </div>
  );
}