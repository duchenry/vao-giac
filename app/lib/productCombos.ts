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
 * Điền link Shopee affiliate và ảnh thật trước khi launch.
 * Link trống sẽ được UI hiển thị như một gợi ý chưa mở bán, không điều hướng.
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
        imageUrl: null,
        affiliateUrl: "",
      },
      {
        id: "warm-night-light",
        title: "Đèn ngủ ánh sáng ấm",
        tag: "Ánh sáng dịu",
        reason:
          "Dùng thay đèn trắng mạnh khi bạn vẫn cần ánh sáng vào buổi tối.",
        imageUrl: null,
        affiliateUrl: "",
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
        imageUrl: null,
        affiliateUrl: "",
      },
      {
        id: "door-gap-seal",
        title: "Miếng chặn khe cửa",
        tag: "Giảm lọt âm",
        reason:
          "Có thể hỗ trợ nếu tiếng động và ánh sáng chủ yếu lọt qua khe cửa.",
        imageUrl: null,
        affiliateUrl: "",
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
        imageUrl: null,
        affiliateUrl: "",
      },
      {
        id: "breathable-pillowcase",
        title: "Vỏ gối thoáng khí",
        tag: "Bớt bí",
        reason:
          "Phù hợp nếu vùng đầu và cổ thường nóng khi nằm.",
        imageUrl: null,
        affiliateUrl: "",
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
        imageUrl: null,
        affiliateUrl: "",
      },
      {
        id: "body-pillow",
        title: "Gối ôm mềm",
        tag: "Ổn định tư thế",
        reason:
          "Tạo thêm điểm tựa nếu bạn khó tìm được tư thế nằm dễ chịu.",
        imageUrl: null,
        affiliateUrl: "",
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
        imageUrl: null,
        affiliateUrl: "",
      },
      {
        id: "phone-stand-away",
        title: "Giá để điện thoại xa giường",
        tag: "Tạo khoảng cách",
        reason:
          "Một thay đổi vật lý nhỏ giúp giảm thói quen với tay lấy điện thoại.",
        imageUrl: null,
        affiliateUrl: "",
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
        imageUrl: null,
        affiliateUrl: "",
      },
      {
        id: "basic-warm-light",
        title: "Đèn ngủ ánh sáng ấm",
        tag: "Dịu hơn",
        reason:
          "Một lựa chọn nhẹ hơn khi bạn vẫn cần ánh sáng vào buổi tối.",
        imageUrl: null,
        affiliateUrl: "",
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
