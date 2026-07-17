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
  guidance: string;
  icon: QuizIconName;
  accent: QuizAccent;
  defaultSessionId: GuidedSessionId;
  defaultComboId: string;
};

export type SafetyNotice = {
  title: string;
  description: string;
  urgent?: boolean;
};

export const sleepProfiles: Record<
  SleepProfileId,
  SleepProfile
> = {
  mind_active: {
    id: "mind_active",
    title: "Đầu óc chưa nghỉ",
    summary:
      "Bạn đã nằm xuống nhưng dòng suy nghĩ vẫn chưa chậm lại.",
    description:
      "Câu trả lời cho thấy phần khó nhất của bạn nằm ở lúc chuyển từ suy nghĩ sang nghỉ ngơi. Đầu óc có thể vẫn đang nhớ việc, lập kế hoạch hoặc lo rằng mình sẽ không ngủ được.",
    guidance:
      "Tối nay, mục tiêu không phải ép bản thân ngủ ngay mà là giúp đầu óc có một điểm dừng nhẹ nhàng.",
    icon: "brain",
    accent: "violet",
    defaultSessionId: "session-1",
    defaultComboId: "overthinking-kit",
  },

  body_tension: {
    id: "body_tension",
    title: "Cơ thể còn căng",
    summary:
      "Đầu muốn nghỉ nhưng cơ thể vẫn chưa thật sự thả lỏng.",
    description:
      "Câu trả lời cho thấy cảm giác căng, bồn chồn hoặc khó nằm yên đang nổi bật hơn dòng suy nghĩ. Đây là trạng thái cơ thể chưa chuyển hẳn sang chế độ nghỉ.",
    guidance:
      "Phiên phù hợp nên đưa sự chú ý trở lại cơ thể và giúp từng vùng căng được dịu xuống từ từ.",
    icon: "body",
    accent: "violet",
    defaultSessionId: "session-2",
    defaultComboId: "body-calm-kit",
  },

  fragmented_sleep: {
    id: "fragmented_sleep",
    title: "Ngủ chập chờn",
    summary:
      "Bạn ngủ được nhưng giấc ngủ dễ bị ngắt quãng.",
    description:
      "Dấu hiệu nổi bật là bạn hay tỉnh nhiều lần hoặc cảm thấy giấc ngủ không liền mạch. Tiếng động, ánh sáng, nhiệt độ hoặc những thay đổi nhỏ quanh mình cũng có thể làm bạn tỉnh.",
    guidance:
      "Tối nay, phiên nghe sẽ ưu tiên sự ổn định và hạn chế tạo thêm kích thích khi bạn đang ngủ dở.",
    icon: "sleep-waves",
    accent: "sky",
    defaultSessionId: "session-3",
    defaultComboId: "light-sleeper-kit",
  },

  early_return: {
    id: "early_return",
    title: "Tỉnh khó ngủ lại",
    summary:
      "Sau khi tỉnh, bạn mất khá lâu để quay lại giấc ngủ.",
    description:
      "Khó khăn chính không nằm ở lúc bắt đầu đêm mà ở lúc bạn tỉnh giữa chừng hoặc quá sớm. Khi đó, đầu óc có thể hoạt động trở lại và khiến bạn càng nằm càng tỉnh.",
    guidance:
      "Phiên nghe nên đủ nhẹ để giúp bạn quay lại trạng thái nghỉ mà không làm đầu óc tỉnh thêm.",
    icon: "return-arrow",
    accent: "sky",
    defaultSessionId: "session-3",
    defaultComboId: "light-sleeper-kit",
  },

  circadian: {
    id: "circadian",
    title: "Lệch nhịp ngủ",
    summary:
      "Giờ cơ thể muốn ngủ chưa khớp với lịch sống hiện tại.",
    description:
      "Bạn có thể ngủ dễ hơn khi được ngủ theo giờ tự nhiên của mình, nhưng thời điểm đó lại quá muộn, quá sớm hoặc thay đổi nhiều so với lịch học và làm việc.",
    guidance:
      "Phiên nghe có thể hỗ trợ bạn dịu xuống tối nay, nhưng thay đổi giờ ngủ đều đặn mới là phần quan trọng hơn về lâu dài.",
    icon: "clock",
    accent: "sky",
    defaultSessionId: "session-1",
    defaultComboId: "general-kit",
  },

  insufficient: {
    id: "insufficient",
    title: "Ngủ chưa đủ",
    summary:
      "Khoảng thời gian bạn dành cho giấc ngủ đang ít hơn nhu cầu nghỉ ngơi.",
    description:
      "Điểm nổi bật không hẳn là bạn không thể ngủ. Công việc, điện thoại, lịch sinh hoạt hoặc việc chăm sóc người thân đang để lại quá ít thời gian cho một đêm ngủ trọn vẹn.",
    guidance:
      "Phiên nghe có thể giúp phần thời gian còn lại dễ chịu hơn, nhưng không thể thay thế số giờ ngủ mà cơ thể đang thiếu.",
    icon: "hourglass",
    accent: "violet",
    defaultSessionId: "session-2",
    defaultComboId: "general-kit",
  },

  nonrestorative: {
    id: "nonrestorative",
    title: "Ngủ dậy vẫn mệt",
    summary:
      "Bạn đã ngủ nhưng cảm giác hồi phục vẫn chưa theo kịp.",
    description:
      "Bạn có vẻ đã dành tương đối đủ thời gian cho giấc ngủ nhưng sáng dậy vẫn mệt, đầu nặng hoặc khó tập trung. Nhiều yếu tố khác nhau có thể tạo ra cảm giác này nên quiz không kết luận nguyên nhân.",
    guidance:
      "Phiên nghe chỉ hỗ trợ thư giãn. Nếu cảm giác mệt hoặc buồn ngủ ban ngày lặp lại thường xuyên, bạn nên chú ý thêm các khuyến nghị an toàn trong kết quả.",
    icon: "battery",
    accent: "sky",
    defaultSessionId: "session-2",
    defaultComboId: "general-kit",
  },
};

