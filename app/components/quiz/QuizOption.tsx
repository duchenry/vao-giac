import type {
  QuizAccent,
  QuizOption as QuizOptionData,
  QuizOptionLayout,
  QuizQuestionType,
} from "@/app/lib/quizTypes";
import { QuizIcon } from "./QuizIcon";

type QuizOptionProps = {
  option: QuizOptionData;
  selected: boolean;
  type: QuizQuestionType;
  accent?: QuizAccent;
  layout?: QuizOptionLayout;
  disabled?: boolean;
  onClick: () => void;
};

export function QuizOption({
  option,
  selected,
  type,
  accent = "violet",
  layout = "stack",
  disabled = false,
  onClick,
}: QuizOptionProps) {
  const isSegmented = layout === "segmented";

  const selectedClass =
    accent === "sky"
      ? "border-sky-300/60 bg-gradient-to-r from-sky-500/45 via-blue-500/40 to-violet-500/40 text-white shadow-[0_12px_32px_rgba(56,189,248,0.16),inset_0_1px_0_rgba(255,255,255,0.18)]"
      : "border-violet-300/65 bg-gradient-to-r from-violet-600/65 via-violet-500/55 to-blue-500/45 text-white shadow-[0_12px_34px_rgba(109,40,217,0.22),inset_0_1px_0_rgba(255,255,255,0.2)]";

  const idleClass =
    "border-white/12 bg-[#0d1428]/78 text-white/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] hover:border-white/20 hover:bg-white/[0.07]";

  return (
    <button
      type="button"
      role={type === "single" ? "radio" : "checkbox"}
      aria-checked={selected}
      disabled={disabled}
      onClick={onClick}
      className={[
        "group relative w-full overflow-hidden border text-left transition-[border-color,background-color,color,box-shadow,opacity,transform] duration-200 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b1b] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100",
        isSegmented
          ? "flex min-h-12 items-center justify-center rounded-xl px-2.5 py-2 text-center text-xs font-medium leading-4"
          : "flex min-h-[3.75rem] items-center gap-3 rounded-2xl px-3.5 py-3 text-[15px] leading-5",
        selected ? selectedClass : idleClass,
      ].join(" ")}
    >
      {selected && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />
      )}

      {!isSegmented && option.icon && (
        <span
          aria-hidden="true"
          className={[
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200",
            selected
              ? "border-white/20 bg-white/14 text-white"
              : "border-violet-300/15 bg-violet-400/[0.07] text-violet-300",
          ].join(" ")}
        >
          <QuizIcon
            name={option.icon}
            className="h-[19px] w-[19px]"
          />
        </span>
      )}

      <span
        className={[
          "min-w-0",
          isSegmented ? "block" : "flex-1",
        ].join(" ")}
      >
        <span className="block font-medium">
          {option.label}
        </span>

        {!isSegmented && option.description && (
          <span
            className={[
              "mt-0.5 block text-xs leading-4",
              selected ? "text-white/68" : "text-white/42",
            ].join(" ")}
          >
            {option.description}
          </span>
        )}
      </span>

      {!isSegmented && (
        <span
          aria-hidden="true"
          className={[
            "flex h-[22px] w-[22px] shrink-0 items-center justify-center border transition-[border-color,background-color,box-shadow] duration-200",
            type === "single" ? "rounded-full" : "rounded-md",
            selected
              ? "border-white/70 bg-white/92 text-violet-700 shadow-[0_0_18px_rgba(255,255,255,0.25)]"
              : "border-white/28 bg-black/10 text-transparent",
          ].join(" ")}
        >
          {selected && type === "single" && (
            <span className="h-2 w-2 rounded-full bg-violet-600" />
          )}

          {selected && type === "multi" && (
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-3.5 w-3.5"
            >
              <path
                d="m4.5 10.2 3.3 3.3 7.7-7.4"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      )}
    </button>
  );
}