import type { GuidedSessionId } from "./guidedSessions";
import {
  isQuizQuestionVisible,
  pruneHiddenQuizAnswers,
  quizDerivedRules,
  quizProfilePriority,
  quizQuestions,
} from "./quizSteps";
import {
  getSleepProfile,
  safetyFlagPriority,
} from "./sleepProfiles";
import type {
  QuizAnswers,
  QuizEffects,
  QuizRulePredicate,
  SafetyFlag,
  SecondaryTag,
  SleepProfileId,
  SleepSeverityLabel,
} from "./quizTypes";

export type SleepResultConfidence = "standard" | "low";

export type SleepResult = {
  id: SleepProfileId;
  profileId: SleepProfileId;
  secondaryProfileId?: SleepProfileId;
  secondaryTags: SecondaryTag[];
  safetyFlags: SafetyFlag[];
  severityLabel: SleepSeverityLabel;
  confidence: SleepResultConfidence;

  title: string;
  subtitle: string;
  description: string;
  guidance: string;

  sessionId: GuidedSessionId;
  comboId: string;
};

type ProfileEvidence = Record<SleepProfileId, number>;

type EngineState = {
  profileEvidence: ProfileEvidence;
  secondaryTags: Set<SecondaryTag>;
  safetyFlags: Set<SafetyFlag>;
  severityLabel: SleepSeverityLabel;
  leadingProfileReinforcement: number;
};

type RankedProfile = {
  profileId: SleepProfileId;
  evidence: number;
  priority: number;
};

const severityPriority: Record<SleepSeverityLabel, number> = {
  occasional: 0,
  frequent: 1,
  persistent_high_impact: 2,
};

function createEmptyProfileEvidence(): ProfileEvidence {
  return {
    mind_active: 0,
    body_tension: 0,
    fragmented_sleep: 0,
    early_return: 0,
    circadian: 0,
    insufficient: 0,
    nonrestorative: 0,
  };
}

