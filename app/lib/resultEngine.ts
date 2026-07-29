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

export type SleepSupportNeed =
  | "light"
  | "noise"
  | "temperature"
  | "discomfort"
  | "phone"
  | "none";

/**
 * normal:
 *   Có thể hiển thị khu vực gợi ý sản phẩm theo supportNeed.
 *
 * deprioritized:
 *   Hiển thị lưu ý an toàn trước. Khu vực sản phẩm chỉ ở mức phụ.
 *
 * hidden:
 *   Không đẩy CTA sản phẩm trên kết quả hiện tại.
 */
export type ProductRecommendationMode =
  | "normal"
  | "deprioritized"
  | "hidden";

export type SleepResult = {
  id: SleepProfileId;
  profileId: SleepProfileId;
  secondaryTags: SecondaryTag[];
  safetyFlags: SafetyFlag[];

  /**
   * Giữ field cũ để không làm vỡ UI.
   * Field này chỉ phản ánh ảnh hưởng ban ngày,
   * không phải chẩn đoán mức độ rối loạn giấc ngủ.
   */
  severityLabel: SleepSeverityLabel;

  confidence: SleepResultConfidence;

  title: string;
  subtitle: string;
  description: string;
  reason: string;
  guidance: string;

  sessionId: GuidedSessionId;

  /**
   * Giữ comboId dạng string để tương thích lookup hiện tại.
   * ResultPage phải đọc productRecommendationMode trước khi render combo.
   */
  comboId: string;

  supportNeed: SleepSupportNeed;
  productRecommendationMode:
    ProductRecommendationMode;
};

const profileIds: SleepProfileId[] = [
  "mind_active",
  "body_tension",
  "early_return",
];

const supportNeeds: SleepSupportNeed[] = [
  "light",
  "noise",
  "temperature",
  "discomfort",
  "phone",
  "none",
];

function isSleepProfileId(
  value: unknown,
): value is SleepProfileId {
  return (
    typeof value === "string" &&
    profileIds.includes(value as SleepProfileId)
  );
}

function isSleepSupportNeed(
  value: unknown,
): value is SleepSupportNeed {
  return (
    typeof value === "string" &&
    supportNeeds.includes(
      value as SleepSupportNeed,
    )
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

function getSingleAnswer(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) {
    return value.find(
      (item) =>
        typeof item === "string" &&
        item.trim().length > 0,
    );
  }

  if (
    typeof value === "string" &&
    value.trim().length > 0
  ) {
    return value;
  }

  return undefined;
}

function resolveProfileId(
  answers: QuizAnswers,
): SleepProfileId {
  const selectedGoal = getSingleAnswer(
    answers.audio_goal,
  );

  if (isSleepProfileId(selectedGoal)) {
    return selectedGoal;
  }

  /**
   * ResultPage chỉ gọi engine sau khi đã kiểm tra quiz hoàn tất.
   * Fallback này bảo vệ các lời gọi cũ hoặc dữ liệu bị sửa thủ công.
   */
  return "mind_active";
}

function resolveSupportNeed(
  value: string | string[] | undefined,
): SleepSupportNeed {
  const normalizedValue = getSingleAnswer(value);

  return isSleepSupportNeed(normalizedValue)
    ? normalizedValue
    : "none";
}

function resolveSecondaryTags(
  supportNeed: SleepSupportNeed,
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
  supportNeed: SleepSupportNeed,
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
      /**
       * Giữ fallback cũ để lookup combo hiện tại không bị lỗi.
       * ResultPage không được render combo này khi
       * productRecommendationMode !== "normal".
       */
      return "general-kit";
  }
}

function resolveDaytimeImpactLabel(
  daytimeImpact:
    | string
    | string[]
    | undefined,
): SleepSeverityLabel {
  const normalizedValue =
    getSingleAnswer(daytimeImpact);

  if (
    normalizedValue === "unintentional_sleep" ||
    normalizedValue === "unsafe_sleepiness"
  ) {
    return "safety_attention";
  }

  if (normalizedValue === "clear_impact") {
    return "noticeable_impact";
  }

  return "low_impact";
}

function resolveSafetyFlags(
  answers: QuizAnswers,
): SafetyFlag[] {
  const flags = new Set<SafetyFlag>();

  const daytimeImpact = getSingleAnswer(
    answers.daytime_impact,
  );

  if (daytimeImpact === "unintentional_sleep") {
    flags.add("hypersomnolence_screen");
  }

  if (daytimeImpact === "unsafe_sleepiness") {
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

function resolveProductRecommendationMode(
  supportNeed: SleepSupportNeed,
  safetyFlags: SafetyFlag[],
): ProductRecommendationMode {
  if (supportNeed === "none") {
    return "hidden";
  }

  if (
    safetyFlags.includes("safety_driving") ||
    safetyFlags.includes("parasomnia_screen")
  ) {
    return "hidden";
  }

  if (safetyFlags.length > 0) {
    return "deprioritized";
  }

  return "normal";
}

function resolveReason(
  profileId: SleepProfileId,
  experienceMatch:
    | string
    | string[]
    | undefined,
): {
  confidence: SleepResultConfidence;
  reason: string;
} {
  const profile = getSleepProfile(profileId);
  const normalizedExperience =
    getSingleAnswer(experienceMatch);

  if (normalizedExperience === profileId) {
    return {
      confidence: "confirmed",
      reason: profile.confirmedReason,
    };
  }

  if (normalizedExperience === "mixed") {
    return {
      confidence: "goal_based",
      reason:
        `Tình trạng của bạn có phần lẫn lộn. Vì tối nay bạn muốn ${profile.goalPhrase}, đây là phiên phù hợp để bắt đầu.`,
    };
  }

  return {
    confidence: "goal_based",
    reason:
      `Điều thường xảy ra trong những đêm khó ngủ và mục tiêu bạn chọn tối nay không hoàn toàn giống nhau. Vào Giấc ưu tiên điều bạn muốn được hỗ trợ lúc này: ${profile.goalPhrase}.`,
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

  const supportNeed = resolveSupportNeed(
    normalizedAnswers.support_need,
  );

  const safetyFlags = resolveSafetyFlags(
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
    secondaryTags:
      resolveSecondaryTags(supportNeed),
    safetyFlags,

    severityLabel:
      resolveDaytimeImpactLabel(
        normalizedAnswers.daytime_impact,
      ),

    confidence,

    title: profile.title,
    subtitle: profile.summary,
    description: profile.description,
    reason,
    guidance: profile.guidance,

    sessionId: profile.defaultSessionId,
    comboId: resolveComboId(supportNeed),

    supportNeed,
    productRecommendationMode:
      resolveProductRecommendationMode(
        supportNeed,
        safetyFlags,
      ),
  };
}