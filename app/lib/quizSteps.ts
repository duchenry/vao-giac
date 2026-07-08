import type { QuizStep } from "./quizTypes";

export const OTHER_OPTION = "Khác";

export const quizSteps: QuizStep[] = [
  {
    id: "mainProblem",
    stepLabel: "Bước 1 / 2",
    progress: 35,

    title: "Vấn đề chính của bạn tối nay là gì?",
    description: "Chọn tất cả điều phù hợp. Bạn có thể chọn nhiều hơn một.",

    type: "multi",
    accent: "violet",

    options: [
      "Suy nghĩ nhiều",
      "Hay tỉnh lúc 2AM",
      "Dùng điện thoại khuya",
      "Nhạy tiếng ồn",
      "Căng thẳng",
      "Ngủ chập chờn",
      "Bồn chồn cơ thể",
      OTHER_OPTION,
    ],

    allowOther: true,
    otherOptionLabel: OTHER_OPTION,
    otherAnswerKey: "mainProblemOther",
    otherLabel: "Mô tả ngắn vấn đề của bạn",
    otherHint:
      "Ví dụ: “khó ngủ vì đau lưng”, “ngủ muộn do làm việc”, “nằm xuống là hồi hộp”.",
    otherPlaceholder: "Viết trong một câu ngắn...",
    otherMaxLength: 120,
  },

  {
    id: "sleepPattern",
    stepLabel: "Bước 2 / 2",
    progress: 70,

    title: "Bạn thường bị khó ngủ ở đoạn nào?",
    description: "Chọn một đáp án gần đúng nhất với trải nghiệm của bạn.",

    type: "single",
    accent: "sky",

    options: [
      "Khó vào giấc",
      "Hay tỉnh giữa đêm",
      "Tỉnh lúc 2–3AM",
      "Dậy sớm rồi không ngủ lại được",
      "Ngủ chập chờn",
      "Không rõ",
    ],
  },
];