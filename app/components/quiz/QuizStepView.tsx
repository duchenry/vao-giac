import { QuizAnswers, QuizStep } from "@/app/lib/quizTypes";
import { QuizOption } from "./QuizOption";

type QuizStepViewProps = {
  step: QuizStep;
  answers: QuizAnswers;
  onChange: (nextAnswers: QuizAnswers) => void;
};

function getArrayValue(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.length > 0) return [value];
  return [];
}

function getStringValue(value: string | string[] | undefined): string {
  if (typeof value === "string") return value;
  return "";
}

export function QuizStepView({
  step,
  answers,
  onChange,
}: QuizStepViewProps) {
  const currentValue = answers[step.id];

  const selectedValues =
    step.type === "multi"
      ? getArrayValue(currentValue)
      : getStringValue(currentValue);

  const otherOptionLabel = step.otherOptionLabel ?? "Khác";
  const otherAnswerKey = step.otherAnswerKey;
  const otherText = otherAnswerKey
    ? getStringValue(answers[otherAnswerKey])
    : "";

  const hasSelectedOther =
    step.allowOther &&
    (step.type === "multi"
      ? Array.isArray(selectedValues) &&
        selectedValues.includes(otherOptionLabel)
      : selectedValues === otherOptionLabel);

  const questionTitleId = `question-${step.id}`;
  const otherHintId = `${step.id}-other-hint`;

  function handleOptionClick(option: string) {
    if (step.type === "single") {
      const nextAnswers: QuizAnswers = {
        ...answers,
        [step.id]: option,
      };

      if (
        step.allowOther &&
        option !== otherOptionLabel &&
        otherAnswerKey
      ) {
        nextAnswers[otherAnswerKey] = "";
      }

      onChange(nextAnswers);

      return;
    }

    const currentSelected = getArrayValue(answers[step.id]);
    const alreadySelected = currentSelected.includes(option);

    const nextSelected = alreadySelected
      ? currentSelected.filter((item) => item !== option)
      : [...currentSelected, option];

    const nextAnswers: QuizAnswers = {
      ...answers,
      [step.id]: nextSelected,
    };

    if (
      step.allowOther &&
      option === otherOptionLabel &&
      alreadySelected &&
      otherAnswerKey
    ) {
      nextAnswers[otherAnswerKey] = "";
    }

    onChange(nextAnswers);
  }

  function handleOtherTextChange(value: string) {
    if (!otherAnswerKey) return;

    onChange({
      ...answers,
      [otherAnswerKey]: value,
    });
  }

  return (
    <section aria-labelledby={questionTitleId}>
      <p className="text-xs font-medium tracking-wide text-violet-200/75">
        {step.stepLabel}
      </p>

      <h1
        id={questionTitleId}
        className="mt-2 text-[1.75rem] font-semibold leading-[1.25] tracking-tight sm:text-3xl"
      >
        {step.title}
      </h1>

      <p className="mt-3 text-sm leading-6 text-white/58">
        {step.description}
      </p>

      <div className="mt-6 space-y-2.5">
        {step.options.map((option) => {
          const isSelected =
            step.type === "single"
              ? selectedValues === option
              : Array.isArray(selectedValues) &&
                selectedValues.includes(option);

          return (
            <QuizOption
              key={option}
              label={option}
              selected={isSelected}
              accent={step.accent}
              onClick={() => handleOptionClick(option)}
            />
          );
        })}

        {hasSelectedOther && (
          <div className="rounded-2xl border border-violet-300/25 bg-violet-500/10 p-4">
            <label
              htmlFor={`${step.id}-other`}
              className="block text-sm font-medium text-white/86"
            >
              {step.otherLabel ?? "Mô tả ngắn vấn đề của bạn"}
            </label>

            {step.otherHint && (
              <p
                id={otherHintId}
                className="mt-1.5 text-xs leading-5 text-white/48"
              >
                {step.otherHint}
              </p>
            )}

            <textarea
              id={`${step.id}-other`}
              value={otherText}
              onChange={(event) => handleOtherTextChange(event.target.value)}
              maxLength={step.otherMaxLength ?? 120}
              rows={3}
              aria-describedby={step.otherHint ? otherHintId : undefined}
              placeholder={
                step.otherPlaceholder ?? "Viết trong một câu ngắn..."
              }
              className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm leading-5 text-white outline-none placeholder:text-white/28 focus:border-violet-300/60"
            />

            <div className="mt-2 text-right text-xs text-white/35">
              {otherText.length}/{step.otherMaxLength ?? 120}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}