export type QuizStepType = "single" | "multi";

export type QuizAccent = "violet" | "sky";

export type QuizStep = {
  id: string;
  stepLabel: string;
  progress: number;

  title: string;
  description: string;

  type: QuizStepType;
  options: string[];

  accent?: QuizAccent;

  allowOther?: boolean;
  otherOptionLabel?: string;
  otherAnswerKey?: string;
  otherLabel?: string;
  otherHint?: string;
  otherPlaceholder?: string;
  otherMaxLength?: number;
};

export type QuizAnswers = Record<string, string | string[]>;

export type SleepCheckData = {
  answers: QuizAnswers;
  updatedAt: string;
};