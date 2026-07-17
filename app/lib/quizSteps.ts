import type {
  QuizAnswers,
  QuizDerivedRule,
  QuizQuestion,
  QuizStep,
  SleepProfileId,
} from "./quizTypes";

const OTHER_VALUE = "other";
const NONE_VALUE = "none";

/**
 * Tăng số này khi thay đổi ID, value, ý nghĩa câu trả lời
 * hoặc logic phân loại.
 *
 * Không cần tăng khi chỉ sửa câu chữ, icon hoặc giao diện.
 */
export const QUIZ_SCHEMA_VERSION = 3;

/**
 * Chỉ được sử dụng để xử lý trường hợp hai profile
 * có cùng mức độ bằng chứng.
 */
export const quizProfilePriority: SleepProfileId[] = [
  "mind_active",
  "body_tension",
  "fragmented_sleep",
  "early_return",
  "circadian",
  "insufficient",
  "nonrestorative",
];

export const quizSteps: QuizStep[] = [
  {
    id: "primary",
    accent: "violet",
    questions: [
      {
        id: "primary_pattern",
        title: "Điều nào giống giấc ngủ của bạn nhất?",
        description:
          "Nghĩ về 2 tuần gần đây và chọn một đáp án gần nhất.",
        type: "single",
        required: true,
        layout: "stack",
        options: [
          {
            value: "onset",
            label: "Mất lâu mới ngủ được",
            icon: "moon-clock",
            effects: {
              profileEvidence: {
                mind_active: 2,
              },
            },
          },
          {
            value: "maintenance",
            label: "Ngủ được nhưng hay tỉnh",
            icon: "sleep-waves",
            effects: {
              profileEvidence: {
                fragmented_sleep: 5,
              },
            },
          },
          {
            value: "return",
            label: "Tỉnh rồi khó ngủ lại",
            icon: "return-arrow",
            effects: {
              profileEvidence: {
                early_return: 5,
              },
            },
          },
          {
            value: "early",
            label: "Tỉnh quá sớm",
            icon: "sunrise",
            effects: {
              profileEvidence: {
                early_return: 4,
              },
            },
          },
          {
            value: "nonrestorative",
            label: "Ngủ khá đủ nhưng dậy vẫn mệt",
            icon: "battery",
            effects: {
              profileEvidence: {
                nonrestorative: 5,
              },
            },
          },
          {
            value: "insufficient",
            label: "Thường không có đủ thời gian ngủ",
            icon: "hourglass",
            effects: {
              profileEvidence: {
                insufficient: 5,
              },
            },
          },
          {
            value: "timing",
            label: "Chỉ buồn ngủ rất muộn",
            icon: "late-moon",
            effects: {
              profileEvidence: {
                circadian: 5,
              },
            },
          },
          {
            value: OTHER_VALUE,
            label: "Khó nói, tôi chưa rõ",
            icon: "question",
          },
        ],
      },
    ],
  },

  {
    id: "detail",
    accent: "violet",
    questions: [
      {
        id: "onset_detail",
        title: "Khi chưa ngủ được, điều gì rõ nhất?",
        description:
          "Chọn điều gần với bạn nhất, dù không hoàn toàn giống.",
        type: "single",
        required: true,
        layout: "stack",
        visibleWhen: {
          answerId: "primary_pattern",
          values: ["onset"],
        },
        options: [
          {
            value: "mind_racing",
            label: "Đầu tôi vẫn suy nghĩ liên tục",
            icon: "brain",
            effects: {
              profileEvidence: {
                mind_active: 4,
              },
              secondaryTags: ["rumination"],
            },
          },
          {
            value: "worry",
            label: "Tôi đang lo về một việc",
            icon: "thought",
            effects: {
              profileEvidence: {
                mind_active: 4,
              },
              secondaryTags: ["worry_stress"],
            },
          },
          {
            value: "sleep_anxiety",
            label: "Càng cố ngủ, tôi càng tỉnh",
            icon: "warning",
            effects: {
              profileEvidence: {
                mind_active: 4,
              },
              secondaryTags: ["sleep_anxiety"],
            },
          },
          {
            value: "body_tense",
            label: "Cơ thể tôi vẫn căng, khó thả lỏng",
            icon: "body",
            effects: {
              profileEvidence: {
                body_tension: 5,
              },
              secondaryTags: ["physical_tension"],
            },
          },
          {
            value: "leg_urge",
            label: "Chân khó chịu, phải cử động mới đỡ",
            icon: "leg",
            effects: {
              profileEvidence: {
                body_tension: 3,
              },
              safetyFlags: ["movement_screen"],
            },
          },
          {
            value: "not_sleepy",
            label: "Đến giờ ngủ nhưng tôi chưa buồn ngủ",
            icon: "late-moon",
            effects: {
              profileEvidence: {
                circadian: 4,
              },
            },
          },
          {
            value: "phone",
            label: "Tôi thường dùng điện thoại đến sát giờ ngủ",
            icon: "phone",
            effects: {
              profileEvidence: {
                insufficient: 3,
              },
              secondaryTags: ["phone_delay"],
            },
          },
          {
            value: OTHER_VALUE,
            label: "Không có điều nào thật sự đúng",
            icon: "question",
          },
        ],
        allowOther: true,
        otherOptionValue: OTHER_VALUE,
        otherAnswerKey: "onset_detail_other",
        otherLabel: "Mô tả ngắn điều bạn đang gặp",
        otherPlaceholder:
          "Ví dụ: Tôi thấy hồi hộp khi vừa nằm xuống...",
        otherMaxLength: 120,
      },

      {
        id: "awakening_detail",
        title: "Khi tỉnh trong đêm, điều gì thường xảy ra?",
        description: "Chọn điều bạn nhận thấy rõ nhất.",
        type: "single",
        required: true,
        layout: "stack",
        visibleWhen: {
          answerId: "primary_pattern",
          values: ["maintenance", "return"],
        },
        options: [
          {
            value: "noise_light",
            label:
              "Tôi dễ tỉnh vì tiếng động, ánh sáng hoặc nhiệt độ",
            icon: "sleep-waves",
            effects: {
              profileEvidence: {
                fragmented_sleep: 3,
              },
              secondaryTags: ["environment"],
            },
          },
          {
            value: "toilet",
            label: "Tôi phải đi vệ sinh",
            icon: "return-arrow",
            effects: {
              secondaryTags: ["physical_discomfort"],
              reinforceLeadingProfile: 1,
            },
          },
          {
            value: "pain_reflux",
            label: "Tôi bị đau, nóng hoặc khó chịu trong người",
            icon: "body",
            effects: {
              secondaryTags: ["physical_discomfort"],
              reinforceLeadingProfile: 1,
            },
          },
          {
            value: "breathing",
            label:
              "Tôi ngáy, nghẹt thở hoặc giật mình hít sâu",
            icon: "breathing",
            effects: {
              safetyFlags: ["breathing_screen"],
              reinforceLeadingProfile: 1,
            },
          },
          {
            value: "dream",
            label: "Tôi tỉnh sau ác mộng hoặc giấc mơ mạnh",
            icon: "late-moon",
            effects: {
              secondaryTags: ["dream_related"],
              reinforceLeadingProfile: 1,
            },
          },
          {
            value: "thoughts_restart",
            label: "Vừa tỉnh là đầu tôi bắt đầu suy nghĩ",
            icon: "brain",
            effects: {
              profileEvidence: {
                mind_active: 3,
              },
              secondaryTags: ["rumination"],
            },
          },
          {
            value: "unknown",
            label: "Tôi không rõ lý do",
            icon: "question",
            effects: {
              reinforceLeadingProfile: 1,
            },
          },
        ],
      },

      {
        id: "early_detail",
        title: "Khi tỉnh sớm, điều nào giống bạn nhất?",
        description: "Chọn điều bạn thường gặp nhất.",
        type: "single",
        required: true,
        layout: "stack",
        visibleWhen: {
          answerId: "primary_pattern",
          values: ["early"],
        },
        options: [
          {
            value: "early_tired",
            label: "Tôi vẫn mệt nhưng không ngủ tiếp được",
            icon: "battery",
            effects: {
              profileEvidence: {
                early_return: 3,
              },
            },
          },
          {
            value: "early_thoughts",
            label: "Vừa tỉnh là đầu tôi bắt đầu suy nghĩ",
            icon: "brain",
            effects: {
              profileEvidence: {
                early_return: 1,
                mind_active: 3,
              },
              secondaryTags: ["rumination"],
            },
          },
          {
            value: "early_natural",
            label: "Tôi buồn ngủ sớm và tự nhiên tỉnh sớm",
            icon: "sunrise",
            effects: {
              profileEvidence: {
                circadian: 6,
              },
            },
          },
          {
            value: "early_physical",
            label:
              "Cơ thể khó chịu hoặc tôi cần đi vệ sinh",
            icon: "body",
            effects: {
              profileEvidence: {
                early_return: 1,
              },
              secondaryTags: ["physical_discomfort"],
            },
          },
          {
            value: "early_unknown",
            label: "Tôi không rõ lý do",
            icon: "question",
            effects: {
              reinforceLeadingProfile: 1,
            },
          },
        ],
      },

      {
        id: "nonrestorative_detail",
        title: "Sau một đêm ngủ khá đủ, điều gì rõ nhất?",
        description: "Chọn điều gần với bạn nhất.",
        type: "single",
        required: true,
        layout: "stack",
        visibleWhen: {
          answerId: "primary_pattern",
          values: ["nonrestorative"],
        },
        options: [
          {
            value: "fatigue",
            label:
              "Tôi thiếu năng lượng nhưng không dễ ngủ gục",
            icon: "battery",
            effects: {
              profileEvidence: {
                nonrestorative: 3,
              },
            },
          },
          {
            value: "sleepiness",
            label: "Tôi rất buồn ngủ và có thể ngủ gục",
            icon: "late-moon",
            effects: {
              profileEvidence: {
                nonrestorative: 2,
              },
              safetyFlags: ["hypersomnolence_screen"],
            },
          },
          {
            value: "brain_fog",
            label:
              "Đầu tôi nặng, mơ hồ hoặc khó tập trung",
            icon: "focus",
            effects: {
              profileEvidence: {
                nonrestorative: 3,
              },
            },
          },
          {
            value: "dry_mouth_headache",
            label:
              "Tôi hay khô miệng hoặc đau đầu buổi sáng",
            icon: "sunrise",
            effects: {
              profileEvidence: {
                nonrestorative: 2,
              },
              secondaryTags: ["physical_discomfort"],
            },
          },
          {
            value: "snoring_report",
            label:
              "Người khác nói tôi ngáy to hoặc thở lạ",
            icon: "breathing",
            effects: {
              profileEvidence: {
                nonrestorative: 2,
              },
              safetyFlags: ["breathing_screen"],
            },
          },
          {
            value: "restless_night",
            label:
              "Tôi thường mơ nhiều hoặc cử động nhiều khi ngủ",
            icon: "sleep-waves",
            effects: {
              profileEvidence: {
                nonrestorative: 2,
              },
              secondaryTags: ["dream_related"],
            },
          },
        ],
      },

      {
        id: "insufficient_detail",
        title:
          "Điều gì thường lấy mất thời gian ngủ của bạn?",
        description: "Chọn nguyên nhân thường gặp nhất.",
        type: "single",
        required: true,
        layout: "stack",
        visibleWhen: {
          answerId: "primary_pattern",
          values: ["insufficient"],
        },
        options: [
          {
            value: "work_study",
            label: "Công việc hoặc học tập",
            icon: "briefcase",
            effects: {
              secondaryTags: ["work_study"],
              reinforceLeadingProfile: 2,
            },
          },
          {
            value: "phone_delay",
            label: "Điện thoại, video hoặc mạng xã hội",
            icon: "phone",
            effects: {
              secondaryTags: ["phone_delay"],
              reinforceLeadingProfile: 2,
            },
          },
          {
            value: "caregiving",
            label: "Chăm con hoặc người thân",
            icon: "body",
            effects: {
              secondaryTags: ["caregiving"],
              reinforceLeadingProfile: 2,
            },
          },
          {
            value: "social_commute",
            label: "Di chuyển, lịch hẹn hoặc gặp gỡ",
            icon: "clock",
            effects: {
              secondaryTags: ["work_study"],
              reinforceLeadingProfile: 2,
            },
          },
          {
            value: "shift_work",
            label: "Ca làm của tôi thay đổi",
            icon: "shuffle",
            effects: {
              profileEvidence: {
                circadian: 2,
              },
              secondaryTags: ["shift_work"],
              reinforceLeadingProfile: 1,
            },
          },
          {
            value: "voluntary",
            label:
              "Tôi chủ động thức khuya dù có thể ngủ sớm hơn",
            icon: "late-moon",
            effects: {
              profileEvidence: {
                insufficient: 2,
              },
            },
          },
        ],
      },

      {
        id: "timing_detail",
        title:
          "Lịch ngủ tự nhiên của bạn gần với kiểu nào?",
        description:
          "Hãy nghĩ về những ngày bạn không bị ép giờ.",
        type: "single",
        required: true,
        layout: "stack",
        visibleWhen: {
          answerId: "primary_pattern",
          values: ["timing"],
        },
        options: [
          {
            value: "delayed",
            label:
              "Tôi ngủ muộn và dậy muộn nếu không có báo thức",
            icon: "late-moon",
            effects: {
              profileEvidence: {
                circadian: 3,
              },
            },
          },
          {
            value: "advanced",
            label: "Tôi buồn ngủ sớm và tỉnh rất sớm",
            icon: "sunrise",
            effects: {
              profileEvidence: {
                circadian: 3,
              },
            },
          },
          {
            value: "irregular",
            label:
              "Giờ ngủ của tôi thay đổi gần như mỗi ngày",
            icon: "shuffle",
            effects: {
              profileEvidence: {
                circadian: 4,
              },
            },
          },
          {
            value: "shift",
            label: "Lịch ngủ thay đổi theo ca làm",
            icon: "clock",
            effects: {
              profileEvidence: {
                circadian: 4,
              },
              secondaryTags: ["shift_work"],
            },
          },
          {
            value: "social_jetlag",
            label:
              "Cuối tuần tôi ngủ và dậy muộn hơn nhiều",
            icon: "calendar",
            effects: {
              profileEvidence: {
                circadian: 3,
              },
              secondaryTags: ["social_jetlag"],
            },
          },
        ],
      },

      {
        id: "general_detail",
        title:
          "Nếu chọn gần đúng, điều nào giống bạn hơn?",
        description: "Chọn dấu hiệu bạn nhận thấy rõ nhất.",
        type: "single",
        required: true,
        layout: "stack",
        visibleWhen: {
          answerId: "primary_pattern",
          values: [OTHER_VALUE],
        },
        options: [
          {
            value: "mind_racing",
            label: "Đầu óc tôi khó dừng lại",
            icon: "brain",
            effects: {
              profileEvidence: {
                mind_active: 5,
              },
              secondaryTags: ["rumination"],
            },
          },
          {
            value: "body_tense",
            label: "Cơ thể tôi khó thả lỏng",
            icon: "body",
            effects: {
              profileEvidence: {
                body_tension: 5,
              },
              secondaryTags: ["physical_tension"],
            },
          },
          {
            value: "easy_wake",
            label:
              "Giấc ngủ của tôi rất dễ bị đánh thức",
            icon: "sleep-waves",
            effects: {
              profileEvidence: {
                fragmented_sleep: 5,
              },
            },
          },
          {
            value: "hard_return",
            label: "Tỉnh rồi tôi rất khó ngủ lại",
            icon: "return-arrow",
            effects: {
              profileEvidence: {
                early_return: 5,
              },
            },
          },
          {
            value: "timing",
            label:
              "Giờ buồn ngủ không hợp với lịch sống",
            icon: "clock",
            effects: {
              profileEvidence: {
                circadian: 5,
              },
            },
          },
          {
            value: "insufficient",
            label:
              "Tôi thường không dành đủ thời gian để ngủ",
            icon: "hourglass",
            effects: {
              profileEvidence: {
                insufficient: 5,
              },
            },
          },
          {
            value: "unrefreshed",
            label: "Ngủ dậy tôi vẫn thấy mệt",
            icon: "battery",
            effects: {
              profileEvidence: {
                nonrestorative: 5,
              },
            },
          },
          {
            value: OTHER_VALUE,
            label: "Vẫn chưa có đáp án phù hợp",
            icon: "question",
          },
        ],
        allowOther: true,
        otherOptionValue: OTHER_VALUE,
        otherAnswerKey: "general_detail_other",
        otherLabel: "Mô tả ngắn điều bạn đang gặp",
        otherPlaceholder: "Viết trong một câu ngắn...",
        otherMaxLength: 120,
      },
    ],
  },

  {
    id: "natural-rhythm",
    accent: "sky",
    questions: [
      {
        id: "free_day_sleep",
        title:
          "Ngày không cần dậy sớm, giấc ngủ của bạn thay đổi thế nào?",
        description: "Chọn điều thường xảy ra nhất.",
        type: "single",
        required: true,
        layout: "stack",
        options: [
          {
            value: "better_later",
            label:
              "Tôi ngủ ổn hơn nếu được ngủ và dậy muộn",
            icon: "bed",
            effects: {
              profileEvidence: {
                circadian: 4,
              },
            },
          },
          {
            value: "catchup",
            label:
              "Tôi thường ngủ lâu hơn nhiều để bù lại",
            icon: "late-moon",
            effects: {
              profileEvidence: {
                insufficient: 4,
              },
            },
          },
          {
            value: "same_problem",
            label: "Tôi vẫn gặp đúng vấn đề đó",
            icon: "warning",
            effects: {
              reinforceLeadingProfile: 2,
            },
          },
          {
            value: "irregular",
            label: "Ngày nào giờ ngủ cũng khác nhau",
            icon: "shuffle",
            effects: {
              profileEvidence: {
                circadian: 3,
              },
            },
          },
          {
            value: "unknown",
            label: "Tôi không để ý hoặc không chắc",
            icon: "question",
          },
        ],
      },
    ],
  },

  {
    id: "sleep-time",
    accent: "sky",
    questions: [
      {
        id: "sleep_opportunity",
        title:
          "Mỗi đêm, bạn thường dành được bao nhiêu thời gian để ngủ?",
        description:
          "Tính từ lúc bạn định ngủ đến lúc phải dậy.",
        type: "single",
        required: true,
        layout: "stack",
        options: [
          {
            value: "under_5",
            label: "Dưới 5 giờ",
            icon: "clock",
            effects: {
              profileEvidence: {
                insufficient: 8,
              },
            },
          },
          {
            value: "5_6",
            label: "Khoảng 5–6 giờ",
            icon: "clock",
            effects: {
              profileEvidence: {
                insufficient: 7,
              },
            },
          },
          {
            value: "6_7",
            label: "Khoảng 6–7 giờ",
            icon: "clock",
            effects: {
              profileEvidence: {
                insufficient: 4,
              },
            },
          },
          {
            value: "7_9",
            label: "Khoảng 7–9 giờ",
            icon: "clock",
          },
          {
            value: "over_9",
            label: "Trên 9 giờ",
            icon: "clock",
          },
        ],
      },
    ],
  },

  {
    id: "frequency-duration",
    title: "Tình trạng này diễn ra thế nào?",
    description:
      "Hai câu ngắn để hiểu mức độ ảnh hưởng.",
    accent: "violet",
    questions: [
      {
        id: "frequency",
        title:
          "Mỗi tuần, bạn gặp vấn đề này bao nhiêu đêm?",
        type: "single",
        required: true,
        layout: "stack",
        options: [
          {
            value: "less_1",
            label: "Ít hơn 1 đêm",
            icon: "calendar",
          },
          {
            value: "1_2",
            label: "Khoảng 1–2 đêm",
            icon: "calendar",
          },
          {
            value: "3_4",
            label: "Khoảng 3–4 đêm",
            icon: "calendar",
            effects: {
              severity: "frequent",
            },
          },
          {
            value: "5_7",
            label: "Khoảng 5–7 đêm",
            icon: "calendar",
            effects: {
              severity: "frequent",
            },
          },
        ],
      },

      {
        id: "duration",
        title: "Tình trạng này đã kéo dài bao lâu?",
        type: "single",
        required: true,
        layout: "segmented",
        options: [
          {
            value: "under_2w",
            label: "Dưới 2 tuần",
          },
          {
            value: "2w_3m",
            label: "2 tuần–3 tháng",
          },
          {
            value: "over_3m",
            label: "Trên 3 tháng",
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
        description: "Chọn mức gần với bạn nhất.",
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
            value: "tired_functional",
            label:
              "Tôi hơi mệt nhưng vẫn sinh hoạt bình thường",
            icon: "battery",
          },
          {
            value: "focus_mood",
            label: "Tôi khó tập trung hoặc dễ cáu hơn",
            icon: "focus",
            effects: {
              severity: "frequent",
            },
          },
          {
            value: "performance",
            label:
              "Công việc hoặc sinh hoạt của tôi bị ảnh hưởng",
            icon: "briefcase",
            effects: {
              severity: "frequent",
            },
          },
          {
            value: "unintentional_sleep",
            label: "Đôi khi tôi ngủ gục ngoài ý muốn",
            icon: "late-moon",
            effects: {
              safetyFlags: ["hypersomnolence_screen"],
              severity: "frequent",
            },
          },
          {
            value: "unsafe_sleepiness",
            label:
              "Tôi từng buồn ngủ khi lái xe hoặc lúc nguy hiểm",
            icon: "warning",
            effects: {
              safetyFlags: [
                "safety_driving",
                "hypersomnolence_screen",
              ],
              severity: "frequent",
            },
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
          "Bạn hoặc người ngủ cùng có nhận thấy điều nào?",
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
            effects: {
              safetyFlags: ["breathing_screen"],
            },
          },
          {
            value: "breathing_pause",
            label:
              "Có lúc ngừng thở, nghẹt thở hoặc giật mình hít sâu",
            icon: "breathing",
            effects: {
              safetyFlags: ["breathing_screen"],
            },
          },
          {
            value: "leg_urge",
            label:
              "Chân khó chịu, phải cử động mới đỡ",
            icon: "leg",
            effects: {
              safetyFlags: ["movement_screen"],
            },
          },
          {
            value: "sleep_attack",
            label:
              "Có cơn buồn ngủ ập đến hoặc ngủ gục ngoài ý muốn",
            icon: "late-moon",
            effects: {
              safetyFlags: ["hypersomnolence_screen"],
            },
          },
          {
            value: "cataplexy_like",
            label:
              "Cơ thể từng yếu đi đột ngột khi cười hoặc xúc động",
            icon: "body",
            effects: {
              safetyFlags: ["cataplexy_screen"],
            },
          },
          {
            value: "dream_enactment",
            label: "Đấm, đá hoặc la hét theo giấc mơ",
            icon: "warning",
            effects: {
              safetyFlags: ["parasomnia_screen"],
            },
          },
          {
            value: "sleepwalking_injury",
            label:
              "Mộng du hoặc hành vi khi ngủ có thể gây chấn thương",
            icon: "warning",
            effects: {
              safetyFlags: ["parasomnia_screen"],
            },
          },
          {
            value: "low_sleep_high_energy",
            label:
              "Có nhiều ngày ngủ rất ít nhưng vẫn nhiều năng lượng",
            icon: "sunrise",
            effects: {
              safetyFlags: ["low_sleep_high_energy"],
            },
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

/**
 * Chỉ đặt ở đây những kết luận cần kết hợp
 * nhiều câu trả lời.
 *
 * Quy tắc của một lựa chọn đơn lẻ vẫn được đặt
 * trong options[].effects.
 */
export const quizDerivedRules: QuizDerivedRule[] = [
  {
    id: "persistent-impact",
    when: {
      all: [
        {
          answerId: "frequency",
          operator: "oneOf",
          values: ["3_4", "5_7"],
        },
        {
          answerId: "duration",
          operator: "equals",
          value: "over_3m",
        },
        {
          answerId: "daytime_impact",
          operator: "oneOf",
          values: [
            "focus_mood",
            "performance",
            "unintentional_sleep",
            "unsafe_sleepiness",
          ],
        },
      ],
    },
    effects: {
      severity: "persistent_high_impact",
      safetyFlags: ["persistent_impact"],
    },
  },
];

export const QUIZ_STEP_COUNT = quizSteps.length;

export const quizQuestions: QuizQuestion[] =
  quizSteps.flatMap((step) => step.questions);

function getAnswerValues(
  value: string | string[] | undefined,
): string[] {
  if (Array.isArray(value)) return value;

  if (typeof value === "string" && value.length > 0) {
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

  const hasMatchingValue = condition.values.some((value) =>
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
 * Xóa câu trả lời thuộc nhánh đã bị ẩn
 * sau khi người dùng thay đổi lựa chọn.
 *
 * Nhờ vậy quiz/page.tsx không cần giữ danh sách
 * branch key viết tay.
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

      return;
    }

    if (
      !question.allowOther ||
      !question.otherAnswerKey
    ) {
      return;
    }

    const selectedValues = getAnswerValues(
      nextAnswers[question.id],
    );

    const otherValue =
      question.otherOptionValue ?? OTHER_VALUE;

    if (!selectedValues.includes(otherValue)) {
      delete nextAnswers[question.otherAnswerKey];
    }
  });

  return nextAnswers;
}