import type { GuidedSessionId } from "./guidedSessions";
import { pruneHiddenQuizAnswers } from "./quizSteps";
import {
  getSleepProfile,
  safetyFlagPriority,
} from "./sleepProfiles";
import type {
  QuizAnswers,
  SafetyFlag,
  SecondaryTag,
  SleepProfileId,
  SleepSeverityLabel,
} from "./quizTypes";

export type SleepResultConfidence =
  | "confirmed"
  | "goal_based";

export type SleepResult = {
  id: SleepProfileId;
  profileId: SleepProfileId;
  secondaryTags: SecondaryTag[];
  safetyFlags: SafetyFlag[];
  severityLabel: SleepSeverityLabel;
  confidence: SleepResultConfidence;

  title: string;
  subtitle: string;
  description: string;
  reason: string;
  guidance: string;

  sessionId: GuidedSessionId;
  comboId: string;
};

const profileIds: SleepProfileId[] = [
  "mind_active",
  "body_tension",
  "early_return",
];

function isSleepProfileId(
  value: unknown,
): value is SleepProfileId {
  return (
    typeof value === "string" &&
    profileIds.includes(value as SleepProfileId)
  );
}

function getAnswerValues(
  value: string | string[] | undefined,
): string[] {
  if (Array.isArray(value)) {
    return value.filter(
      (item) =>
        typeof item === "string" &&
        item.trim().length > 0,
    );
  }

  if (
    typeof value === "string" &&
    value.trim().length > 0
  ) {
    return [value];
  }

  return [];
}

function resolveProfileId(
  answers: QuizAnswers,
): SleepProfileId {
  const selectedGoal = answers.audio_goal;

  if (isSleepProfileId(selectedGoal)) {
    return selectedGoal;
  }

  /**
   * ResultPage chỉ gọi engine sau khi đã kiểm tra quiz hoàn tất.
   * Fallback này bảo vệ các lời gọi cũ hoặc dữ liệu bị sửa thủ công.
   */
  return "mind_active";
}

function resolveSecondaryTags(
  supportNeed: string | string[] | undefined,
): SecondaryTag[] {
  switch (supportNeed) {
    case "light":
      return ["environment_light"];
    case "noise":
      return ["environment_noise"];
    case "temperature":
      return ["environment_temperature"];
    case "discomfort":
      return ["physical_discomfort"];
    case "phone":
      return ["phone_delay"];
    default:
      return ["no_clear_support_need"];
  }
}

function resolveComboId(
  supportNeed: string | string[] | undefined,
): string {
  switch (supportNeed) {
    case "light":
      return "light-support-kit";
    case "noise":
      return "noise-support-kit";
    case "temperature":
      return "cool-sleep-kit";
    case "discomfort":
      return "comfort-support-kit";
    case "phone":
      return "screen-reset-kit";
    default:
      return "general-kit";
  }
}

function resolveSeverity(
  daytimeImpact: string | string[] | undefined,
): SleepSeverityLabel {
  if (
    daytimeImpact === "unintentional_sleep" ||
    daytimeImpact === "unsafe_sleepiness"
  ) {
    return "safety_attention";
  }

  if (daytimeImpact === "clear_impact") {
    return "noticeable_impact";
  }

  return "low_impact";
}

function resolveSafetyFlags(
  answers: QuizAnswers,
): SafetyFlag[] {
  const flags = new Set<SafetyFlag>();

  if (
    answers.daytime_impact ===
    "unintentional_sleep"
  ) {
    flags.add("hypersomnolence_screen");
  }

  if (
    answers.daytime_impact ===
    "unsafe_sleepiness"
  ) {
    flags.add("safety_driving");
    flags.add("hypersomnolence_screen");
  }

  const selectedSafetyOptions = new Set(
    getAnswerValues(answers.safety_screen),
  );

  if (
    selectedSafetyOptions.has("loud_snoring") ||
    selectedSafetyOptions.has("breathing_pause")
  ) {
    flags.add("breathing_screen");
  }

  if (selectedSafetyOptions.has("leg_urge")) {
    flags.add("movement_screen");
  }

  if (
    selectedSafetyOptions.has("parasomnia_risk")
  ) {
    flags.add("parasomnia_screen");
  }

  if (
    selectedSafetyOptions.has(
      "low_sleep_high_energy",
    )
  ) {
    flags.add("low_sleep_high_energy");
  }

  return safetyFlagPriority.filter((flag) =>
    flags.has(flag),
  );
}

function resolveReason(
  profileId: SleepProfileId,
  experienceMatch: string | string[] | undefined,
): {
  confidence: SleepResultConfidence;
  reason: string;
} {
  const profile = getSleepProfile(profileId);

  if (experienceMatch === profileId) {
    return {
      confidence: "confirmed",
      reason: profile.confirmedReason,
    };
  }

  if (experienceMatch === "mixed") {
    return {
      confidence: "goal_based",
      reason:
        `Tình trạng của bạn có phần lẫn lộn. Vì tối nay bạn muốn ${profile.goalPhrase}, đây là phiên phù hợp để bắt đầu.`,
    };
  }

  return {
    confidence: "goal_based",
    reason:
      `Bạn đang gặp nhiều hơn một trạng thái. Vào Giấc ưu tiên điều bạn muốn cải thiện tối nay: ${profile.goalPhrase}.`,
  };
}

export function getSleepResult(
  answers: QuizAnswers,
): SleepResult {
  const normalizedAnswers =
    pruneHiddenQuizAnswers(answers);

  const profileId = resolveProfileId(
    normalizedAnswers,
  );

  const profile = getSleepProfile(profileId);

  const { confidence, reason } = resolveReason(
    profileId,
    normalizedAnswers.experience_match,
  );

  return {
    id: profileId,
    profileId,
    secondaryTags: resolveSecondaryTags(
      normalizedAnswers.support_need,
    ),
    safetyFlags: resolveSafetyFlags(
      normalizedAnswers,
    ),
    severityLabel: resolveSeverity(
      normalizedAnswers.daytime_impact,
    ),
    confidence,

    title: profile.title,
    subtitle: profile.summary,
    description: profile.description,
    reason,
    guidance: profile.guidance,

    sessionId: profile.defaultSessionId,
    comboId: resolveComboId(
      normalizedAnswers.support_need,
    ),
  };
}
