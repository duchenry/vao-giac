import { getVisibleQuizQuestions } from "@/app/lib/quizSteps";
import type {
  QuizAnswers,
  QuizOptionLayout,
  QuizQuestion,
  QuizStep,
} from "@/app/lib/quizTypes";
import { QuizOption } from "./QuizOption";

type QuizStepViewProps = {
  step: QuizStep;
  answers: QuizAnswers;
  onChange: (nextAnswers: QuizAnswers) => void;
};

function getArrayValue(
  value: string | string[] | undefined,
): string[] {
  if (Array.isArray(value)) return value;

  if (typeof value === "string" && value.length > 0) {
    return [value];
  }

  return [];
}

function getStringValue(
  value: string | string[] | undefined,
): string {
  return typeof value === "string" ? value : "";
}

function getOptionsLayoutClass(
  layout: QuizOptionLayout,
): string {
  if (layout === "compact-grid") {
    return "grid grid-cols-2 gap-2.5";
  }

  if (layout === "segmented") {
    return "grid grid-cols-3 gap-2";
  }

  return "space-y-2.5";
}

export function QuizStepView({
  step,
  answers,
  onChange,
}: QuizStepViewProps) {
  const visibleQuestions = getVisibleQuizQuestions(
    step,
    answers,
  );

  function clearOtherText(
    nextAnswers: QuizAnswers,
    question: QuizQuestion,
  ) {
    if (question.otherAnswerKey) {
      nextAnswers[question.otherAnswerKey] = "";
    }
  }

  function handleSingleOption(
    question: QuizQuestion,
    optionValue: string,
  ) {
    const nextAnswers: QuizAnswers = {
      ...answers,
      [question.id]: optionValue,
    };

    const otherValue =
      question.otherOptionValue ?? "other";

    if (
      question.allowOther &&
      optionValue !== otherValue
    ) {
      clearOtherText(nextAnswers, question);
    }

    onChange(nextAnswers);
  }

  function handleMultiOption(
    question: QuizQuestion,
    optionValue: string,
  ) {
    const currentSelected = getArrayValue(
      answers[question.id],
    );

    const alreadySelected =
      currentSelected.includes(optionValue);

    const exclusiveValue =
      question.exclusiveOptionValue;

    const otherValue =
      question.otherOptionValue ?? "other";

    let nextSelected: string[];

    if (
      exclusiveValue &&
      optionValue === exclusiveValue
    ) {
      nextSelected = alreadySelected
        ? []
        : [exclusiveValue];
    } else {
      const selectableValues = exclusiveValue
        ? currentSelected.filter(
            (value) => value !== exclusiveValue,
          )
        : currentSelected;

      if (alreadySelected) {
        nextSelected = selectableValues.filter(
          (value) => value !== optionValue,
        );
      } else {
        const maxSelections =
          question.maxSelections;

        if (
          typeof maxSelections === "number" &&
          selectableValues.length >= maxSelections
        ) {
          return;
        }

        nextSelected = [
          ...selectableValues,
          optionValue,
        ];
      }
    }

    const nextAnswers: QuizAnswers = {
      ...answers,
      [question.id]: nextSelected,
    };

    if (
      question.allowOther &&
      !nextSelected.includes(otherValue)
    ) {
      clearOtherText(nextAnswers, question);
    }

    onChange(nextAnswers);
  }

  function handleOptionClick(
    question: QuizQuestion,
    optionValue: string,
  ) {
    if (question.type === "single") {
      handleSingleOption(
        question,
        optionValue,
      );

      return;
    }

    handleMultiOption(
      question,
      optionValue,
    );
  }

  function handleOtherTextChange(
    question: QuizQuestion,
    value: string,
  ) {
    if (!question.otherAnswerKey) return;

    onChange({
      ...answers,
      [question.otherAnswerKey]: value,
    });
  }

  return (
    <section className="space-y-8">
      {step.title && (
        <div>
          <h1 className="text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-white">
            {step.title}
          </h1>

          {step.description && (
            <p className="mt-3 text-sm leading-6 text-white/55">
              {step.description}
            </p>
          )}
        </div>
      )}

      {visibleQuestions.map(
        (question, questionIndex) => {
          const currentValue =
            answers[question.id];

          const selectedValues =
            question.type === "multi"
              ? getArrayValue(currentValue)
              : getStringValue(currentValue);

          const otherValue =
            question.otherOptionValue ?? "other";

          const hasSelectedOther =
            question.allowOther &&
            (question.type === "multi"
              ? Array.isArray(selectedValues) &&
                selectedValues.includes(otherValue)
              : selectedValues === otherValue);

          const otherText =
            question.otherAnswerKey
              ? getStringValue(
                  answers[
                    question.otherAnswerKey
                  ],
                )
              : "";

          const selectedCount =
            question.type === "multi" &&
            Array.isArray(selectedValues)
              ? selectedValues.length
              : 0;

          const hasReachedLimit =
            question.type === "multi" &&
            typeof question.maxSelections ===
              "number" &&
            selectedCount >=
              question.maxSelections;

          const questionTitleId =
            `question-${question.id}`;

          const questionDescriptionId =
            question.description
              ? `${question.id}-description`
              : undefined;

          const otherHintId =
            question.otherHint
              ? `${question.id}-other-hint`
              : undefined;

          const layout =
            question.layout ?? "stack";

          const accent =
            question.accent ??
            step.accent ??
            "violet";

          return (
            <div
              key={question.id}
              className={[
                "scroll-mt-24",
                questionIndex > 0
                  ? "border-t border-white/10 pt-8"
                  : "",
              ].join(" ")}
            >
              {questionIndex === 0 &&
              !step.title ? (
                <h1
                  id={questionTitleId}
                  className="text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-white"
                >
                  {question.title}
                </h1>
              ) : (
                <h2
                  id={questionTitleId}
                  className="text-lg font-semibold leading-6 tracking-[-0.015em] text-white/92"
                >
                  {question.title}
                </h2>
              )}

              {question.description && (
                <p
                  id={questionDescriptionId}
                  className="mt-2.5 text-sm leading-6 text-white/52"
                >
                  {question.description}
                </p>
              )}

              <div
                role={
                  question.type === "single"
                    ? "radiogroup"
                    : "group"
                }
                aria-labelledby={questionTitleId}
                aria-describedby={
                  questionDescriptionId
                }
                className={[
                  "mt-5",
                  getOptionsLayoutClass(layout),
                ].join(" ")}
              >
                {question.options.map(
                  (option, optionIndex) => {
                    const isSelected =
                      question.type === "single"
                        ? selectedValues ===
                          option.value
                        : Array.isArray(
                              selectedValues,
                            ) &&
                          selectedValues.includes(
                            option.value,
                          );

                    const isExclusiveOption =
                      option.value ===
                      question.exclusiveOptionValue;

                    const isDisabled =
                      hasReachedLimit &&
                      !isSelected &&
                      !isExclusiveOption;

                    const shouldSpanFullWidth =
                      layout === "compact-grid" &&
                      question.options.length %
                        2 ===
                        1 &&
                      optionIndex ===
                        question.options.length -
                          1;

                    return (
                      <div
                        key={option.value}
                        className={
                          shouldSpanFullWidth
                            ? "col-span-2"
                            : ""
                        }
                      >
                        <QuizOption
                          option={option}
                          selected={isSelected}
                          type={question.type}
                          accent={accent}
                          layout={layout}
                          disabled={isDisabled}
                          onClick={() =>
                            handleOptionClick(
                              question,
                              option.value,
                            )
                          }
                        />
                      </div>
                    );
                  },
                )}
              </div>

              {hasReachedLimit && (
                <p
                  aria-live="polite"
                  className="mt-3 text-xs leading-5 text-violet-200/70"
                >
                  Bạn đã chọn đủ{" "}
                  {question.maxSelections} điều.
                  Bỏ một lựa chọn nếu muốn đổi.
                </p>
              )}

              {hasSelectedOther &&
                question.otherAnswerKey && (
                  <div className="mt-4 rounded-2xl border border-violet-300/20 bg-violet-500/[0.08] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                    <label
                      htmlFor={`${question.id}-other`}
                      className="block text-sm font-medium text-white/88"
                    >
                      {question.otherLabel ??
                        "Mô tả ngắn điều bạn đang gặp"}
                    </label>

                    {question.otherHint && (
                      <p
                        id={otherHintId}
                        className="mt-1.5 text-xs leading-5 text-white/45"
                      >
                        {question.otherHint}
                      </p>
                    )}

                    <textarea
                      id={`${question.id}-other`}
                      value={otherText}
                      onChange={(event) =>
                        handleOtherTextChange(
                          question,
                          event.target.value,
                        )
                      }
                      maxLength={
                        question.otherMaxLength ??
                        120
                      }
                      rows={3}
                      aria-describedby={
                        otherHintId
                      }
                      placeholder={
                        question.otherPlaceholder ??
                        "Viết trong một câu ngắn..."
                      }
                      className="mt-3 w-full resize-none rounded-xl border border-white/12 bg-black/20 px-4 py-3 text-base leading-6 text-white outline-none transition-colors placeholder:text-white/28 focus:border-violet-300/65 focus:ring-2 focus:ring-violet-400/15"
                    />

                    <p className="mt-2 text-right text-[11px] text-white/35">
                      {otherText.length}/
                      {question.otherMaxLength ??
                        120}
                    </p>
                  </div>
                )}
            </div>
          );
        },
      )}
    </section>
  );
}