function createEngineState(): EngineState {
  return {
    profileEvidence: createEmptyProfileEvidence(),
    secondaryTags: new Set<SecondaryTag>(),
    safetyFlags: new Set<SafetyFlag>(),
    severityLabel: "occasional",
    leadingProfileReinforcement: 0,
  };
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

function getRankedProfiles(
  profileEvidence: ProfileEvidence,
): RankedProfile[] {
  return quizProfilePriority
    .map((profileId, priority) => ({
      profileId,
      evidence: profileEvidence[profileId],
      priority,
    }))
    .sort(
      (firstProfile, secondProfile) =>
        secondProfile.evidence -
          firstProfile.evidence ||
        firstProfile.priority -
          secondProfile.priority,
    );
}

function applySeverity(
  currentSeverity: SleepSeverityLabel,
  nextSeverity: SleepSeverityLabel,
): SleepSeverityLabel {
  return severityPriority[nextSeverity] >
    severityPriority[currentSeverity]
    ? nextSeverity
    : currentSeverity;
}

function applyEffects(
  state: EngineState,
  effects?: QuizEffects,
) {
  if (!effects) return;

  if (effects.profileEvidence) {
    quizProfilePriority.forEach((profileId) => {
      const evidence =
        effects.profileEvidence?.[profileId];

      if (
        typeof evidence !== "number" ||
        !Number.isFinite(evidence)
      ) {
        return;
      }

      state.profileEvidence[profileId] += Math.max(
        0,
        evidence,
      );
    });
  }

  effects.secondaryTags?.forEach((tag) => {
    state.secondaryTags.add(tag);
  });

  effects.safetyFlags?.forEach((flag) => {
    state.safetyFlags.add(flag);
  });

  if (effects.severity) {
    state.severityLabel = applySeverity(
      state.severityLabel,
      effects.severity,
    );
  }

  if (
    typeof effects.reinforceLeadingProfile ===
      "number" &&
    Number.isFinite(
      effects.reinforceLeadingProfile,
    )
  ) {
    state.leadingProfileReinforcement += Math.max(
      0,
      effects.reinforceLeadingProfile,
    );
  }
}

function matchesRulePredicate(
  predicate: QuizRulePredicate,
  answers: QuizAnswers,
): boolean {
  const answerValues = getAnswerValues(
    answers[predicate.answerId],
  );

  switch (predicate.operator) {
    case "equals":
    case "includes":
      return answerValues.includes(predicate.value);

    case "notEquals":
    case "excludes":
      return !answerValues.includes(predicate.value);

    case "oneOf":
      return predicate.values.some((value) =>
        answerValues.includes(value),
      );

    case "notOneOf":
      return predicate.values.every(
        (value) => !answerValues.includes(value),
      );

    case "answered":
      return answerValues.length > 0;

    case "unanswered":
      return answerValues.length === 0;
  }
}

function matchesRuleCondition(
  condition: {
    all?: QuizRulePredicate[];
    any?: QuizRulePredicate[];
  },
  answers: QuizAnswers,
): boolean {
  const allPredicates = condition.all ?? [];
  const anyPredicates = condition.any ?? [];

  const hasAtLeastOnePredicate =
    allPredicates.length > 0 ||
    anyPredicates.length > 0;

  if (!hasAtLeastOnePredicate) return false;

  const allMatched = allPredicates.every(
    (predicate) =>
      matchesRulePredicate(predicate, answers),
  );

  const anyMatched =
    anyPredicates.length === 0 ||
    anyPredicates.some((predicate) =>
      matchesRulePredicate(predicate, answers),
    );

  return allMatched && anyMatched;
}

function applySelectedOptionEffects(
  state: EngineState,
  answers: QuizAnswers,
) {
  quizQuestions.forEach((question) => {
    if (!isQuizQuestionVisible(question, answers)) {
      return;
    }

    const selectedValues = new Set(
      getAnswerValues(answers[question.id]),
    );

    question.options.forEach((option) => {
      if (!selectedValues.has(option.value)) {
        return;
      }

      applyEffects(state, option.effects);
    });
  });
}

function applyDerivedRuleEffects(
  state: EngineState,
  answers: QuizAnswers,
) {
  quizDerivedRules.forEach((rule) => {
    if (!matchesRuleCondition(rule.when, answers)) {
      return;
    }

    applyEffects(state, rule.effects);
  });
}

function reinforceLeadingProfile(
  state: EngineState,
) {
  if (
    state.leadingProfileReinforcement <= 0
  ) {
    return;
  }

  const leadingProfile = getRankedProfiles(
    state.profileEvidence,
  )[0];

  /**
   * Không củng cố profile mặc định
   * nếu chưa có bằng chứng thật sự.
   */
  if (
    !leadingProfile ||
    leadingProfile.evidence <= 0
  ) {
    return;
  }

  state.profileEvidence[
    leadingProfile.profileId
  ] += state.leadingProfileReinforcement;
}

function resolveSessionId(
  profileId: SleepProfileId,
  tags: Set<SecondaryTag>,
): GuidedSessionId {
  if (profileId === "circadian") {
    return tags.has("physical_tension")
      ? "session-2"
      : "session-1";
  }

  if (profileId === "nonrestorative") {
    if (tags.has("environment")) {
      return "session-3";
    }

    if (
      tags.has("rumination") ||
      tags.has("worry_stress") ||
      tags.has("sleep_anxiety")
    ) {
      return "session-1";
    }
  }

  return getSleepProfile(
    profileId,
  ).defaultSessionId;
}

function resolveComboId(
  profileId: SleepProfileId,
  tags: Set<SecondaryTag>,
): string {
  if (tags.has("phone_delay")) {
    return "screen-reset-kit";
  }

  if (tags.has("environment")) {
    return "light-sleeper-kit";
  }

  if (tags.has("physical_tension")) {
    return "body-calm-kit";
  }

  if (
    tags.has("rumination") ||
    tags.has("worry_stress") ||
    tags.has("sleep_anxiety")
  ) {
    return "overthinking-kit";
  }

  return getSleepProfile(
    profileId,
  ).defaultComboId;
}

function orderSafetyFlags(
  flags: Set<SafetyFlag>,
): SafetyFlag[] {
  return safetyFlagPriority.filter((flag) =>
    flags.has(flag),
  );
}

export function getSleepResult(
  answers: QuizAnswers,
): SleepResult {
  const normalizedAnswers =
    pruneHiddenQuizAnswers(answers);

  const state = createEngineState();

  applySelectedOptionEffects(
    state,
    normalizedAnswers,
  );

  applyDerivedRuleEffects(
    state,
    normalizedAnswers,
  );

  reinforceLeadingProfile(state);

  const rankedProfiles = getRankedProfiles(
    state.profileEvidence,
  );

  const primaryResult = rankedProfiles[0];
  const secondResult = rankedProfiles[1];

  const profileId = primaryResult.profileId;
  const profile = getSleepProfile(profileId);

  const confidence: SleepResultConfidence =
    primaryResult.evidence >= 4
      ? "standard"
      : "low";

  const secondaryProfileId =
    secondResult.evidence > 0 &&
    primaryResult.evidence -
      secondResult.evidence <=
      2
      ? secondResult.profileId
      : undefined;

  return {
    id: profileId,
    profileId,
    secondaryProfileId,
    secondaryTags: Array.from(
      state.secondaryTags,
    ),
    safetyFlags: orderSafetyFlags(
      state.safetyFlags,
    ),
    severityLabel: state.severityLabel,
    confidence,

    title:
      confidence === "low"
        ? "Giấc ngủ đang bị ảnh hưởng bởi nhiều yếu tố"
        : profile.title,

    subtitle:
      confidence === "low"
        ? "Chưa có một dấu hiệu đủ nổi bật để kết luận mạnh."
        : profile.summary,

    description:
      confidence === "low"
        ? "Câu trả lời của bạn chưa nghiêng rõ về một kiểu giấc ngủ cụ thể. Phiên được gợi ý bên dưới chỉ là một điểm bắt đầu nhẹ nhàng cho tối nay."
        : profile.description,

    guidance: profile.guidance,

    sessionId: resolveSessionId(
      profileId,
      state.secondaryTags,
    ),

    comboId: resolveComboId(
      profileId,
      state.secondaryTags,
    ),
  };
}