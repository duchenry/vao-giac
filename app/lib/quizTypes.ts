export type QuizQuestionType = "single" | "multi";

export type QuizAccent = "violet" | "sky";

export type QuizOptionLayout =
  | "stack"
  | "compact-grid"
  | "segmented";

export type QuizIconName =
  | "moon-clock"
  | "sleep-waves"
  | "return-arrow"
  | "sunrise"
  | "battery"
  | "hourglass"
  | "late-moon"
  | "brain"
  | "thought"
  | "body"
  | "leg"
  | "phone"
  | "bed"
  | "calendar"
  | "leaf"
  | "focus"
  | "briefcase"
  | "warning"
  | "breathing"
  | "shield"
  | "clock"
  | "shuffle"
  | "question";

/**
 * Ba kết quả nội bộ tương ứng trực tiếp với ba phiên nghe.
 * Giữ các ID cũ để dữ liệu lead và event hiện tại không bị gãy.
 */
export type SleepProfileId =
  | "mind_active"
  | "body_tension"
  | "early_return";

/**
 * Nhãn phụ chỉ dùng để chọn nội dung hỗ trợ/combo.
 * Chúng không cạnh tranh với kết quả audio chính.
 */
export type SecondaryTag =
  | "environment_light"
  | "environment_noise"
  | "environment_temperature"
  | "physical_discomfort"
  | "phone_delay"
  | "no_clear_support_need";

export type SafetyFlag =
  | "breathing_screen"
  | "movement_screen"
  | "hypersomnolence_screen"
  | "safety_driving"
  | "parasomnia_screen"
  | "low_sleep_high_energy";

export type SleepSeverityLabel =
  | "low_impact"
  | "noticeable_impact"
  | "safety_attention";

export type QuizOption = {
  value: string;
  label: string;
  icon?: QuizIconName;
  description?: string;
};

export type QuizCondition = {
  answerId: string;
  values: string[];
  operator?: "includes" | "excludes";
};

export type QuizQuestion = {
  id: string;
  title: string;
  description?: string;
  type: QuizQuestionType;
  options: QuizOption[];

  required?: boolean;
  maxSelections?: number;
  exclusiveOptionValue?: string;
  layout?: QuizOptionLayout;
  accent?: QuizAccent;
  visibleWhen?: QuizCondition;

  allowOther?: boolean;
  otherOptionValue?: string;
  otherAnswerKey?: string;
  otherLabel?: string;
  otherHint?: string;
  otherPlaceholder?: string;
  otherMaxLength?: number;
};

export type QuizStep = {
  id: string;
  title?: string;
  description?: string;
  accent?: QuizAccent;
  questions: QuizQuestion[];
};

export type QuizAnswer = string | string[];

export type QuizAnswers = Record<
  string,
  QuizAnswer
>;

export type QuizClassification = {
  primaryProfile: SleepProfileId;
  secondaryTags: SecondaryTag[];
  safetyFlags: SafetyFlag[];
  severityLabel: SleepSeverityLabel;
};

export type SleepCheckData = {
  schemaVersion?: number;
  answers: QuizAnswers;
  updatedAt: string;
};