export const secondaryTagLabels: Record<
  SecondaryTag,
  string
> = {
  rumination:
    "Đầu vẫn tiếp tục suy nghĩ",
  worry_stress:
    "Lo về một việc chưa xong",
  sleep_anxiety:
    "Càng cố ngủ càng tỉnh",
  physical_tension:
    "Cơ thể khó thả lỏng",
  phone_delay:
    "Điện thoại làm giờ ngủ muộn hơn",
  environment:
    "Dễ bị ảnh hưởng bởi môi trường",
  physical_discomfort:
    "Có cảm giác khó chịu trong cơ thể",
  dream_related:
    "Giấc mơ làm giấc ngủ kém yên",
  work_study:
    "Lịch làm việc hoặc học tập",
  caregiving:
    "Việc chăm sóc người thân",
  shift_work:
    "Giờ ngủ thay đổi theo ca",
  social_jetlag:
    "Cuối tuần lệch nhiều so với ngày thường",
};

export const severityDescriptions: Record<
  SleepSeverityLabel,
  string
> = {
  occasional:
    "Dấu hiệu này hiện xuất hiện thỉnh thoảng.",

  frequent:
    "Dấu hiệu này đang lặp lại khá thường xuyên.",

  persistent_high_impact:
    "Tình trạng đã kéo dài và ảnh hưởng rõ đến ban ngày.",
};

export const safetyNotices: Record<
  SafetyFlag,
  SafetyNotice
> = {
  safety_driving: {
    title:
      "Ưu tiên an toàn khi buồn ngủ",
    description:
      "Nếu đang buồn ngủ, bạn không nên lái xe hoặc tiếp tục một việc có thể gây nguy hiểm. Hãy dừng lại và nghỉ ở nơi an toàn.",
    urgent: true,
  },

  breathing_screen: {
    title:
      "Có dấu hiệu hô hấp cần chú ý",
    description:
      "Ngáy to, ngừng thở, nghẹt thở hoặc giật mình để hít sâu là những điều phiên thư giãn không thể đánh giá. Bạn nên cân nhắc trao đổi với bác sĩ hoặc cơ sở chuyên về giấc ngủ.",
  },

  hypersomnolence_screen: {
    title:
      "Buồn ngủ ban ngày cần được chú ý",
    description:
      "Ngủ gục ngoài ý muốn hoặc có cơn buồn ngủ ập đến dù đã dành đủ thời gian ngủ là dấu hiệu nên được đánh giá thêm.",
  },

  movement_screen: {
    title:
      "Cảm giác ở chân cần được kiểm tra thêm",
    description:
      "Nếu chân khó chịu khi nằm yên, đỡ khi cử động và thường nặng hơn về tối, đây có thể không chỉ là căng cơ thông thường.",
  },

  parasomnia_screen: {
    title:
      "Giữ môi trường ngủ an toàn",
    description:
      "Mộng du, đấm đá hoặc hành động mạnh theo giấc mơ có thể gây chấn thương. Hãy làm khu vực ngủ an toàn hơn và cân nhắc trao đổi với chuyên gia.",
  },

  cataplexy_screen: {
    title:
      "Dấu hiệu này cần được đánh giá thêm",
    description:
      "Cơ thể yếu đi đột ngột khi cười hoặc xúc động, đặc biệt khi đi cùng cơn buồn ngủ, là dấu hiệu quiz không thể giải thích đầy đủ.",
  },

  persistent_impact: {
    title:
      "Tình trạng đã kéo dài",
    description:
      "Vì vấn đề đã lặp lại thường xuyên, kéo dài và ảnh hưởng rõ đến ban ngày, bạn nên cân nhắc trao đổi với bác sĩ hoặc chuyên gia về giấc ngủ.",
  },

  low_sleep_high_energy: {
    title:
      "Thay đổi năng lượng cần được chú ý",
    description:
      "Nếu bạn ngủ rất ít trong nhiều ngày nhưng vẫn nhiều năng lượng, hoạt động hoặc nói nhanh hơn rõ rệt, hãy cân nhắc trao đổi sớm với chuyên gia y tế.",
  },
};

export const safetyFlagPriority: SafetyFlag[] = [
  "safety_driving",
  "breathing_screen",
  "hypersomnolence_screen",
  "cataplexy_screen",
  "parasomnia_screen",
  "movement_screen",
  "low_sleep_high_energy",
  "persistent_impact",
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