import type { GuidedSessionId } from "./guidedSessions";
import type {
  QuizAccent,
  QuizIconName,
  SafetyFlag,
  SecondaryTag,
  SleepProfileId,
  SleepSeverityLabel,
} from "./quizTypes";

export type SleepProfile = {
  id: SleepProfileId;
  title: string;
  summary: string;
  description: string;
  confirmedReason: string;
  goalPhrase: string;
  guidance: string;
  icon: QuizIconName;
  accent: QuizAccent;
  defaultSessionId: GuidedSessionId;
};

export type SafetyNotice = {
  title: string;
  description: string;
  urgent?: boolean;
};

/**
 * Ba kết quả tương ứng trực tiếp với ba phiên nghe.
 * Nội dung mô tả mục tiêu hỗ trợ, không chẩn đoán nguyên nhân y khoa.
 */
export const sleepProfiles: Record<
  SleepProfileId,
  SleepProfile
> = {
  mind_active: {
    id: "mind_active",
    title: "Để đầu óc chậm lại",
    summary:
      "Phiên nghe dành cho lúc bạn đã nằm xuống nhưng suy nghĩ vẫn tiếp tục.",
    description:
      "Bạn có thể vẫn đang nhớ việc, lên kế hoạch hoặc nghĩ lại những điều đã xảy ra. Phiên này tạo một điểm chuyển nhẹ từ suy nghĩ sang nghỉ ngơi.",
    confirmedReason:
      "Bạn vừa muốn đầu óc chậm lại, vừa cho biết mình thường lo, suy nghĩ hoặc lên kế hoạch khi nằm xuống.",
    goalPhrase:
      "giúp dòng suy nghĩ chậm lại",
    guidance:
      "Đừng cố ép mình phải ngủ ngay. Hãy nghe với âm lượng vừa đủ và để sự chú ý đi theo lời dẫn.",
    icon: "brain",
    accent: "violet",
    defaultSessionId: "session-1",
  },

  body_tension: {
    id: "body_tension",
    title: "Để cơ thể thả lỏng",
    summary:
      "Phiên nghe dành cho lúc bạn muốn nghỉ nhưng cơ thể vẫn còn căng.",
    description:
      "Vai, hàm hoặc toàn thân có thể vẫn giữ căng thẳng sau một ngày dài. Phiên này đưa sự chú ý trở lại cơ thể và giúp từng vùng dịu xuống từ từ.",
    confirmedReason:
      "Bạn vừa muốn cơ thể thả lỏng, vừa nhận thấy vai, hàm hoặc toàn thân vẫn căng khi nằm nghỉ.",
    goalPhrase:
      "giúp cơ thể bớt căng và dễ thả lỏng hơn",
    guidance:
      "Nằm ở tư thế thoải mái, không cần điều khiển hơi thở quá mức và chỉ làm theo phần nào khiến bạn dễ chịu.",
    icon: "body",
    accent: "violet",
    defaultSessionId: "session-2",
  },

  early_return: {
    id: "early_return",
    title: "Để bình tĩnh và ngủ lại",
    summary:
      "Phiên nghe dành cho lúc bạn đã tỉnh và khó quay lại giấc ngủ.",
    description:
      "Sau khi tỉnh, việc nhìn giờ hoặc lo rằng ngày mai sẽ mệt có thể khiến bạn càng tỉnh. Phiên này giúp bạn trở lại trạng thái nghỉ mà không tạo thêm kích thích.",
    confirmedReason:
      "Bạn vừa muốn ngủ lại sau khi tỉnh, vừa cho biết mình thường tỉnh trong đêm rồi khó quay lại giấc ngủ.",
    goalPhrase:
      "bình tĩnh lại và quay về trạng thái nghỉ",
    guidance:
      "Nếu có thể, tránh nhìn đồng hồ và giữ màn hình tối. Hãy nghe ở âm lượng nhỏ để không làm đầu óc tỉnh thêm.",
    icon: "return-arrow",
    accent: "sky",
    defaultSessionId: "session-3",
  },
};

