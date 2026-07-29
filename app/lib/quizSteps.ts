import type {
  QuizAnswers,
  QuizQuestion,
  QuizStep,
} from "./quizTypes";

const NONE_VALUE = "none";

/**
 * Schema v5:
 * - Giữ quiz theo 3 mục tiêu nghe trực tiếp.
 * - Đổi câu hỏi support_need thành nhu cầu người dùng muốn cải thiện,
 *   không diễn đạt như hệ thống đang xác định nguyên nhân mất ngủ.
 * - Bỏ breathing_unknown vì lựa chọn này không làm thay đổi kết quả.
 * - Sửa lỗi chính tả "tỉnh nữa đêm" thành "tỉnh giữa đêm".
 *
 * Tăng version để dữ liệu v4 trong localStorage không bị dùng lại.
 */
export const QUIZ_SCHEMA_VERSION = 5;

/**
 * Năm bước, mỗi bước trả lời đúng một việc:
 * 1. Chọn mục tiêu audio.
 * 2. Xác nhận trải nghiệm.
 * 3. Chọn yếu tố muốn cải thiện trước.
 * 4. Ghi nhận ảnh hưởng ban ngày.
 * 5. Kiểm tra dấu hiệu cần lưu ý.
 */
export const quizSteps: QuizStep[] = [
  {
    id: "audio-goal",
    accent: "violet",
    questions: [
      {
        id: "audio_goal",
        title:
          "Tối nay, bạn muốn phiên nghe hỗ trợ điều gì nhất?",
        description:
          "Chọn điều bạn thực sự muốn được giúp ngay lúc này.",
        type: "single",
        required: true,
        layout: "stack",
        options: [
          {
            value: "mind_active",
            label:
              "Giúp đầu óc chậm lại, bớt suy nghĩ",
            icon: "brain",
          },
          {
            value: "body_tension",
            label:
              "Giúp cơ thể thả lỏng, bớt căng",
            icon: "body",
          },
          {
            value: "early_return",
            label:
              "Giúp bình tĩnh và ngủ lại sau khi tỉnh giấc",
            icon: "return-arrow",
          },
        ],
      },
    ],
  },
  {
    id: "experience",
    accent: "violet",
    questions: [
      {
        id: "experience_match",
        title:
          "Trong những đêm khó ngủ, điều nào thường xảy ra rõ nhất?",
        description:
          "Chọn trải nghiệm gần với bạn nhất, dù không hoàn toàn giống.",
        type: "single",
        required: true,
        layout: "stack",
        options: [
          {
            value: "mind_active",
            label:
              "Cứ nằm xuống là tôi bắt đầu lo, suy nghĩ hoặc lên kế hoạch",
            icon: "thought",
          },
          {
            value: "body_tension",
            label:
              "Vai, hàm hoặc toàn thân vẫn căng dù tôi đang nằm nghỉ",
            icon: "body",
          },
          {
            value: "early_return",
            label:
              "Tôi ngủ được nhưng thường tỉnh giữa đêm rồi khó ngủ lại",
            icon: "sleep-waves",
          },
          {
            value: "mixed",
            label:
              "Tình trạng của tôi hơi lẫn lộn",
            icon: "question",
          },
        ],
      },
    ],
  },
  {
    id: "support",
    accent: "sky",
    questions: [
      {
        id: "support_need",
        title:
          "Ngoài điều trên, có yếu tố nào bạn muốn cải thiện trước?",
        description:
          "Chọn một điều gần với tối nay nhất, hoặc dòng cuối nếu không có.",
        type: "single",
        required: true,
        layout: "stack",
        options: [
          {
            value: "light",
            label: "Ánh sáng",
            icon: "sunrise",
          },
          {
            value: "noise",
            label: "Tiếng ồn",
            icon: "sleep-waves",
          },
          {
            value: "temperature",
            label: "Nóng hoặc bí",
            icon: "bed",
          },
          {
            value: "discomfort",
            label:
              "Gối hoặc tư thế nằm không thoải mái",
            icon: "body",
          },
          {
            value: "phone",
            label:
              "Tôi thường cầm điện thoại sát giờ ngủ",
            icon: "phone",
          },
          {
            value: NONE_VALUE,
            label:
              "Không có điều nào rõ ràng",
            icon: "leaf",
          },
        ],
      },
    ],
  },
  {
    id: "daytime-impact",
    accent: "sky",
    questions: [
      {
        id: "daytime_impact",
        title:
          "Giấc ngủ ảnh hưởng đến ban ngày của bạn thế nào?",
        description:
          "Chọn mức gần với trải nghiệm của bạn nhất.",
        type: "single",
        required: true,
        layout: "stack",
        options: [
          {
            value: "none",
            label: "Hầu như không ảnh hưởng",
            icon: "leaf",
          },
          {
            value: "mild",
            label:
              "Hơi mệt nhưng vẫn sinh hoạt bình thường",
            icon: "battery",
          },
          {
            value: "clear_impact",
            label:
              "Khó tập trung, dễ cáu hoặc làm việc, học tập kém rõ rệt",
            icon: "focus",
          },
          {
            value: "unintentional_sleep",
            label:
              "Đôi khi tôi ngủ gục ngoài ý muốn",
            icon: "late-moon",
          },
          {
            value: "unsafe_sleepiness",
            label:
              "Tôi từng buồn ngủ khi lái xe hoặc trong tình huống nguy hiểm",
            icon: "warning",
          },
        ],
      },
    ],
  },
  {
    id: "safety",
    accent: "violet",
    questions: [
      {
        id: "safety_screen",
        title:
          "Trước khi bắt đầu, có điều nào dưới đây giống bạn không?",
        description:
          "Có thể chọn nhiều. Nếu không có, chọn dòng cuối.",
        type: "multi",
        required: true,
        exclusiveOptionValue: NONE_VALUE,
        layout: "stack",
        options: [
          {
            value: "loud_snoring",
            label: "Ngáy to thường xuyên",
            icon: "breathing",
          },
          {
            value: "breathing_pause",
            label:
              "Có lúc ngừng thở, nghẹt thở hoặc giật mình hít sâu",
            icon: "breathing",
          },
          {
            value: "leg_urge",
            label:
              "Chân bứt rứt khi nằm, phải cử động mới dễ chịu, nhất là về tối",
            icon: "leg",
          },
          {
            value: "parasomnia_risk",
            label:
              "Từng đi lại, đấm đá hoặc có hành vi dễ gây thương tích khi ngủ",
            icon: "warning",
          },
          {
            value: "low_sleep_high_energy",
            label:
              "Có nhiều ngày ngủ rất ít nhưng vẫn đầy năng lượng hoặc hoạt động khác thường",
            icon: "sunrise",
          },
          {
            value: NONE_VALUE,
            label: "Không có dấu hiệu nào ở trên",
            icon: "shield",
          },
        ],
      },
    ],
  },
];

