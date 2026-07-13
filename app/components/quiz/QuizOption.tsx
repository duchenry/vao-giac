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
      ? "border-sky-300/55 bg-sky-500/20 text-white shadow-[0_0_24px_rgba(56,189,248,0.16)]"
      : "border-violet-300/55 bg-violet-500/25 text-white shadow-[0_0_24px_rgba(139,92,246,0.18)]";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={[
        "flex min-h-13 w-full items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left text-sm leading-5 transition-[border-color,background-color,color,box-shadow,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/60 active:scale-[0.99]",
        selected
          ? selectedClass
          : "border-white/8 bg-white/[0.045] text-white/72",
      ].join(" ")}
    >
      <span>{label}</span>

      <span
        aria-hidden="true"
        className={[
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] transition-colors",
          selected
            ? "border-white/55 bg-white/18 text-white"
            : "border-white/15 bg-black/10 text-transparent",
        ].join(" ")}
      >
        {selected ? "✓" : ""}
      </span>
    </button>
  );
}