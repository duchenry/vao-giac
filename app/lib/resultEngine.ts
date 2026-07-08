import type { QuizAnswers } from "./quizTypes";

export type SleepResult = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  chips: string[];
  soundPresetId: string;
  comboId: string;
};

function getArrayValue(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.length > 0) return [value];
  return [];
}

function getStringValue(value: string | string[] | undefined): string {
  if (typeof value === "string") return value;
  return "";
}

const sleepResults: Record<string, SleepResult> = {
  overthinking: {
    id: "overthinking",
    title: "Reset suy nghĩ",
    subtitle: "Đầu bạn đang chạy nhiều hơn cơ thể.",
    description:
      "Tối nay bạn không cần cố ép mình ngủ ngay. Điều cần làm là giúp đầu óc chậm lại, giảm bám vào suy nghĩ và chuyển sang một nền âm đều hơn.",
    chips: ["Brown noise", "Theta nhẹ", "Fade chậm", "Routine ngắn"],
    soundPresetId: "overthinking-reset",
    comboId: "overthinking-kit",
  },

  lightSleeper: {
    id: "lightSleeper",
    title: "Ngủ chập chờn",
    subtitle: "Bạn dễ bị kéo ra khỏi giấc ngủ.",
    description:
      "Vấn đề chính có thể không phải là thiếu cố gắng, mà là môi trường hoặc hệ thần kinh đang quá nhạy. Bạn cần một setup giúp giảm kích thích và giữ nền ngủ ổn định hơn.",
    chips: ["Brown noise dày", "Delta nhẹ", "Chặn kích thích", "Ổn định môi trường"],
    soundPresetId: "light-sleeper-shield",
    comboId: "light-sleeper-kit",
  },

  screenDownshift: {
    id: "screenDownshift",
    title: "Tắt kích thích",
    subtitle: "Não vẫn còn ở chế độ màn hình.",
    description:
      "Khi dùng điện thoại khuya, não dễ giữ trạng thái tỉnh. Bạn cần một bước chuyển nhẹ: giảm ánh sáng, giảm tương tác và dùng âm thanh đều để hạ nhịp dần.",
    chips: ["Pink noise", "528Hz rất nhẹ", "Downshift 7 phút", "Giảm ánh sáng"],
    soundPresetId: "screen-downshift",
    comboId: "screen-reset-kit",
  },

  bodyCalm: {
    id: "bodyCalm",
    title: "Dịu cơ thể",
    subtitle: "Cơ thể chưa thật sự chịu nghỉ.",
    description:
      "Nếu cơ thể bồn chồn hoặc căng, hãy ưu tiên làm dịu cảm giác vật lý trước. Một nền âm chậm, ít biến động và routine thả lỏng ngắn sẽ phù hợp hơn.",
    chips: ["Low hum", "Breathing pulse", "Dịu cơ thể", "Không melody"],
    soundPresetId: "body-calm",
    comboId: "body-calm-kit",
  },

  generalDownshift: {
    id: "generalDownshift",
    title: "Chậm lại",
    subtitle: "Bạn cần một bước chuyển mềm trước khi ngủ.",
    description:
      "Kết quả của bạn chưa nghiêng hẳn về một nhóm cụ thể. Tối nay, hãy bắt đầu bằng một phiên âm thanh ngắn, đều và nhẹ để đầu óc có thời gian chậm xuống.",
    chips: ["Brown noise", "Fade nhẹ", "Âm đều", "Không cần đăng ký"],
    soundPresetId: "general-downshift",
    comboId: "general-kit",
  },
};

export function getSleepResult(answers: QuizAnswers): SleepResult {
  const mainProblem = getArrayValue(answers.mainProblem);
  const sleepPattern = getStringValue(answers.sleepPattern);

  const score = {
    overthinking: 0,
    lightSleeper: 0,
    screenDownshift: 0,
    bodyCalm: 0,
    generalDownshift: 1,
  };

  if (mainProblem.includes("Suy nghĩ nhiều")) {
    score.overthinking += 3;
  }

  if (mainProblem.includes("Căng thẳng")) {
    score.overthinking += 2;
    score.bodyCalm += 1;
  }

  if (mainProblem.includes("Dùng điện thoại khuya")) {
    score.screenDownshift += 4;
  }

  if (mainProblem.includes("Nhạy tiếng ồn")) {
    score.lightSleeper += 3;
  }

  if (mainProblem.includes("Hay tỉnh lúc 2AM")) {
    score.lightSleeper += 3;
  }

  if (mainProblem.includes("Ngủ chập chờn")) {
    score.lightSleeper += 3;
  }

  if (mainProblem.includes("Bồn chồn cơ thể")) {
    score.bodyCalm += 4;
  }

  if (sleepPattern === "Khó vào giấc") {
    score.overthinking += 2;
    score.screenDownshift += 1;
  }

  if (
    sleepPattern === "Hay tỉnh giữa đêm" ||
    sleepPattern === "Tỉnh lúc 2–3AM" ||
    sleepPattern === "Dậy sớm rồi không ngủ lại được" ||
    sleepPattern === "Ngủ chập chờn"
  ) {
    score.lightSleeper += 2;
  }

  const resultId = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];

  return sleepResults[resultId] ?? sleepResults.generalDownshift;
}   