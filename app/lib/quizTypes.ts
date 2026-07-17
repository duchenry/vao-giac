export type QuizQuestionType = "single" | "multi";

export type QuizAccent = "violet" | "sky";

export type QuizOptionLayout = "stack" | "compact-grid" | "segmented";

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

export type SleepProfileId =
  | "mind_active"
  | "body_tension"
  | "fragmented_sleep"
  | "early_return"
  | "circadian"
  | "insufficient"
  | "nonrestorative";

export type SecondaryTag =
  | "rumination"
  | "worry_stress"
  | "sleep_anxiety"
  | "physical_tension"
  | "phone_delay"
  | "environment"
  | "physical_discomfort"
  | "dream_related"
  | "work_study"
  | "caregiving"
  | "shift_work"
  | "social_jetlag";

export type SafetyFlag =
  | "breathing_screen"
  | "movement_screen"
  | "hypersomnolence_screen"
  | "safety_driving"
  | "parasomnia_screen"
  | "cataplexy_screen"
  | "persistent_impact"
  | "low_sleep_high_energy";

export type SleepSeverityLabel =
  | "occasional"
  | "frequent"
  | "persistent_high_impact";

/**
 * Mỗi lựa chọn có thể đóng góp nhiều loại tín hiệu độc lập.
 * `profileEvidence` là mức độ bằng chứng, không phải điểm chẩn đoán.
 */
export type QuizEffects = {
  profileEvidence?: Partial<Record<SleepProfileId, number>>;
  secondaryTags?: SecondaryTag[];
  safetyFlags?: SafetyFlag[];
  severity?: SleepSeverityLabel;
  reinforceLeadingProfile?: number;
};

export type QuizOption = {
  value: string;
  label: string;
  icon?: QuizIconName;
  description?: string;
  effects?: QuizEffects;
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

export type QuizAnswers = Record<string, QuizAnswer>;

export type QuizRulePredicate =
  | {
      answerId: string;
      operator: "equals" | "notEquals" | "includes" | "excludes";
      value: string;
    }
  | {
      answerId: string;
      operator: "oneOf" | "notOneOf";
      values: string[];
    }
  | {
      answerId: string;
      operator: "answered" | "unanswered";
    };

/**
 * `all` phải cùng đúng; nếu có `any`, ít nhất một điều kiện trong `any` phải đúng.
 */
export type QuizRuleCondition = {
  all?: QuizRulePredicate[];
  any?: QuizRulePredicate[];
};

export type QuizDerivedRule = {
  id: string;
  when: QuizRuleCondition;
  effects: QuizEffects;
};

export type QuizClassification = {
  primaryProfile: SleepProfileId;
  secondaryProfile?: SleepProfileId;
  secondaryTags: SecondaryTag[];
  safetyFlags: SafetyFlag[];
  severityLabel: SleepSeverityLabel;
};

export type SleepCheckData = {
  /**
   * Tạm để optional trong lúc chuyển đổi từng file,
   * không làm hỏng dữ liệu cũ.
   */
  schemaVersion?: number;
  answers: QuizAnswers;
  updatedAt: string;
};