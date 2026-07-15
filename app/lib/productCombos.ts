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

export const productCombos: Record<string, ProductCombo> = {
  "overthinking-kit": {
    id: "overthinking-kit",
    title: "Bộ xả suy nghĩ trước khi ngủ",
    subtitle: "Dành cho người nằm xuống là đầu bắt đầu chạy.",
    description:
      "Những món này không phải để ép bạn ngủ ngay, mà để giúp đầu óc có chỗ hạ xuống trước khi vào giấc.",
    products: [
      {
        id: "bedside-notebook",
        title: "Sổ nhỏ đầu giường",
        tag: "Xả suy nghĩ",
        reason:
          "Dùng để ghi nhanh việc còn dang dở, thay vì giữ nó chạy trong đầu.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "warm-night-light",
        title: "Đèn ngủ ánh sáng ấm",
        tag: "Giảm kích thích",
        reason:
          "Ánh sáng ấm nhẹ giúp bạn tránh bật đèn mạnh hoặc nhìn điện thoại quá sáng.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "sleep-mask",
        title: "Bịt mắt ngủ mềm",
        tag: "Tối hơn",
        reason:
          "Giảm ánh sáng lọt vào mắt, đặc biệt nếu phòng có đèn hoặc màn hình thiết bị.",
        imageUrl: "/products/anhaff.jpg",
        affiliateUrl: "https://vao-giac.vercel.app",
      },
    ],
  },

  "light-sleeper-kit": {
    id: "light-sleeper-kit",
    title: "Bộ giảm kích thích khi ngủ chập chờn",
    subtitle: "Dành cho người dễ tỉnh vì tiếng động, ánh sáng hoặc môi trường.",
    description:
      "Mục tiêu là làm môi trường ngủ ổn định hơn, ít yếu tố bất ngờ kéo bạn tỉnh dậy.",
    products: [
      {
        id: "earplugs",
        title: "Nút tai giảm tiếng ồn",
        tag: "Ít bị tỉnh",
        reason:
          "Hữu ích nếu bạn dễ tỉnh vì tiếng xe, tiếng người nói hoặc âm thanh bất ngờ.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "sleep-mask-light",
        title: "Bịt mắt ngủ",
        tag: "Chặn ánh sáng",
        reason:
          "Phù hợp nếu bạn hay tỉnh vì ánh sáng phòng, đèn hành lang hoặc màn hình.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "door-gap-seal",
        title: "Miếng chặn khe cửa",
        tag: "Giảm nhiễu",
        reason:
          "Giúp giảm ánh sáng và tiếng động lọt vào từ bên ngoài phòng.",
        imageUrl: "/products/anhaff.jpg",
        affiliateUrl: "https://vao-giac.vercel.app",
      },
    ],
  },

  "screen-reset-kit": {
    id: "screen-reset-kit",
    title: "Bộ tắt kích thích sau khi dùng điện thoại",
    subtitle: "Dành cho người càng lướt càng tỉnh.",
    description:
      "Bộ này giúp bạn tạo một bước chuyển nhẹ từ màn hình sang trạng thái nghỉ.",
    products: [
      {
        id: "alarm-clock",
        title: "Đồng hồ báo thức riêng",
        tag: "Xa điện thoại",
        reason:
          "Giúp bạn không cần đặt điện thoại ngay cạnh giường chỉ để báo thức.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "warm-lamp-screen",
        title: "Đèn ngủ ánh sáng ấm",
        tag: "Dịu mắt",
        reason:
          "Dùng thay ánh sáng màn hình hoặc đèn trắng mạnh trước khi ngủ.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "phone-stand-away",
        title: "Giá để điện thoại xa giường",
        tag: "Bớt lướt",
        reason:
          "Tạo một khoảng cách vật lý nhỏ để giảm thói quen với tay lấy điện thoại.",
        imageUrl: "/products/anhaff.jpg",
        affiliateUrl: "https://vao-giac.vercel.app",
      },
    ],
  },

  "body-calm-kit": {
    id: "body-calm-kit",
    title: "Bộ dịu cơ thể trước khi ngủ",
    subtitle: "Dành cho người đầu muốn ngủ nhưng cơ thể vẫn bồn chồn.",
    description:
      "Tập trung vào cảm giác vật lý: thoải mái hơn, ít căng hơn, dễ nằm yên hơn.",
    products: [
      {
        id: "body-pillow",
        title: "Gối ôm mềm",
        tag: "Dễ thả lỏng",
        reason:
          "Có thể giúp cơ thể có điểm tựa, đặc biệt khi bạn khó nằm yên.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "neck-pillow",
        title: "Gối kê cổ",
        tag: "Đỡ căng",
        reason:
          "Phù hợp nếu bạn hay mỏi cổ, vai hoặc nằm không thoải mái.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "soft-blanket",
        title: "Chăn mỏng mềm",
        tag: "Cảm giác an toàn",
        reason:
          "Một lớp chăn nhẹ có thể giúp cơ thể dễ ổn định hơn khi nằm.",
        imageUrl: "/products/anhaff.jpg",
        affiliateUrl: "https://vao-giac.vercel.app",
      },
    ],
  },

  "general-kit": {
    id: "general-kit",
    title: "Bộ gợi ý nhẹ cho tối nay",
    subtitle: "Dành cho người chưa rõ mình khó ngủ vì điều gì.",
    description:
      "Bắt đầu bằng những món đơn giản, ít rủi ro, dễ thử để tạo môi trường ngủ dễ chịu hơn.",
    products: [
      {
        id: "basic-sleep-mask",
        title: "Bịt mắt ngủ mềm",
        tag: "Dễ thử",
        reason:
          "Một thay đổi nhỏ nhưng có thể giúp giảm ánh sáng gây nhiễu.",
        imageUrl: "/products/anhaff.jpg",
        affiliateUrl: "https://vao-giac.vercel.app",
      },
      {
        id: "basic-notebook",
        title: "Sổ nhỏ đầu giường",
        tag: "Ghi ra",
        reason:
          "Dùng khi bạn không rõ vì sao khó ngủ nhưng đầu vẫn còn nhiều thứ.",
        imageUrl: null,
        affiliateUrl: "#",
      },
      {
        id: "basic-warm-light",
        title: "Đèn ngủ ấm",
        tag: "Dịu hơn",
        reason:
          "Giúp buổi tối bớt gắt hơn so với ánh sáng trắng hoặc màn hình.",
        imageUrl: "/products/anhaff.jpg",
        affiliateUrl: "https://vao-giac.vercel.app",
      },
    ],
  },
};

export function getProductCombo(comboId: string): ProductCombo {
  return productCombos[comboId] ?? productCombos["general-kit"];
}