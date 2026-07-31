export type ProductItem = {
  id: string;
  title: string;
  tag: string;
  reason: string;
  imageUrl?: string | null;
  affiliateUrl: string;
};

export type ProductCombo = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  products: ProductItem[];
};

/**
 * Sáu combo đầu tiên được dùng trên trang kết quả và thay đổi
 * theo yếu tố bên ngoài mà người dùng đã chọn trong quiz.
 *
 * Ba combo cuối được dùng cố định trên ba trang /nghe tương ứng.
 *
 * Điền link affiliate và ảnh thật trước khi mở bán. Link trống
 * được UI hiển thị là "Sắp cập nhật" và không điều hướng.
 */
export const productCombos: Record<
  string,
  ProductCombo
> = {
  "light-support-kit": {
    id: "light-support-kit",
    title: "Gợi ý giảm ánh sáng khi ngủ",
    subtitle:
      "Dành cho không gian còn đèn hoặc ánh sáng lọt vào.",
    description:
      "Chỉ cần chọn món phù hợp với nguồn sáng thực tế trong phòng; bạn không nhất thiết phải mua toàn bộ.",
    products: [
      {
        id: "sleep-mask",
        title: "Bịt mắt ngủ mềm",
        tag: "Chặn ánh sáng",
        reason:
          "Hữu ích khi bạn không thể làm tối hoàn toàn căn phòng.",
        imageUrl: "https://image.vaogiac.com/bit-mat.jpg",
        affiliateUrl: "https://s.shopee.vn/4AymLr1G17",
      },
      {
        id: "warm-night-light",
        title: "Đèn ngủ ánh sáng ấm",
        tag: "Ánh sáng dịu",
        reason:
          "Dùng thay đèn trắng mạnh khi bạn vẫn cần ánh sáng vào buổi tối.",
        imageUrl: "https://image.vaogiac.com/den-ngu.jpg",
        affiliateUrl: "https://s.shopee.vn/5q70Kzf0Qp",
      },
    ],
  },

  "noise-support-kit": {
    id: "noise-support-kit",
    title: "Gợi ý giảm tiếng ồn khi ngủ",
    subtitle:
      "Dành cho người dễ bị tiếng xe, tiếng nói hoặc âm thanh bất ngờ làm phiền.",
    description:
      "Ưu tiên xử lý đúng nguồn tiếng ồn thay vì mua nhiều món cùng lúc.",
    products: [
      {
        id: "earplugs",
        title: "Nút tai giảm tiếng ồn",
        tag: "Giảm nhiễu",
        reason:
          "Phù hợp khi tiếng ồn bên ngoài là yếu tố bạn khó kiểm soát.",
        imageUrl: "https://image.vaogiac.com/nut-tai.jpg",
        affiliateUrl: "https://s.shopee.vn/20uHm1tR45",
      },
      {
        id: "door-gap-seal",
        title: "Miếng chặn khe cửa",
        tag: "Giảm lọt âm",
        reason:
          "Có thể hỗ trợ nếu tiếng động và ánh sáng chủ yếu lọt qua khe cửa.",
        imageUrl: "https://image.vaogiac.com/nep-mut.jpg",
        affiliateUrl: "https://s.shopee.vn/1gHRNZPr1c",
      },
    ],
  },

  "cool-sleep-kit": {
    id: "cool-sleep-kit",
    title: "Gợi ý cho phòng ngủ nóng hoặc bí",
    subtitle:
      "Dành cho lúc nhiệt độ và cảm giác bí làm bạn khó chịu.",
    description:
      "Bắt đầu bằng thông gió và điều chỉnh nhiệt độ; sản phẩm chỉ là phần hỗ trợ thêm.",
    products: [
      {
        id: "quiet-fan",
        title: "Quạt vận hành êm",
        tag: "Thông thoáng",
        reason:
          "Tạo luồng khí dễ chịu hơn mà hạn chế thêm tiếng động lớn.",
        imageUrl: "https://image.vaogiac.com/quat-tich-dien.jpg",
        affiliateUrl: "https://s.shopee.vn/4AymMFN7J9",
      },
      {
        id: "breathable-pillowcase",
        title: "Vỏ gối thoáng khí",
        tag: "Bớt bí",
        reason:
          "Phù hợp nếu vùng đầu và cổ thường nóng khi nằm.",
        imageUrl: "https://image.vaogiac.com/vo-goi.jpg",
        affiliateUrl: "https://s.shopee.vn/1Vy1BPhowM",
      },
    ],
  },

  "comfort-support-kit": {
    id: "comfort-support-kit",
    title: "Gợi ý cải thiện cảm giác khi nằm",
    subtitle:
      "Dành cho người thấy gối hoặc tư thế nằm chưa thoải mái.",
    description:
      "Không có một loại gối phù hợp với tất cả mọi người. Hãy ưu tiên tư thế ngủ và cảm giác thực tế của bạn.",
    products: [
      {
        id: "neck-pillow",
        title: "Gối kê cổ phù hợp tư thế ngủ",
        tag: "Điểm tựa",
        reason:
          "Có thể hữu ích khi gối hiện tại khiến cổ hoặc vai không thoải mái.",
        imageUrl: "https://image.vaogiac.com/goi-chu-u.jpg",
        affiliateUrl: "https://s.shopee.vn/1gHRQ5EOiU",
      },
      {
        id: "body-pillow",
        title: "Gối ôm mềm",
        tag: "Ổn định tư thế",
        reason:
          "Tạo thêm điểm tựa nếu bạn khó tìm được tư thế nằm dễ chịu.",
        imageUrl: "https://image.vaogiac.com/goi-om.jpg",
        affiliateUrl: "https://s.shopee.vn/7ps4lUQ9Zu",
      },
    ],
  },

  "screen-reset-kit": {
    id: "screen-reset-kit",
    title: "Gợi ý tạo khoảng cách với điện thoại",
    subtitle:
      "Dành cho người thường cầm điện thoại sát giờ ngủ.",
    description:
      "Mục tiêu là giảm lý do phải để điện thoại ngay cạnh giường, không phải cấm bạn sử dụng thiết bị.",
    products: [
      {
        id: "alarm-clock",
        title: "Đồng hồ báo thức riêng",
        tag: "Xa điện thoại",
        reason:
          "Giúp bạn không cần đặt điện thoại cạnh giường chỉ để báo thức.",
        imageUrl: "https://image.vaogiac.com/dong-ho.jpg",
        affiliateUrl: "https://s.shopee.vn/9V0IiHsM1G",
      },
      {
        id: "phone-stand-away",
        title: "Giá để điện thoại xa giường",
        tag: "Tạo khoảng cách",
        reason:
          "Một thay đổi vật lý nhỏ giúp giảm thói quen với tay lấy điện thoại.",
        imageUrl: "https://image.vaogiac.com/gia-do-dt.jpg",
        affiliateUrl: "https://s.shopee.vn/2g9yZs8tCI",
      },
    ],
  },

  "general-kit": {
    id: "general-kit",
    title: "Một vài gợi ý đơn giản cho tối nay",
    subtitle:
      "Dành cho lúc chưa có một yếu tố môi trường nổi bật.",
    description:
      "Hãy bắt đầu bằng thay đổi nhỏ, dễ thử. Bạn không cần mua sản phẩm nếu không thấy có nhu cầu rõ ràng.",
    products: [
      {
        id: "bedside-notebook",
        title: "Sổ nhỏ đầu giường",
        tag: "Ghi ra",
        reason:
          "Dùng để ghi nhanh điều còn dang dở thay vì tiếp tục giữ trong đầu.",
        imageUrl: "https://image.vaogiac.com/so-tay.jpg",
        affiliateUrl: "https://s.shopee.vn/2qTOlHeV4g",
      },
      {
        id: "basic-warm-light",
        title: "Đèn ngủ ánh sáng ấm",
        tag: "Dịu hơn",
        reason:
          "Một lựa chọn nhẹ hơn khi bạn vẫn cần ánh sáng vào buổi tối.",
        imageUrl: "https://image.vaogiac.com/den-ngu.jpg",
        affiliateUrl: "https://s.shopee.vn/5q70Kzf0Qp",
      },
    ],
  },

  /**
   * Combo cố định cho /nghe/dau-oc-cham-lai.
   */
  "mind-active-kit": {
    id: "mind-active-kit",
    title: "Gợi ý cho lúc đầu óc còn bận rộn",
    subtitle:
      "Hai lựa chọn đơn giản giúp giảm những việc bạn phải giữ trong đầu khi đã nằm xuống.",
    description:
      "Sản phẩm chỉ hỗ trợ tạo một khoảng chuyển nhẹ trước khi nghỉ; không phải cách điều trị mất ngủ.",
    products: [
      {
        id: "listen-bedside-notebook",
        title: "Sổ nhỏ đầu giường",
        tag: "Ghi ra",
        reason:
          "Dùng để ghi nhanh việc còn dang dở thay vì tiếp tục giữ mọi thứ trong đầu.",
        imageUrl: "https://image.vaogiac.com/so-tay.jpg",
        affiliateUrl: "https://s.shopee.vn/2qTOlHeV4g",
      },
      {
        id: "listen-alarm-clock",
        title: "Đồng hồ báo thức riêng",
        tag: "Để điện thoại xa hơn",
        reason:
          "Giúp bạn không cần đặt điện thoại cạnh giường chỉ để xem giờ hoặc đặt báo thức.",
        imageUrl: "https://image.vaogiac.com/dong-ho.jpg",
        affiliateUrl: "https://s.shopee.vn/9V0IiHsM1G",
      },
    ],
  },

  /**
   * Combo cố định cho /nghe/co-the-tha-long.
   */
  "body-tension-kit": {
    id: "body-tension-kit",
    title: "Gợi ý để tư thế nằm dễ chịu hơn",
    subtitle:
      "Dành cho lúc cơ thể cần thêm điểm tựa hoặc cảm giác thoáng hơn khi nằm.",
    description:
      "Hãy chọn theo tư thế và cảm giác thực tế của bạn; không có một sản phẩm phù hợp với tất cả mọi người.",
    products: [
      {
        id: "listen-support-pillow",
        title: "Gối tạo thêm điểm tựa",
        tag: "Tư thế dễ chịu hơn",
        reason:
          "Có thể dùng để kê tay, chân hoặc tạo thêm điểm tựa khi bạn thường xuyên phải đổi tư thế.",
        imageUrl: "https://image.vaogiac.com/goi-chu-u.jpg",
        affiliateUrl: "https://s.shopee.vn/1gHRQ5EOiU",
      },
      {
        id: "listen-breathable-pillowcase",
        title: "Vỏ gối mềm, thoáng khí",
        tag: "Bớt nóng và bí",
        reason:
          "Phù hợp khi vùng đầu, cổ hoặc mặt thường nóng và khó chịu lúc nằm.",
        imageUrl: "https://image.vaogiac.com/vo-goi.jpg",
        affiliateUrl: "https://s.shopee.vn/1Vy1BPhowM",
      },
    ],
  },

  /**
   * Combo cố định cho /nghe/ngu-lai.
   */
  "early-return-kit": {
    id: "early-return-kit",
    title: "Gợi ý hạn chế tỉnh hẳn giữa đêm",
    subtitle:
      "Dành cho lúc bạn cần ánh sáng vừa đủ hoặc muốn giữ không gian tối để tiếp tục nghỉ.",
    description:
      "Mục tiêu là hạn chế những kích thích không cần thiết sau khi tỉnh giấc, không phải ép cơ thể phải ngủ lại.",
    products: [
      {
        id: "listen-motion-night-light",
        title: "Đèn ngủ ánh sáng ấm",
        tag: "Không phải bật đèn lớn",
        reason:
          "Cung cấp vừa đủ ánh sáng khi bạn cần rời giường mà không phải bật đèn phòng quá sáng.",
        imageUrl: "https://image.vaogiac.com/den-ngu.jpg",
        affiliateUrl: "https://s.shopee.vn/5q70Kzf0Qp",
      },
      {
        id: "listen-soft-sleep-mask",
        title: "Bịt mắt ngủ mềm",
        tag: "Giữ không gian tối",
        reason:
          "Hữu ích khi ánh sáng ngoài phòng hoặc ánh sáng buổi sớm làm bạn khó trở lại trạng thái nghỉ.",
        imageUrl: "https://image.vaogiac.com/bit-mat.jpg",
        affiliateUrl: "https://s.shopee.vn/4AymLr1G17",
      },
    ],
  },
};

export function getProductCombo(
  comboId: string,
): ProductCombo {
  return (
    productCombos[comboId] ??
    productCombos["general-kit"]
  );
}