export const secondaryTagLabels: Record<
  SecondaryTag,
  string
> = {
  environment_light:
    "Ánh sáng ảnh hưởng đến không gian ngủ",
  environment_noise:
    "Tiếng ồn ảnh hưởng đến không gian ngủ",
  environment_temperature:
    "Phòng ngủ nóng hoặc bí",
  physical_discomfort:
    "Gối hoặc tư thế nằm chưa thoải mái",
  phone_delay:
    "Điện thoại kéo dài thời gian tỉnh táo",
  no_clear_support_need:
    "Chưa có một yếu tố môi trường rõ ràng",
};

export const severityDescriptions: Record<
  SleepSeverityLabel,
  string
> = {
  low_impact:
    "Tình trạng hiện chưa ảnh hưởng nhiều đến sinh hoạt ban ngày.",
  noticeable_impact:
    "Giấc ngủ đang ảnh hưởng khá rõ đến tập trung, tâm trạng hoặc hiệu suất ban ngày.",
  safety_attention:
    "Câu trả lời có dấu hiệu buồn ngủ ban ngày cần được chú ý thêm về an toàn.",
};

export const safetyNotices: Record<
  SafetyFlag,
  SafetyNotice
> = {
  safety_driving: {
    title:
      "Không tiếp tục lái xe khi đang buồn ngủ",
    description:
      "Nếu buồn ngủ khi lái xe hoặc vận hành thiết bị, hãy dừng ở nơi an toàn. Audio thư giãn không phải giải pháp để duy trì tỉnh táo.",
    urgent: true,
  },

  hypersomnolence_screen: {
    title:
      "Buồn ngủ ngoài ý muốn cần được chú ý",
    description:
      "Nếu việc ngủ gục hoặc buồn ngủ ban ngày lặp lại, bạn nên trao đổi với bác sĩ hoặc chuyên gia về giấc ngủ.",
  },

  breathing_screen: {
    title:
      "Dấu hiệu hô hấp khi ngủ cần được kiểm tra thêm",
    description:
      "Ngáy to thường xuyên, ngừng thở, nghẹt thở hoặc giật mình hít sâu là những điều audio thư giãn không thể đánh giá. Bạn nên cân nhắc trao đổi với chuyên gia y tế.",
  },

  movement_screen: {
    title:
      "Cảm giác ở chân cần được kiểm tra thêm",
    description:
      "Nếu chân khó chịu khi nằm yên, đỡ khi cử động và thường rõ hơn về tối, đây có thể không chỉ là căng cơ thông thường.",
  },

  parasomnia_screen: {
    title: "Ưu tiên an toàn khi ngủ",
    description:
      "Đi lại, đấm đá hoặc hành động mạnh khi ngủ có thể gây chấn thương. Hãy làm khu vực ngủ an toàn hơn và cân nhắc trao đổi với chuyên gia.",
  },

  low_sleep_high_energy: {
    title:
      "Thay đổi năng lượng cần được chú ý",
    description:
      "Nếu bạn ngủ rất ít trong nhiều ngày nhưng vẫn nhiều năng lượng hoặc hoạt động khác thường, hãy cân nhắc trao đổi sớm với chuyên gia y tế.",
  },
};

export const safetyFlagPriority: SafetyFlag[] = [
  "safety_driving",
  "hypersomnolence_screen",
  "breathing_screen",
  "parasomnia_screen",
  "movement_screen",
  "low_sleep_high_energy",
];

export function getSleepProfile(
  profileId: SleepProfileId,
): SleepProfile {
  return sleepProfiles[profileId];
}

export function getSecondaryTagLabel(
  tag: SecondaryTag,
): string {
  return secondaryTagLabels[tag];
}

export function getSafetyNotice(
  flag: SafetyFlag,
): SafetyNotice {
  return safetyNotices[flag];
}