export const QUIZ_STEP_COUNT = quizSteps.length;

export const quizQuestions: QuizQuestion[] =
  quizSteps.flatMap((step) => step.questions);

function getAnswerValues(
  value: string | string[] | undefined,
): string[] {
  if (Array.isArray(value)) return value;

  if (
    typeof value === "string" &&
    value.length > 0
  ) {
    return [value];
  }

  return [];
}

export function isQuizQuestionVisible(
  question: QuizQuestion,
  answers: QuizAnswers,
): boolean {
  const condition = question.visibleWhen;

  if (!condition) return true;

  const answerValues = getAnswerValues(
    answers[condition.answerId],
  );

  const hasMatchingValue =
    condition.values.some((value) =>
      answerValues.includes(value),
    );

  return condition.operator === "excludes"
    ? !hasMatchingValue
    : hasMatchingValue;
}

export function getVisibleQuizQuestions(
  step: QuizStep,
  answers: QuizAnswers,
): QuizQuestion[] {
  return step.questions.filter((question) =>
    isQuizQuestionVisible(question, answers),
  );
}

/**
 * Giữ hàm generic để UI hiện tại không cần thay đổi.
 */
export function pruneHiddenQuizAnswers(
  answers: QuizAnswers,
): QuizAnswers {
  const nextAnswers = { ...answers };

  quizQuestions.forEach((question) => {
    if (!isQuizQuestionVisible(question, nextAnswers)) {
      delete nextAnswers[question.id];

      if (question.otherAnswerKey) {
        delete nextAnswers[question.otherAnswerKey];
      }
    }
  });

  return nextAnswers;
}