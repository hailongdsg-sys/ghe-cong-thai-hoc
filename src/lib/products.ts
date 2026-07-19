export type ProductCategory = "office" | "executive" | "gaming" | "student";

export type LocalizedText = {
  vi: string;
  en: string;
};

export type Product = {
  slug: string;
  category: ProductCategory;
  featured: boolean;
  priceFromVnd: number;
  illustration: "aurora" | "zenith" | "momentum" | "harmony" | "junior" | "titan";
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  benefits: { vi: string[]; en: string[] };
  specs: {
    vi: Record<string, string>;
    en: Record<string, string>;
  };
};

export const products: Product[] = [
  {
    slug: "aurora-pro",
    category: "executive",
    featured: true,
    priceFromVnd: 18900000,
    illustration: "aurora",
    name: { vi: "Aurora Pro", en: "Aurora Pro" },
    tagline: {
      vi: "Da thật cao cấp, chuẩn công thái học điều hành",
      en: "Full-grain leather, executive-grade ergonomics",
    },
    description: {
      vi: "Aurora Pro là dòng ghế công thái học cao cấp dành cho phòng làm việc điều hành, kết hợp da thật cao cấp với hệ khung thép chịu lực và cơ chế ngả lưng đồng bộ, mang lại cảm giác ngồi sang trọng và bền bỉ theo thời gian.",
      en: "Aurora Pro is a premium executive ergonomic chair, pairing full-grain leather with a load-bearing steel frame and synchronized tilt mechanism for a luxurious, long-lasting seating experience.",
    },
    benefits: {
      vi: [
        "Tựa lưng S-line nâng đỡ toàn bộ cột sống",
        "Đệm mút lạnh mật độ cao, không xẹp lún",
        "Tay vịn 4D điều chỉnh theo mọi tư thế",
        "Cơ chế ngả lưng đồng bộ êm ái đến 135°",
      ],
      en: [
        "S-line backrest supports the entire spine",
        "High-density cold-cure foam that never sags",
        "4D armrests adjust to every posture",
        "Smooth synchronized tilt up to 135°",
      ],
    },
    specs: {
      vi: {
        "Chất liệu bọc": "Da thật cao cấp",
        "Khung ghế": "Thép hợp kim chịu lực",
        "Tải trọng tối đa": "150 kg",
        "Độ cao điều chỉnh": "45 – 53 cm",
        "Góc ngả lưng": "90° – 135°",
        "Bảo hành": "60 tháng khung, 12 tháng bọc đệm",
      },
      en: {
        Upholstery: "Full-grain leather",
        Frame: "Load-bearing alloy steel",
        "Max load": "150 kg",
        "Height range": "45 – 53 cm",
        "Recline angle": "90° – 135°",
        Warranty: "60 months frame, 12 months upholstery",
      },
    },
  },
  {
    slug: "zenith-mesh",
    category: "office",
    featured: true,
    priceFromVnd: 6490000,
    illustration: "zenith",
    name: { vi: "Zenith Mesh", en: "Zenith Mesh" },
    tagline: {
      vi: "Lưới thoáng khí, lý tưởng cho văn phòng",
      en: "Breathable mesh, built for the office",
    },
    description: {
      vi: "Zenith Mesh sở hữu tấm lưng lưới thoáng khí cao cấp, giúp lưu thông khí tốt trong suốt ngày làm việc, kết hợp tựa lưng điều chỉnh độ căng và đệm ngồi định hình theo dáng người.",
      en: "Zenith Mesh features a premium breathable mesh back for all-day airflow, paired with adjustable back tension and a body-contoured seat cushion.",
    },
    benefits: {
      vi: [
        "Lưới co giãn 4 chiều, thoáng khí tối đa",
        "Điều chỉnh độ căng lưng theo cân nặng",
        "Tựa đầu điều chỉnh độ cao và góc nghiêng",
        "Bánh xe êm ái, an toàn cho sàn gỗ",
      ],
      en: [
        "4-way stretch mesh for maximum breathability",
        "Back tension adjustable to your weight",
        "Headrest adjusts in height and angle",
        "Quiet casters, safe for wood flooring",
      ],
    },
    specs: {
      vi: {
        "Chất liệu bọc": "Lưới kỹ thuật cao cấp",
        "Khung ghế": "Thép sơn tĩnh điện",
        "Tải trọng tối đa": "120 kg",
        "Độ cao điều chỉnh": "44 – 52 cm",
        "Góc ngả lưng": "90° – 125°",
        "Bảo hành": "36 tháng khung, 12 tháng lưới",
      },
      en: {
        Upholstery: "Premium technical mesh",
        Frame: "Powder-coated steel",
        "Max load": "120 kg",
        "Height range": "44 – 52 cm",
        "Recline angle": "90° – 125°",
        Warranty: "36 months frame, 12 months mesh",
      },
    },
  },
  {
    slug: "momentum-x",
    category: "gaming",
    featured: true,
    priceFromVnd: 8990000,
    illustration: "momentum",
    name: { vi: "Momentum X", en: "Momentum X" },
    tagline: {
      vi: "Công thái học cho những phiên chơi/​làm việc dài",
      en: "Ergonomics for long gaming & work sessions",
    },
    description: {
      vi: "Momentum X được thiết kế cho các phiên chơi game hoặc làm việc kéo dài, với gối tựa cổ và thắt lưng rời có thể tháo lắp, cùng hệ khung thép gia cường chịu lực tốt.",
      en: "Momentum X is built for long gaming or work sessions, with removable neck and lumbar pillows and a reinforced steel frame for lasting support.",
    },
    benefits: {
      vi: [
        "Gối tựa cổ và thắt lưng rời, tháo lắp linh hoạt",
        "Khung thép gia cường, chịu lực vượt trội",
        "Tay vịn 4D êm ái, giảm mỏi cổ tay",
        "Bánh xe cao su cao cấp, di chuyển êm ái",
      ],
      en: [
        "Removable neck and lumbar pillows",
        "Reinforced steel frame with superior load capacity",
        "Cushioned 4D armrests reduce wrist strain",
        "Premium rubber casters glide smoothly",
      ],
    },
    specs: {
      vi: {
        "Chất liệu bọc": "Da PU cao cấp chống trầy",
        "Khung ghế": "Thép gia cường",
        "Tải trọng tối đa": "140 kg",
        "Độ cao điều chỉnh": "46 – 54 cm",
        "Góc ngả lưng": "90° – 165°",
        "Bảo hành": "36 tháng khung, 12 tháng bọc đệm",
      },
      en: {
        Upholstery: "Scratch-resistant premium PU leather",
        Frame: "Reinforced steel",
        "Max load": "140 kg",
        "Height range": "46 – 54 cm",
        "Recline angle": "90° – 165°",
        Warranty: "36 months frame, 12 months upholstery",
      },
    },
  },
  {
    slug: "harmony-lumbar",
    category: "office",
    featured: false,
    priceFromVnd: 4590000,
    illustration: "harmony",
    name: { vi: "Harmony Lumbar", en: "Harmony Lumbar" },
    tagline: {
      vi: "Tựa thắt lưng chủ động cho dân văn phòng",
      en: "Active lumbar support for office life",
    },
    description: {
      vi: "Harmony Lumbar tập trung vào hệ tựa thắt lưng chủ động có thể điều chỉnh độ lồi, giúp giảm áp lực vùng lưng dưới cho nhân viên văn phòng ngồi nhiều giờ liên tục.",
      en: "Harmony Lumbar centers on an active lumbar system with adjustable depth, easing lower-back pressure for office workers who sit for long stretches.",
    },
    benefits: {
      vi: [
        "Tựa thắt lưng chủ động, điều chỉnh độ lồi",
        "Đệm ngồi dày dặn, phân bổ áp lực đều",
        "Tay vịn 2D gập gọn tiết kiệm diện tích",
        "Thiết kế gọn nhẹ, phù hợp không gian nhỏ",
      ],
      en: [
        "Active lumbar support with adjustable depth",
        "Thick seat cushion for even pressure distribution",
        "Foldable 2D armrests save desk space",
        "Compact design fits smaller workspaces",
      ],
    },
    specs: {
      vi: {
        "Chất liệu bọc": "Vải dệt cao cấp",
        "Khung ghế": "Thép sơn tĩnh điện",
        "Tải trọng tối đa": "110 kg",
        "Độ cao điều chỉnh": "43 – 50 cm",
        "Góc ngả lưng": "90° – 120°",
        "Bảo hành": "24 tháng khung, 12 tháng vải bọc",
      },
      en: {
        Upholstery: "Premium woven fabric",
        Frame: "Powder-coated steel",
        "Max load": "110 kg",
        "Height range": "43 – 50 cm",
        "Recline angle": "90° – 120°",
        Warranty: "24 months frame, 12 months fabric",
      },
    },
  },
  {
    slug: "junior-study",
    category: "student",
    featured: false,
    priceFromVnd: 3290000,
    illustration: "junior",
    name: { vi: "Junior Study", en: "Junior Study" },
    tagline: {
      vi: "Đồng hành cùng tư thế ngồi học của con",
      en: "Supporting healthy posture for growing kids",
    },
    description: {
      vi: "Junior Study được thiết kế riêng cho học sinh, với chiều cao và độ sâu đệm ngồi có thể điều chỉnh linh hoạt theo từng giai đoạn phát triển, giúp hình thành thói quen ngồi học đúng tư thế từ nhỏ.",
      en: "Junior Study is designed specifically for students, with adjustable height and seat depth that grow with your child, helping build healthy sitting habits early.",
    },
    benefits: {
      vi: [
        "Điều chỉnh độ sâu đệm ngồi theo chiều cao",
        "Tựa lưng định hình cột sống đang phát triển",
        "Chất liệu an toàn, không mùi, dễ vệ sinh",
        "Màu sắc tươi sáng, thân thiện với trẻ nhỏ",
      ],
      en: [
        "Adjustable seat depth to match height",
        "Backrest shaped for a developing spine",
        "Safe, odor-free materials that are easy to clean",
        "Bright, kid-friendly color options",
      ],
    },
    specs: {
      vi: {
        "Chất liệu bọc": "Vải lưới an toàn cho trẻ em",
        "Khung ghế": "Thép sơn tĩnh điện",
        "Tải trọng tối đa": "80 kg",
        "Độ cao điều chỉnh": "38 – 46 cm",
        "Góc ngả lưng": "Cố định thẳng lưng",
        "Bảo hành": "24 tháng khung, 12 tháng vải bọc",
      },
      en: {
        Upholstery: "Child-safe mesh fabric",
        Frame: "Powder-coated steel",
        "Max load": "80 kg",
        "Height range": "38 – 46 cm",
        "Recline angle": "Fixed upright posture",
        Warranty: "24 months frame, 12 months fabric",
      },
    },
  },
  {
    slug: "titan-elite",
    category: "executive",
    featured: false,
    priceFromVnd: 24900000,
    illustration: "titan",
    name: { vi: "Titan Elite", en: "Titan Elite" },
    tagline: {
      vi: "Kích thước lớn, chịu lực vượt trội",
      en: "Big & tall, built for superior support",
    },
    description: {
      vi: "Titan Elite dành riêng cho người có vóc dáng lớn, với khung thép gia cường đặc biệt, đệm ngồi rộng rãi và hệ thống hỗ trợ thắt lưng mở rộng cho cảm giác ngồi vững chãi tuyệt đối.",
      en: "Titan Elite is built for larger frames, with a specially reinforced steel structure, an extra-wide seat cushion, and an extended lumbar support system for absolute stability.",
    },
    benefits: {
      vi: [
        "Khung thép gia cường đặc biệt, tải trọng lớn",
        "Đệm ngồi rộng rãi, thoải mái tối đa",
        "Hệ thống tựa lưng mở rộng hỗ trợ toàn diện",
        "Tay vịn gia cố chịu lực cao",
      ],
      en: [
        "Specially reinforced steel frame for heavy loads",
        "Extra-wide seat cushion for maximum comfort",
        "Extended backrest system for full support",
        "Reinforced high-capacity armrests",
      ],
    },
    specs: {
      vi: {
        "Chất liệu bọc": "Da thật cao cấp",
        "Khung ghế": "Thép gia cường đặc biệt",
        "Tải trọng tối đa": "180 kg",
        "Độ cao điều chỉnh": "47 – 55 cm",
        "Góc ngả lưng": "90° – 130°",
        "Bảo hành": "60 tháng khung, 12 tháng bọc đệm",
      },
      en: {
        Upholstery: "Full-grain leather",
        Frame: "Specially reinforced steel",
        "Max load": "180 kg",
        "Height range": "47 – 55 cm",
        "Recline angle": "90° – 130°",
        Warranty: "60 months frame, 12 months upholstery",
      },
    },
  },
];

export function getAllProducts() {
  return products;
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3) {
  const current = getProductBySlug(slug);
  if (!current) return [];
  return products
    .filter((p) => p.slug !== slug && p.category === current.category)
    .concat(products.filter((p) => p.slug !== slug && p.category !== current.category))
    .slice(0, limit);
}

export function formatVnd(amount: number, locale: string) {
  return new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount);
}
