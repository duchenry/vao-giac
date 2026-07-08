import { QuizAccent } from "@/app/lib/quizTypes";

type QuizOptionProps = {
  label: string;
  selected: boolean;
  accent?: QuizAccent;
  onClick: () => void;
};

export function QuizOption({
  label,
  selected,
  accent = "violet",
  onClick,
}: QuizOptionProps) {
  const selectedClass =
    accent === "sky"
      ? "border-sky-300/60 bg-sky-500/25 text-white shadow-[0_0_30px_rgba(56,189,248,0.22)]"
      : "border-violet-300/60 bg-violet-500/35 text-white shadow-[0_0_30px_rgba(139,92,246,0.25)]";

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex min-h-14 w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition active:scale-[0.99]",
        selected
          ? selectedClass
          : "border-white/10 bg-white/[0.06] text-white/78",
      ].join(" ")}
    >
      <span>{label}</span>

      <span
        className={[
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs",
          selected
            ? "border-white/50 bg-white/20 text-white"
            : "border-white/15 text-white/30",
        ].join(" ")}
      >
        {selected ? "✓" : ""}
      </span>
    </button>
  );
}