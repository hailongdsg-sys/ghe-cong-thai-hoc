export type ProductCategory = "ergonomic" | "swivel" | "executive";

export type LocalizedText = {
  vi: string;
  en: string;
};

export type Product = {
  slug: string;
  category: ProductCategory;
  featured: boolean;
  priceFromVnd: number;
  image: string;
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
    "slug": "ghe-cong-thai-hoc-gle27",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3520000,
    "image": "/products/ghe-cong-thai-hoc-gle27.jpg",
    "name": {
      "vi": "Ghế công thái học GLE27",
      "en": "GLE27 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học cao cấp đệm tựa khung nhựa căng vải lưới được thiết kế để tối ưu tư thế ngồi.",
      "en": "A premium ergonomic chair with a mesh-covered plastic frame and backrest, designed to optimize..."
    },
    "description": {
      "vi": "Ghế công thái học cao cấp đệm tựa khung nhựa căng vải lưới được thiết kế để tối ưu tư thế ngồi. Sản phẩm kết hợp kiểu dáng hiện đại với công năng ergonomic, phù hợp cho lãnh đạo, quản lý và nhân sự văn phòng.",
      "en": "A premium ergonomic chair with a mesh-covered plastic frame and backrest, designed to optimize sitting posture. It combines a modern silhouette with genuine ergonomic function, making it ideal for executives, managers, and office staff alike."
    },
    "benefits": {
      "vi": [
        "Tựa đầu 4D điều chỉnh đa hướng hỗ trợ vùng cổ và vai gáy",
        "Tay ghế 3D với mặt tay PU mềm mại",
        "Tựa lưng có khả năng điều chỉnh độ nghiêng và ngả hãm nhiều góc độ",
        "Hệ thống hỗ trợ vùng thắt lưng điều chỉnh chiều cao linh hoạt",
        "Gác chân tiện lợi cho thư giãn",
        "Chất liệu lưới thoáng mát, chân hợp kim nhôm cao cấp"
      ],
      "en": [
        "4D headrest with multi-directional adjustment supporting the neck and shoulder area",
        "3D armrests with a soft, cushioned PU surface",
        "Backrest with adjustable recline and multi-position tilt lock",
        "Height-adjustable lumbar support system for flexible fit",
        "Convenient footrest for relaxation breaks",
        "Breathable mesh upholstery with premium aluminum alloy legs"
      ]
    },
    "specs": {
      "vi": {
        "Kiểu dáng": "Ghế công thái học cao cấp",
        "Kích thước": "W700 x D720–1465 x H1190–1310 mm",
        "Dung sai": "± 15 mm",
        "Chất liệu": "Lưới, nhựa, PU, hợp kim nhôm",
        "Màu sắc": "Đen",
        "Xuất xứ": "Hàng nhập khẩu",
        "Thương hiệu": "The One"
      },
      "en": {
        "Style": "Premium ergonomic chair",
        "Dimensions": "W700 x D720-1465 x H1190-1310 mm",
        "Tolerance": "± 15 mm",
        "Material": "Mesh, plastic, PU, aluminum alloy",
        "Color": "Black",
        "Origin": "Imported",
        "Brand": "The One"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-erd886",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3100000,
    "image": "/products/ghe-cong-thai-hoc-erd886.jpg",
    "name": {
      "vi": "Ghế công thái học ERD886",
      "en": "ERD886 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học ERD886 là lựa chọn sáng giá cho dân văn phòng hiện đại.",
      "en": "The ERD886 ergonomic chair is a standout choice for the modern office professional."
    },
    "description": {
      "vi": "Ghế công thái học ERD886 là lựa chọn sáng giá cho dân văn phòng hiện đại. Sản phẩm kết hợp thiết kế hiện đại với tính năng thông minh và mức giá hợp lý. Với tựa lưng công thái học hỗ trợ cột sống, ghế giúp duy trì tư thế ngồi đúng chuẩn, giảm áp lực lên cột sống. Chất liệu lưới thoáng khí cao cấp đảm bảo thoải mái khi làm việc lâu.",
      "en": "The ERD886 ergonomic chair is a standout choice for the modern office professional. It pairs contemporary styling with smart features at an accessible price point. Its ergonomic backrest supports the spine, helping maintain correct sitting posture and reducing pressure on the back, while the premium breathable mesh keeps you comfortable through long working hours."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic thông minh hỗ trợ tư thế ngồi khoa học",
        "Giảm tình trạng đau lưng, mỏi vai gáy khi làm việc lâu",
        "Chất liệu lưới thoáng khí, tạo cảm giác thoải mái suốt ngày",
        "Khung và chân ghế bền bỉ, an toàn khi sử dụng",
        "Phù hợp cho văn phòng, làm việc tại nhà hoặc học tập"
      ],
      "en": [
        "Smart ergonomic design supporting a scientifically correct sitting posture",
        "Reduces back pain and shoulder/neck fatigue during long working hours",
        "Breathable mesh material for all-day comfort",
        "Durable, safe frame and chair legs",
        "Suitable for office use, working from home, or studying"
      ]
    },
    "specs": {
      "vi": {
        "Kiểu dáng": "Ghế Ergonomic thông minh",
        "Tựa & đệm": "Lưới thoáng khí, chống tích nhiệt",
        "Khung tựa": "Nhựa cao cấp",
        "Tay ghế": "Nhựa",
        "Chân ghế": "Sắt mạ inox",
        "Màu sắc": "Nhựa đen hoặc nhựa xám",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Style": "Smart ergonomic chair",
        "Backrest & cushioning": "Breathable, heat-dissipating mesh",
        "Backrest frame": "Premium plastic",
        "Armrests": "Plastic",
        "Legs": "Chrome-plated steel",
        "Color": "Black plastic or grey plastic",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle25",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 4740000,
    "image": "/products/ghe-cong-thai-hoc-gle25.jpg",
    "name": {
      "vi": "Ghế công thái học GLE25",
      "en": "GLE25 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE25 kết hợp thiết kế hiện đại với cơ chế điều chỉnh linh hoạt cho không gian...",
      "en": "The GLE25 ergonomic chair combines modern design with a versatile adjustment mechanism for..."
    },
    "description": {
      "vi": "Ghế công thái học GLE25 kết hợp thiết kế hiện đại với cơ chế điều chỉnh linh hoạt cho không gian văn phòng chuyên nghiệp. Tựa lưng ngả được nhiều góc độ, vừa hỗ trợ tư thế làm việc tập trung vừa mang lại chế độ nghỉ ngơi thư giãn trong khi vẫn giữ đúng đường cong cột sống. Ghế có tựa đầu 3D hỗ trợ vùng cổ và tay vịn 4D điều chỉnh đa hướng. Mặt ngồi trượt được để phù hợp nhiều vóc dáng, kèm gác chân cho thời gian nghỉ. Chân ghế thép mạ chrome-niken tạo độ bền và ổn định.",
      "en": "The GLE25 ergonomic chair combines modern design with a versatile adjustment mechanism for professional office spaces. Its multi-angle reclining backrest supports focused work while offering a relaxing recline mode, all while maintaining the natural curve of the spine. The chair features a 3D headrest supporting the neck and 4D multi-directional armrests. The sliding seat accommodates different body types, complemented by a footrest for rest periods. Chrome-nickel plated steel legs deliver durability and stability."
    },
    "benefits": {
      "vi": [
        "Tựa lưng ngả nhiều góc độ, điều chỉnh được lực cản",
        "Tựa đầu 3D cho phép điều chỉnh nhiều vị trí khác nhau",
        "Tay vịn 4D điều chỉnh đa hướng, bọc PU",
        "Mặt ngồi trượt điều chỉnh độ sâu",
        "Tích hợp cơ chế gác chân",
        "Chân ghế thép mạ Cr-Ni",
        "Đệm lưng và mặt ngồi bọc lưới"
      ],
      "en": [
        "Multi-angle reclining backrest with adjustable resistance",
        "3D headrest adjustable to multiple positions",
        "4D multi-directional armrests with PU padding",
        "Sliding seat with adjustable depth",
        "Integrated footrest mechanism",
        "Chrome-nickel (Cr-Ni) plated steel legs",
        "Mesh-upholstered backrest and seat cushion"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "W645 x D1120–1380 x H1150–1205 mm",
        "Dung sai": "±15 mm",
        "Chất liệu": "Đệm lưới, chân thép mạ chrome",
        "Thương hiệu": "The One",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Dimensions": "W645 x D1120-1380 x H1150-1205 mm",
        "Tolerance": "±15 mm",
        "Material": "Mesh cushioning, chrome-plated steel legs",
        "Brand": "The One",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a548",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3318000,
    "image": "/products/ghe-cong-thai-hoc-a548.webp",
    "name": {
      "vi": "Ghế công thái học A548",
      "en": "A548 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học A548 được thiết kế để giải quyết vấn đề tư thế và sức khỏe của người làm việc văn...",
      "en": "The A548 ergonomic chair is designed to address posture and health concerns for office..."
    },
    "description": {
      "vi": "Ghế công thái học A548 được thiết kế để giải quyết vấn đề tư thế và sức khỏe của người làm việc văn phòng. Tựa lưng chia 3 khối mô phỏng cấu trúc cột sống, hỗ trợ vùng thắt lưng-eo-vai. Khung ghế từ nhựa nguyên sinh cao cấp, bọc vải lưới lõi thủy tinh bền chắc, thoáng khí tuyệt đối.",
      "en": "The A548 ergonomic chair is designed to address posture and health concerns for office professionals. Its three-section backrest mirrors the natural structure of the spine, supporting the lumbar, waist, and shoulder areas. The frame is made from premium virgin plastic, upholstered in durable, fully breathable fiberglass-core mesh fabric."
    },
    "benefits": {
      "vi": [
        "Tựa lưng ngả linh hoạt, điều chỉnh nhiều góc độ",
        "Đệm ghế rộng thích ứng mọi vóc dáng, giảm áp lực đùi",
        "Tay ghế điều chỉnh nâng hạ linh hoạt",
        "Bánh xe PU xoay 360°, di chuyển mềm mại",
        "Móc treo áo tiện lợi phía sau",
        "Thiết kế màu trắng phối xanh/hồng pastel hiện đại"
      ],
      "en": [
        "Flexible reclining backrest with multiple angle adjustments",
        "Wide seat cushion that adapts to all body types, reducing thigh pressure",
        "Adjustable armrests with flexible height positioning",
        "360° swiveling PU casters for smooth, quiet movement",
        "Convenient rear coat hook",
        "Modern white design paired with pastel blue/pink accents"
      ]
    },
    "specs": {
      "vi": {
        "Kiểu dáng": "Công thái học 3 khối lưng",
        "Thương hiệu": "DSGGROUP",
        "Bảo hành": "24 tháng",
        "Chất liệu khung": "Nhựa nguyên sinh cao cấp",
        "Chất liệu bọc": "Vải lưới lõi thủy tinh",
        "Chân": "Thép mạ sáng bóng"
      },
      "en": {
        "Style": "Three-section backrest ergonomic chair",
        "Brand": "DSGGROUP",
        "Warranty": "24 months",
        "Frame material": "Premium virgin plastic",
        "Upholstery material": "Fiberglass-core mesh fabric",
        "Legs": "Polished steel"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a229",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3090000,
    "image": "/products/ghe-cong-thai-hoc-a229.jpg",
    "name": {
      "vi": "Ghế công thái học A229",
      "en": "A229 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học A229 là một sản phẩm văn phòng hiện đại được thiết kế đặc biệt để bảo vệ sức khỏe...",
      "en": "The A229 ergonomic chair is a modern office product specially designed to protect the health of..."
    },
    "description": {
      "vi": "Ghế công thái học A229 là một sản phẩm văn phòng hiện đại được thiết kế đặc biệt để bảo vệ sức khỏe người dùng làm việc nhiều giờ. Sản phẩm tích hợp nhiều tính năng chức năng như tựa đầu 2D điều chỉnh, tựa lưng theo độ cong cột sống, tay vịn 3D, và khả năng điều chỉnh chiều cao linh hoạt. Thiết kế hiện đại với gam màu đen trung tính phù hợp với nhiều phong cách decor văn phòng.",
      "en": "The A229 ergonomic chair is a modern office product specially designed to protect the health of users who work long hours. It integrates multiple functional features such as an adjustable 2D headrest, a spine-curve-following backrest, 3D armrests, and flexible height adjustment. Its modern design in a neutral black tone suits a wide range of office decor styles."
    },
    "benefits": {
      "vi": [
        "Tựa đầu 2D điều chỉnh giảm áp lực cổ và gáy",
        "Tựa lưng theo độ cong cột sống, phòng tránh bệnh thoát vị đĩa đệm",
        "Tay vịn 3D mềm mại, dễ điều chỉnh",
        "Ngả lưng linh hoạt với khóa cố định tư thế",
        "Cần gạt hơi bền bỉ, điều chỉnh độ cao mượt mà",
        "Móc treo áo sau tựa đầu tiện lợi"
      ],
      "en": [
        "Adjustable 2D headrest reducing pressure on the neck and nape",
        "Backrest that follows the spine's natural curve, helping prevent herniated discs",
        "Soft, easily adjustable 3D armrests",
        "Flexible recline with a position-locking mechanism",
        "Durable gas lift for smooth height adjustment",
        "Convenient coat hook behind the headrest"
      ]
    },
    "specs": {
      "vi": {
        "Kiểu dáng": "Ghế xoay văn phòng công thái học",
        "Chất liệu khung": "Nhựa",
        "Chất liệu lưng": "Vải lưới thoáng khí",
        "Chất liệu đệm": "Mút bọc vải",
        "Chân": "Mạ chrome",
        "Bánh xe": "PU",
        "Tính năng": "Ngả lưng, tựa đầu 2D, tay vịn 3D",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Style": "Ergonomic office swivel chair",
        "Frame material": "Plastic",
        "Backrest material": "Breathable mesh fabric",
        "Cushion material": "Fabric-covered foam",
        "Legs": "Chrome-plated",
        "Casters": "PU",
        "Features": "Recline, 2D headrest, 3D armrests",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gl361",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2700000,
    "image": "/products/ghe-cong-thai-hoc-gl361.jpg",
    "name": {
      "vi": "Ghế công thái học GL361",
      "en": "GL361 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GL361 là một giải pháp làm việc hiện đại với kiểu dáng đẹp mắt, hiện đại và tích...",
      "en": "The GL361 ergonomic chair is a modern work solution with an attractive, contemporary silhouette and..."
    },
    "description": {
      "vi": "Ghế công thái học GL361 là một giải pháp làm việc hiện đại với kiểu dáng đẹp mắt, hiện đại và tích hợp nhiều tính năng ưu việt. Thiết kế theo nguyên lý ergonomics, nó giúp giảm các vấn đề sức khỏe liên quan đến công việc văn phòng lâu dài, đặc biệt phù hợp với nhân viên IT và thiết kế.",
      "en": "The GL361 ergonomic chair is a modern work solution with an attractive, contemporary silhouette and a wealth of premium features. Designed according to ergonomic principles, it helps reduce health issues associated with prolonged office work, making it especially suitable for IT and design professionals."
    },
    "benefits": {
      "vi": [
        "Tựa lưng ngả hãm nhiều góc với khả năng điều chỉnh linh hoạt",
        "Tựa đầu 3D điều chỉnh đa vị trí",
        "Tay ghế 3D có lớp phủ PU mềm mại",
        "Bánh xe di chuyển tích hợp trong chân ghế",
        "Lưng bọc vải lưới thông thoáng, hạn chế tích nhiệt"
      ],
      "en": [
        "Multi-angle reclining backrest with flexible locking adjustment",
        "3D headrest adjustable to multiple positions",
        "3D armrests with a soft PU coating",
        "Casters integrated into the chair base for smooth movement",
        "Breathable mesh backrest that limits heat buildup"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "690 x 710–1030 x 1175–1330 mm (±15 mm)",
        "Chất liệu khung": "Nhựa cao cấp bọc lưới",
        "Chất liệu đệm": "Mút bọc vải êm",
        "Tay ghế": "PU mềm",
        "Chân ghế": "Thép mạ",
        "Màu sắc": "Nhựa đen hoặc nhựa ghi"
      },
      "en": {
        "Dimensions": "690 x 710-1030 x 1175-1330 mm (±15 mm)",
        "Frame material": "Premium mesh-covered plastic",
        "Cushion material": "Soft fabric-covered foam",
        "Armrests": "Soft PU",
        "Legs": "Plated steel",
        "Color": "Black plastic or grey plastic"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle24",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 4910000,
    "image": "/products/ghe-cong-thai-hoc-gle24.jpg",
    "name": {
      "vi": "Ghế công thái học GLE24",
      "en": "GLE24 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Chiếc ghế văn phòng công thái học GLE24 được thiết kế để bảo vệ sức khỏe người dùng với nhiều tính...",
      "en": "The GLE24 ergonomic office chair is designed to protect user health with a wide range of flexible..."
    },
    "description": {
      "vi": "Chiếc ghế văn phòng công thái học GLE24 được thiết kế để bảo vệ sức khỏe người dùng với nhiều tính năng điều chỉnh linh hoạt. Sản phẩm kết hợp chất liệu cao cấp, kiểu dáng hiện đại và khả năng tùy chỉnh đa dạng, phù hợp cho môi trường làm việc chuyên nghiệp.",
      "en": "The GLE24 ergonomic office chair is designed to protect user health with a wide range of flexible adjustments. It combines premium materials, a modern silhouette, and diverse customization options, ideal for professional working environments."
    },
    "benefits": {
      "vi": [
        "Tựa lưng ngả hãm nhiều góc với eo tựa điều chỉnh (chiều cao, chiều sâu, góc độ)",
        "Tựa đầu 3D tùy chỉnh đa vị trí, giảm mỏi cổ",
        "Tay ghế 4D PU mềm, xoay 360°",
        "Đệm điều chỉnh chiều sâu",
        "Cơ cấu bát điều chỉnh tay gạt hai bên, đàn hồi êm ái",
        "Gác chân tiện lợi, chắc chắn",
        "Lưng lưới thông thoáng, thấm hút mồ hôi"
      ],
      "en": [
        "Multi-angle reclining backrest with adjustable lumbar support (height, depth, angle)",
        "Customizable 3D headrest with multiple positions, reducing neck fatigue",
        "4D PU-padded armrests with 360° rotation",
        "Adjustable seat depth",
        "Dual-side tilt-tension adjustment mechanism with smooth, cushioned response",
        "Sturdy, convenient footrest",
        "Breathable, sweat-wicking mesh backrest"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "630 x 665–1310 x 1175–1300 mm (±15 mm)",
        "Chân ghế": "Hợp kim nhôm",
        "Bộ phần lưng": "Nhựa + vải lưới",
        "Tay ghế": "PU mềm"
      },
      "en": {
        "Dimensions": "630 x 665-1310 x 1175-1300 mm (±15 mm)",
        "Legs": "Aluminum alloy",
        "Backrest components": "Plastic + mesh fabric",
        "Armrests": "Soft PU"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle17",
    "category": "ergonomic",
    "featured": true,
    "priceFromVnd": 11520000,
    "image": "/products/ghe-cong-thai-hoc-gle17.jpg",
    "name": {
      "vi": "Ghế công thái học GLE17",
      "en": "GLE17 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Chiếc ghế này kết hợp kiểu dáng đẹp mắt và vô cùng bền bỉ theo thời gian với thiết kế ergonomic.",
      "en": "This chair combines an attractive silhouette with outstanding long-term durability through its..."
    },
    "description": {
      "vi": "Chiếc ghế này kết hợp kiểu dáng đẹp mắt và vô cùng bền bỉ theo thời gian với thiết kế ergonomic. Lưng ghế được thiết kế theo độ cong của cột sống, giúp hạn chế các tình trạng như đau lưng hay thoát vị đĩa đệm.",
      "en": "This chair combines an attractive silhouette with outstanding long-term durability through its ergonomic design. The backrest follows the natural curve of the spine, helping reduce issues such as back pain and herniated discs."
    },
    "benefits": {
      "vi": [
        "Lưng ghế theo độ cong cột sống (giảm đau lưng)",
        "Tựa đầu 3D điều chỉnh chiều cao linh hoạt",
        "Tay ghế 5D (trượt trước-sau, xoay, nâng-hạ)",
        "Đệm ghế điều chỉnh được",
        "Xoay 360° với bánh xe di chuyển",
        "Gác chân tiện nghỉ ngơi",
        "Chịu lực 150kg"
      ],
      "en": [
        "Backrest follows the spine's natural curve (reduces back pain)",
        "3D headrest with flexible height adjustment",
        "5D armrests (forward-backward slide, rotation, height adjustment)",
        "Adjustable seat cushion",
        "360° rotation with casters",
        "Footrest for relaxation",
        "150 kg load capacity"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "690 × 690-1480 × 1195-1315 mm (±20mm)",
        "Khung": "Nhựa + hợp kim nhôm",
        "Lưng & Đệm": "Bọc lưới",
        "Tay ghế": "Nhựa PU êm",
        "Piston": "BIFMA, 150kg",
        "Màu sắc": "Ghi",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Dimensions": "690 x 690-1480 x 1195-1315 mm (±20mm)",
        "Frame": "Plastic + aluminum alloy",
        "Backrest & cushion": "Mesh upholstery",
        "Armrests": "Soft PU plastic",
        "Piston": "BIFMA certified, 150kg",
        "Color": "Grey",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle23",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3230000,
    "image": "/products/ghe-cong-thai-hoc-gle23.jpg",
    "name": {
      "vi": "Ghế công thái học GLE23",
      "en": "GLE23 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE23 là một giải pháp nội thất văn phòng cao cấp từ thương hiệu The One, được...",
      "en": "The GLE23 ergonomic chair is a premium office furniture solution from The One, designed to optimize..."
    },
    "description": {
      "vi": "Ghế công thái học GLE23 là một giải pháp nội thất văn phòng cao cấp từ thương hiệu The One, được thiết kế để tối ưu hóa sự thoải mái và hỗ trợ cơ thể trong suốt thời gian làm việc. Sản phẩm nổi bật với khả năng điều chỉnh đa chiều và chất liệu cao cấp.",
      "en": "The GLE23 ergonomic chair is a premium office furniture solution from The One, designed to optimize comfort and body support throughout the workday. It stands out with multi-directional adjustability and premium materials."
    },
    "benefits": {
      "vi": [
        "Tựa lưng cong theo cột sống: ôm sát đường cong cột sống, giảm áp lực vùng thắt lưng",
        "Tựa đầu điều chỉnh 2D: nâng đỡ cổ và đầu, giảm căng thẳng vùng vai gáy",
        "Tay vịn 4D linh hoạt: điều chỉnh lên xuống, xoay trái phải, tiến lùi",
        "Đệm ngồi êm ái, thoáng khí: chất liệu cao cấp với độ đàn hồi tốt",
        "Di chuyển linh hoạt: chân hình ngôi sao 5 cánh với bánh xe",
        "Điều chỉnh chiều sâu đệm ngồi: phù hợp với vóc dáng đa dạng"
      ],
      "en": [
        "Spine-curved backrest: hugs the natural curve of the spine, reducing lumbar pressure",
        "2D adjustable headrest: supports the neck and head, easing shoulder and neck tension",
        "Flexible 4D armrests: adjust up/down, rotate left/right, and slide forward/backward",
        "Comfortable, breathable seat cushion: premium material with excellent resilience",
        "Flexible mobility: five-star base with casters",
        "Adjustable seat depth: suits a wide range of body types"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "Rộng 630 x Sâu 575-1295 x Cao 1180-1240 mm",
        "Dung sai kích thước": "± 15 mm",
        "Khung": "Nhựa",
        "Đệm": "Vải lưới cao cấp",
        "Tay vịn": "Nhựa ốp PU mềm",
        "Chân": "Hợp kim nhôm",
        "Màu sắc": "Nhựa đen, nhựa ghi",
        "Thương hiệu": "The One",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Dimensions": "Width 630 x Depth 575-1295 x Height 1180-1240 mm",
        "Dimensional tolerance": "± 15 mm",
        "Frame": "Plastic",
        "Cushioning": "Premium mesh fabric",
        "Armrests": "Plastic with soft PU cover",
        "Legs": "Aluminum alloy",
        "Color": "Black plastic, grey plastic",
        "Brand": "The One",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle22",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 5190000,
    "image": "/products/ghe-cong-thai-hoc-gle22.jpg",
    "name": {
      "vi": "Ghế công thái học GLE22",
      "en": "GLE22 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE22 thuộc thương hiệu The One, có chiều cao điều chỉnh được, tay ghế 4D, và tựa...",
      "en": "The GLE22 ergonomic chair from The One features adjustable height, 4D armrests, and a 3D headrest."
    },
    "description": {
      "vi": "Ghế công thái học GLE22 thuộc thương hiệu The One, có chiều cao điều chỉnh được, tay ghế 4D, và tựa đầu 3D. Lưng ghế bọc lưới theo đường cong tự nhiên của cột sống giúp giảm áp lực lên vai và cổ. Đệm ngồi điều chỉnh chiều sâu, chân hợp kim nhôm chắc chắn cùng bánh xe di chuyển êm ái.",
      "en": "The GLE22 ergonomic chair from The One features adjustable height, 4D armrests, and a 3D headrest. Its mesh backrest follows the spine's natural curve, easing pressure on the shoulders and neck. The seat cushion adjusts for depth, and it sits on a sturdy aluminum alloy base with smooth-rolling casters."
    },
    "benefits": {
      "vi": [
        "Điều chỉnh chiều cao bằng cần gạt dễ dàng",
        "Tay ghế 4D điều chỉnh, xoay 360 độ, đệm PU mềm",
        "Tựa đầu 3D tùy chỉnh vị trí linh hoạt",
        "Lưng lưới thoáng khí, thấm hút mồ hôi tốt",
        "Đệm ngồi điều chỉnh chiều sâu",
        "Ngả lưng nhiều góc độ, khóa cố định tư thế",
        "Chân hợp kim nhôm chống oxy hóa, bánh xe bền bỉ"
      ],
      "en": [
        "Easy height adjustment via lever",
        "4D armrests with 360° rotation and soft PU padding",
        "Flexibly customizable 3D headrest",
        "Breathable mesh backrest with good sweat-wicking",
        "Adjustable seat depth",
        "Multi-angle recline with position lock",
        "Corrosion-resistant aluminum alloy legs, durable casters"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "Rộng 640 x Sâu 615-1320 x Cao 1155-1320 mm",
        "Dung sai": "±15 mm",
        "Khung": "Nhựa",
        "Lưng ghế": "Vải lưới",
        "Chân": "Hợp kim nhôm",
        "Thương hiệu": "The One",
        "Bảo hành": "12 tháng",
        "Xuất xứ": "Hàng nhập khẩu"
      },
      "en": {
        "Dimensions": "Width 640 x Depth 615-1320 x Height 1155-1320 mm",
        "Tolerance": "±15 mm",
        "Frame": "Plastic",
        "Backrest": "Mesh fabric",
        "Legs": "Aluminum alloy",
        "Brand": "The One",
        "Warranty": "12 months",
        "Origin": "Imported"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle21",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3700000,
    "image": "/products/ghe-cong-thai-hoc-gle21.jpg",
    "name": {
      "vi": "Ghế công thái học GLE21",
      "en": "GLE21 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE21 là mẫu ghế văn phòng nhập khẩu được thiết kế theo tiêu chuẩn ergonomics.",
      "en": "The GLE21 ergonomic chair is an imported office chair designed to ergonomic standards."
    },
    "description": {
      "vi": "Ghế công thái học GLE21 là mẫu ghế văn phòng nhập khẩu được thiết kế theo tiêu chuẩn ergonomics. Sản phẩm tích hợp tựa ghế ngả hãm nhiều góc độ, tay vịn 4D điều chỉnh, tựa đầu 4D tùy chỉnh, và cơ cấu để chân tiện lợi. Chân hợp kim nhôm với bánh xe giúp di chuyển dễ dàng. Được sản xuất bởi thương hiệu The One, sản phẩm có bảo hành 12 tháng.",
      "en": "The GLE21 ergonomic chair is an imported office chair designed to ergonomic standards. It features a multi-angle reclining backrest, adjustable 4D armrests, a customizable 4D headrest, and a convenient footrest mechanism. Aluminum alloy legs with casters allow effortless mobility. Manufactured under The One brand, it comes with a 12-month warranty."
    },
    "benefits": {
      "vi": [
        "Thiết kế chuẩn ergonomics bảo vệ sức khỏe",
        "Tựa ghế ngả hãm đa góc độ",
        "Tay vịn 4D với mặt tay bằng PU mềm",
        "Tựa đầu 4D tùy chỉnh nhiều vị trí",
        "Đệm ngồi điều chỉnh độ sâu linh hoạt",
        "Vải lưới thấm hút mồ hôi, thoáng mát",
        "Chân hợp kim nhôm chống oxy hóa",
        "Bánh xe chắc chắn, giảm tiếng ồn"
      ],
      "en": [
        "Ergonomically standard design that protects your health",
        "Multi-angle reclining backrest with lock",
        "4D armrests with soft PU surface",
        "Customizable 4D headrest with multiple positions",
        "Flexible seat depth adjustment",
        "Sweat-wicking, breathable mesh fabric",
        "Corrosion-resistant aluminum alloy legs",
        "Sturdy, low-noise casters"
      ]
    },
    "specs": {
      "vi": {
        "Kiểu dáng": "Ghế văn phòng ergonomics",
        "Chất liệu khung": "Nhựa",
        "Chất liệu tựa/đệm": "Lưới",
        "Chất liệu chân": "Hợp kim nhôm",
        "Rộng": "635 mm",
        "Sâu": "680-1490 mm",
        "Cao": "1175-1300 mm",
        "Màu sắc": "Đen hoặc Ghi",
        "Thương hiệu": "The One",
        "Bảo hành": "12 tháng",
        "Xuất xứ": "Nhập khẩu"
      },
      "en": {
        "Style": "Ergonomic office chair",
        "Frame material": "Plastic",
        "Backrest/cushion material": "Mesh",
        "Leg material": "Aluminum alloy",
        "Width": "635 mm",
        "Depth": "680-1490 mm",
        "Height": "1175-1300 mm",
        "Color": "Black or Grey",
        "Brand": "The One",
        "Warranty": "12 months",
        "Origin": "Imported"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle20",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3660000,
    "image": "/products/ghe-cong-thai-hoc-gle20.jpg",
    "name": {
      "vi": "Ghế công thái học GLE20",
      "en": "GLE20 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE20 được thiết kế để bảo vệ sức khỏe người dùng và phòng tránh các vấn đề văn...",
      "en": "The GLE20 ergonomic chair is designed to protect user health and help prevent common office..."
    },
    "description": {
      "vi": "Ghế công thái học GLE20 được thiết kế để bảo vệ sức khỏe người dùng và phòng tránh các vấn đề văn phòng thường gặp như thoát vị đĩa đệm và đau lưng. Ghế có tựa lưng cong hỗ trợ cột sống, tựa đầu điều chỉnh 2D, và tay vịn 4D linh hoạt. Đệm ngồi điều chỉnh chiều sâu bằng tay gạt, đặt trên chân hợp kim nhôm 5 cánh với bánh xe giảm tiếng ồn.",
      "en": "The GLE20 ergonomic chair is designed to protect user health and help prevent common office ailments such as herniated discs and back pain. It features a curved backrest supporting the spine, a 2D adjustable headrest, and flexible 4D armrests. The seat cushion depth adjusts via a lever and rests on a five-star aluminum alloy base with noise-reducing casters."
    },
    "benefits": {
      "vi": [
        "Bảo vệ sức khỏe: tựa lưng cong giảm áp lực cột sống, hỗ trợ tư thế làm việc đúng",
        "Thành phần điều chỉnh: tựa đầu 2D và tay vịn 4D thích ứng theo nhu cầu người dùng",
        "Điều chỉnh chiều sâu: cơ cấu tay gạt tùy chỉnh độ sâu đệm ngồi",
        "Lưới thoáng khí: chất lượng cao, phù hợp khí hậu nhiệt đới",
        "Di chuyển êm ái: chân hình ngôi sao 5 cánh với bánh xe giảm ồn",
        "Chiều cao điều chỉnh 1200-1300mm"
      ],
      "en": [
        "Health protection: curved backrest reduces spinal pressure and supports correct working posture",
        "Adjustable components: 2D headrest and 4D armrests adapt to user needs",
        "Depth adjustment: lever mechanism customizes seat cushion depth",
        "Breathable mesh: high quality, suited to tropical climates",
        "Smooth mobility: five-star aluminum alloy base with noise-reducing casters",
        "Adjustable height range of 1200-1300mm"
      ]
    },
    "specs": {
      "vi": {
        "Rộng": "665mm",
        "Sâu": "635-880mm",
        "Cao": "1200-1300mm",
        "Khung": "Nhựa kết hợp lưới",
        "Chân": "Hợp kim nhôm",
        "Màu sắc": "Đen hoặc Ghi",
        "Bảo hành": "12 tháng",
        "Thương hiệu": "The One"
      },
      "en": {
        "Width": "665mm",
        "Depth": "635-880mm",
        "Height": "1200-1300mm",
        "Frame": "Plastic combined with mesh",
        "Legs": "Aluminum alloy",
        "Color": "Black or Grey",
        "Warranty": "12 months",
        "Brand": "The One"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle19",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2550000,
    "image": "/products/ghe-cong-thai-hoc-gle19.jpg",
    "name": {
      "vi": "Ghế Công Thái Học GLE19",
      "en": "GLE19 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE19 thuộc thương hiệu The One, thiết kế hiện đại với tựa lưng lưới thoáng khí...",
      "en": "The GLE19 ergonomic chair from The One features a modern design with a breathable mesh backrest and..."
    },
    "description": {
      "vi": "Ghế công thái học GLE19 thuộc thương hiệu The One, thiết kế hiện đại với tựa lưng lưới thoáng khí và tựa đầu điều chỉnh. Ghế giúp nâng đỡ cột sống, hạn chế các bệnh về xương khớp, phù hợp cho nhiều môi trường văn phòng.",
      "en": "The GLE19 ergonomic chair from The One features a modern design with a breathable mesh backrest and adjustable headrest. It supports the spine and helps reduce musculoskeletal issues, making it suitable for a wide range of office environments."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic nâng đỡ cột sống, hạn chế các bệnh về xương khớp",
        "Tựa lưng ngả với 3 góc điều chỉnh, tựa đầu điều chỉnh độ cao và góc nghiêng",
        "Đệm mút cao cấp bọc vải mềm, chống xẹp lún",
        "Chân mạ Cr-Ni chống gỉ, lưng lưới thoáng khí",
        "Thiết kế tối giản hiện đại, phù hợp nhiều phong cách văn phòng"
      ],
      "en": [
        "Ergonomic design supporting the spine and reducing musculoskeletal issues",
        "Reclining backrest with 3 adjustable angles; headrest adjustable for height and tilt",
        "Premium foam cushion with soft fabric cover, resistant to sagging",
        "Rust-resistant Cr-Ni plated legs, breathable mesh backrest",
        "Modern minimalist design suited to a variety of office styles"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kiểu dáng": "Ghế xoay công thái học",
        "Kích thước": "R665 × S690–1000 × C1195–1350 mm (±15 mm)",
        "Chất liệu khung": "Nhựa đen hoặc ghi bọc lưới chịu lực",
        "Màu sắc": "Đen, Ghi",
        "Đệm ngồi": "Vải mềm bọc mút cao cấp (chống xẹp lún)",
        "Chân": "Mạ Cr-Ni",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Style": "Ergonomic swivel chair",
        "Dimensions": "W665 x D690-1000 x H1195-1350 mm (±15 mm)",
        "Frame material": "Black or grey plastic with load-bearing mesh",
        "Color": "Black, Grey",
        "Seat cushion": "Soft fabric over premium foam (sag-resistant)",
        "Legs": "Cr-Ni plated",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-gle18",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3140000,
    "image": "/products/ghe-gle18.jpg",
    "name": {
      "vi": "Ghế GLE18",
      "en": "GLE18 Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE18 được thiết kế cho người làm việc 8-10 giờ mỗi ngày.",
      "en": "The GLE18 ergonomic chair is designed for people who work 8-10 hours a day."
    },
    "description": {
      "vi": "Ghế công thái học GLE18 được thiết kế cho người làm việc 8-10 giờ mỗi ngày. Sản phẩm có cơ chế điều chỉnh chiều cao bằng piston hiện đại, tựa lưng ngả linh hoạt, cùng các bộ phận hỗ trợ chuyên biệt giúp tăng sự thoải mái và giảm các vấn đề sức khỏe như đau lưng, mỏi cổ.",
      "en": "The GLE18 ergonomic chair is designed for people who work 8-10 hours a day. It features a modern piston height-adjustment mechanism, a flexible reclining backrest, and specialized support components that enhance comfort and reduce health issues such as back pain and neck stiffness."
    },
    "benefits": {
      "vi": [
        "Thiết kế đạt chuẩn ergonomic tối ưu sức khỏe và hỗ trợ hiệu suất làm việc",
        "Tựa lưng bọc lưới ngả linh hoạt theo đường cong cột sống",
        "Tựa đầu và tay ghế điều chỉnh đa hướng (3D)",
        "Đệm ngồi mút mật độ cao bọc vải thoáng khí",
        "Chất liệu lưới chống tích nhiệt, phù hợp người dễ đổ mồ hôi",
        "Thiết kế tối giản hiện đại phù hợp nhiều không gian văn phòng",
        "Chân hợp kim nhôm chắc chắn"
      ],
      "en": [
        "Ergonomic-standard design that optimizes health and supports work performance",
        "Mesh-covered backrest that reclines flexibly along the spine's curve",
        "Multi-directional (3D) adjustable headrest and armrests",
        "High-density foam seat cushion with breathable fabric cover",
        "Heat-dissipating mesh material, ideal for those who sweat easily",
        "Modern minimalist design suited to a variety of office spaces",
        "Sturdy aluminum alloy legs"
      ]
    },
    "specs": {
      "vi": {
        "Mã sản phẩm": "GLE18",
        "Thương hiệu": "The One",
        "Kích thước": "Rộng 680mm x Sâu 630-930mm x Cao 1130-1255mm",
        "Dung sai": "±20mm",
        "Chất liệu": "Đệm mút bọc vải; tựa lưng nhựa bọc lưới",
        "Chân": "Hợp kim nhôm",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Product code": "GLE18",
        "Brand": "The One",
        "Dimensions": "Width 680mm x Depth 630-930mm x Height 1130-1255mm",
        "Tolerance": "±20mm",
        "Material": "Fabric-covered foam cushion; mesh-covered plastic backrest",
        "Legs": "Aluminum alloy",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-gle01",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3450000,
    "image": "/products/ghe-gle01.jpg",
    "name": {
      "vi": "Ghế công thái học GLE01",
      "en": "GLE01 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE01 được thiết kế để hỗ trợ hiệu suất làm việc và sự thoải mái tối ưu.",
      "en": "The GLE01 ergonomic chair is designed to support work performance and optimal comfort."
    },
    "description": {
      "vi": "Ghế công thái học GLE01 được thiết kế để hỗ trợ hiệu suất làm việc và sự thoải mái tối ưu. Ghế có tựa lưng cao với hỗ trợ thắt lưng chuyên biệt, đệm mút bọc vải mềm, và lưng bọc lưới thoáng khí. Ghế có tựa đầu, tay ghế điều chỉnh, và chức năng ngả lưng lên đến 135 độ, phù hợp cho cả làm việc và nghỉ ngơi.",
      "en": "The GLE01 ergonomic chair is designed to support work performance and optimal comfort. It features a tall backrest with dedicated lumbar support, a soft fabric-covered foam cushion, and a breathable mesh back panel. The chair includes an adjustable headrest and armrests, plus a recline function of up to 135 degrees, suitable for both work and relaxation."
    },
    "benefits": {
      "vi": [
        "Hỗ trợ thắt lưng: đệm chuyên biệt vùng thắt lưng hỗ trợ cột sống hiệu quả",
        "Lưng lưới thoáng khí: hạn chế tích nhiệt khi sử dụng lâu, phù hợp khí hậu nóng ẩm",
        "Bộ phận điều chỉnh: chiều cao tựa đầu, chiều cao tay ghế, xoay 360 độ",
        "Chức năng ngả lưng: ngả tối đa 135 độ với khóa cố định",
        "Kích thước rộng rãi: không gây cảm giác chật chội",
        "Chất liệu cao cấp: đệm mút đúc bọc vải mềm, chân thép mạ Cr-Ni"
      ],
      "en": [
        "Lumbar support: dedicated lumbar cushioning effectively supports the spine",
        "Breathable mesh backrest: limits heat buildup during long use, suited to hot, humid climates",
        "Adjustable components: headrest height, armrest height, 360-degree rotation",
        "Recline function: reclines up to 135 degrees with position lock",
        "Spacious dimensions: no cramped feeling",
        "Premium materials: molded foam cushion with soft fabric cover, Cr-Ni plated steel legs"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "Nội Thất The One",
        "Kiểu dáng": "Ghế công thái học văn phòng",
        "Rộng": "660 mm",
        "Sâu": "640-900 mm",
        "Cao": "1220-1370 mm",
        "Chất liệu đệm ngồi": "Mút đúc bọc vải mềm",
        "Chất liệu lưng": "Nhựa bọc lưới",
        "Tay ghế": "Nhựa điều chỉnh",
        "Chân": "Thép mạ Cr-Ni",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One Furniture",
        "Style": "Ergonomic office chair",
        "Width": "660 mm",
        "Depth": "640-900 mm",
        "Height": "1220-1370 mm",
        "Seat cushion material": "Molded foam with soft fabric cover",
        "Backrest material": "Mesh-covered plastic",
        "Armrests": "Adjustable plastic",
        "Legs": "Cr-Ni plated steel",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-gle02",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 4540000,
    "image": "/products/ghe-gle02.jpg",
    "name": {
      "vi": "Ghế công thái học GLE02",
      "en": "GLE02 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE02 là một sản phẩm thiết kế dành cho người ngồi lâu, đặc biệt phù hợp cho nhân...",
      "en": "The GLE02 ergonomic chair is designed for those who sit for long periods, especially office..."
    },
    "description": {
      "vi": "Ghế công thái học GLE02 là một sản phẩm thiết kế dành cho người ngồi lâu, đặc biệt phù hợp cho nhân viên văn phòng. Ghế sở hữu các bộ phận thông minh có thể điều chỉnh được, giúp giảm mỏi và áp lực cơ thể. Thiết kế khung lưng uốn cong hỗ trợ vùng thắt lưng, kết hợp với tựa đầu bọc vải mềm mại để nâng đỡ cổ và vai.",
      "en": "The GLE02 ergonomic chair is designed for those who sit for long periods, especially office employees. It features smart, adjustable components that reduce fatigue and body pressure. Its curved backrest frame supports the lumbar area, paired with a soft fabric-covered headrest that cushions the neck and shoulders."
    },
    "benefits": {
      "vi": [
        "Góc ngả lưng lên đến 135° cho phép thư giãn tối đa",
        "Tựa đầu và tay ghế 3D điều chỉnh linh hoạt",
        "Đệm ngồi định hình không dễ xẹp lún sau sử dụng lâu",
        "Bánh xe PU chuyển động nhẹ nhàng, giảm tiếng ồn",
        "Chân thép mạ Ni-Cr chống hoen gỉ, bền bỉ",
        "Piston cho phép điều chỉnh chiều cao và góc ngả"
      ],
      "en": [
        "Recline angle up to 135° for maximum relaxation",
        "Flexible 3D headrest and armrests",
        "Contoured seat cushion resistant to sagging even after long use",
        "PU casters that roll smoothly and quietly",
        "Rust-resistant Ni-Cr plated steel legs for durability",
        "Piston allows height and recline angle adjustment"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "Nội thất The One",
        "Kiểu dáng": "Ghế công thái học hỗ trợ cột sống có gác chân",
        "Kích thước": "R: 640 x S: 610-1300 x C: 1120-1300 mm",
        "Chất liệu": "Đệm mút đúc bọc vải mềm mại",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One Furniture",
        "Style": "Ergonomic chair with lumbar support and footrest",
        "Dimensions": "W: 640 x D: 610-1300 x H: 1120-1300 mm",
        "Material": "Soft fabric-covered molded foam cushion",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle03",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3930000,
    "image": "/products/ghe-cong-thai-hoc-gle03.jpg",
    "name": {
      "vi": "Ghế công thái học GLE03",
      "en": "GLE03 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE03 là sản phẩm hiện đại từ Nội Thất The One, thiết kế tối giản với các đường...",
      "en": "The GLE03 ergonomic chair is a modern product from The One Furniture, featuring a minimalist design..."
    },
    "description": {
      "vi": "Ghế công thái học GLE03 là sản phẩm hiện đại từ Nội Thất The One, thiết kế tối giản với các đường cong đặc biệt ôm sát cơ thể. Phần tựa lưng đệm đỡ thắt lưng giúp nâng đỡ cột sống, giảm mỏi hiệu quả. Chất liệu lưới thông thoáng phù hợp ngồi lâu, đặc biệt cho những người dễ ra mồ hôi.",
      "en": "The GLE03 ergonomic chair is a modern product from The One Furniture, featuring a minimalist design with distinctive curves that hug the body. Its lumbar-supporting backrest cushion effectively eases back strain. The breathable mesh material is well suited for long sitting sessions, especially for those who sweat easily."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic ôm sát cơ thể, giảm mỏi lưng",
        "Chất liệu lưới thông thoáng, thoáng mát khi ngồi lâu",
        "Piston nâng-hạ độ cao, ngả hãm đa góc độ",
        "Xoay 360° đa hướng",
        "Khung chân thép mạ Cr-Ni, chịu lực tốt",
        "Kích thước vừa tầm, thoải mái mọi tư thế"
      ],
      "en": [
        "Ergonomic design that hugs the body, reducing back fatigue",
        "Breathable mesh material keeps you cool during long sitting sessions",
        "Piston height adjustment with multi-angle recline lock",
        "360° multi-directional rotation",
        "Cr-Ni plated steel legs with strong load capacity",
        "Compact dimensions for comfort in any posture"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "Nội Thất The One",
        "Kiểu dáng": "Ghế công thái học đệm tựa có thể ngả hãm",
        "Kích thước (Rộng x Sâu x Cao)": "620 × 670-940 × 1240-1360 mm",
        "Chất liệu đệm/tựa": "Nhựa bọc lưới",
        "Chất liệu chân": "Thép mạ Cr-Ni",
        "Tay ghế": "Nhựa",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One Furniture",
        "Style": "Ergonomic chair with reclining backrest cushion",
        "Dimensions (W x D x H)": "620 x 670-940 x 1240-1360 mm",
        "Cushion/backrest material": "Mesh-covered plastic",
        "Leg material": "Cr-Ni plated steel",
        "Armrests": "Plastic",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle04-1",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 5130000,
    "image": "/products/ghe-cong-thai-hoc-gle04-1.jpg",
    "name": {
      "vi": "Ghế công thái học GLE04-1",
      "en": "GLE04-1 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE04-1 từ thương hiệu The One là sản phẩm văn phòng hiện đại với khả năng điều...",
      "en": "The GLE04-1 ergonomic chair from The One is a modern office product with flexible adjustability."
    },
    "description": {
      "vi": "Ghế công thái học GLE04-1 từ thương hiệu The One là sản phẩm văn phòng hiện đại với khả năng điều chỉnh linh hoạt. Sản phẩm có tựa và đệm bọc vải lưới, khung nhựa, chân hợp kim, tay ghế 3D có thể điều chỉnh đa chiều. Thiết kế với tone màu ghi tươi sáng, phù hợp cho không gian làm việc đa dạng.",
      "en": "The GLE04-1 ergonomic chair from The One is a modern office product with flexible adjustability. It features a mesh-covered backrest and cushion, a plastic frame, alloy legs, and multi-directional 3D armrests. Its bright grey tone suits a variety of workspace styles."
    },
    "benefits": {
      "vi": [
        "Ngả lưng và ngả hãm ở 3 vị trí (90°, 120°, 135°)",
        "Tựa đầu điều chỉnh độ cao và góc độ",
        "Tay ghế 3D: xoay, đẩy/kéo, điều chỉnh độ cao",
        "Eo tựa có thể điều chỉnh hỗ trợ cột sống",
        "Mâm cần hơi cho điều chỉnh độ cao êm ái",
        "Vải lưới thoáng khí, đệm mút định hình cao cấp",
        "Chân hợp kim chống gỉ, bền bỉ"
      ],
      "en": [
        "Reclines and locks at 3 positions (90°, 120°, 135°)",
        "Headrest adjustable for height and angle",
        "3D armrests: rotate, slide in/out, height-adjustable",
        "Adjustable lumbar support for the spine",
        "Smooth pneumatic height-adjustment mechanism",
        "Breathable mesh fabric with premium molded foam cushion",
        "Corrosion-resistant, durable alloy legs"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kiểu dáng": "Ghế công thái học đệm tựa ngả hãm 3 vị trí, tựa đầu điều chỉnh, tay ghế 3D",
        "Rộng": "640 mm",
        "Sâu": "670-900 mm",
        "Cao": "1180-1230 mm",
        "Chất liệu tựa/đệm": "Nhựa bọc lưới",
        "Chất liệu chân": "Hợp kim",
        "Chất liệu tay ghế": "Nhựa mặt PU mềm",
        "Màu sắc": "Đen, ghi",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Style": "Ergonomic chair with 3-position recline lock, adjustable headrest, 3D armrests",
        "Width": "640 mm",
        "Depth": "670-900 mm",
        "Height": "1180-1230 mm",
        "Backrest/cushion material": "Mesh-covered plastic",
        "Leg material": "Alloy",
        "Armrest material": "Plastic with soft PU surface",
        "Color": "Black, grey",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle04-2-gle04-3",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3590000,
    "image": "/products/ghe-cong-thai-hoc-gle04-2-gle04-3.jpg",
    "name": {
      "vi": "Ghế công thái học GLE04-2/GLE04-3",
      "en": "GLE04-2/GLE04-3 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE04-2/GLE04-3 với thiết kế tựa lưng vải lưới và hỗ trợ thắt lưng, được thiết kế...",
      "en": "The GLE04-2/GLE04-3 ergonomic chair features a mesh backrest design with lumbar support, engineered..."
    },
    "description": {
      "vi": "Ghế công thái học GLE04-2/GLE04-3 với thiết kế tựa lưng vải lưới và hỗ trợ thắt lưng, được thiết kế mang lại sự thoải mái trong suốt thời gian làm việc dài, kết hợp thẩm mỹ hiện đại với các nguyên lý thiết kế chú trọng sức khỏe.",
      "en": "The GLE04-2/GLE04-3 ergonomic chair features a mesh backrest design with lumbar support, engineered to provide comfort throughout long working hours, combining modern aesthetics with health-conscious design principles."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic bọc lưới thoáng khí, thoải mái cả ngày",
        "Eo tựa điều chỉnh nâng hạ linh hoạt, tối ưu hỗ trợ cột sống",
        "Ngả lưng nhiều vị trí (90°-100°-135°) linh hoạt làm việc hoặc nghỉ ngơi",
        "Tựa đầu điều chỉnh góc và chiều cao, giảm mỏi cổ",
        "Tay ghế chữ T cố định, hỗ trợ tay ổn định",
        "Chân thép chắc chắn, đảm bảo độ bền",
        "Có 2 màu: nhựa đen hoặc nhựa ghi",
        "Bảo hành 12 tháng, có tem chính hãng"
      ],
      "en": [
        "Ergonomic design with breathable mesh covering for all-day comfort",
        "Adjustable lumbar support that raises and lowers for optimal spine support",
        "Multi-position recline (90°-100°-135°) for flexible work or rest",
        "Headrest adjustable for angle and height, reducing neck fatigue",
        "Fixed T-shaped armrests for stable arm support",
        "Sturdy steel legs ensuring durability",
        "Available in 2 colors: black plastic or grey plastic",
        "12-month warranty with an authenticity seal"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kiểu dáng": "Ghế lưới ergonomic khung nhựa",
        "Rộng": "670 mm",
        "Sâu": "710-880 mm",
        "Cao": "1170-1285 mm",
        "Khung": "Nhựa đen hoặc ghi",
        "Tựa lưng/tựa đầu": "Bọc vải lưới",
        "Đệm ngồi": "Mút đúc bọc vải mềm",
        "Tay ghế": "Chữ T cố định",
        "Chân": "Thép mạ chrome",
        "Góc ngả": "90°-100°-135°",
        "Màu sắc": "Đen, Ghi",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Style": "Ergonomic mesh chair with plastic frame",
        "Width": "670 mm",
        "Depth": "710-880 mm",
        "Height": "1170-1285 mm",
        "Frame": "Black or grey plastic",
        "Backrest/headrest": "Mesh-covered",
        "Seat cushion": "Molded foam with soft fabric cover",
        "Armrests": "Fixed T-shaped",
        "Legs": "Chrome-plated steel",
        "Recline angle": "90°-100°-135°",
        "Color": "Black, Grey",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle05-1-gle05-2",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3360000,
    "image": "/products/ghe-cong-thai-hoc-gle05-1-gle05-2.jpg",
    "name": {
      "vi": "Ghế công thái học GLE05-1 / GLE05-2",
      "en": "GLE05-1 / GLE05-2 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế văn phòng ergonomic được thiết kế để giảm mệt mỏi cho dân văn phòng.",
      "en": "This ergonomic office chair is designed to reduce fatigue for office workers."
    },
    "description": {
      "vi": "Ghế văn phòng ergonomic được thiết kế để giảm mệt mỏi cho dân văn phòng. Sản phẩm tích hợp tựa đầu điều chỉnh, lưng cao ôm sát cơ thể, và lưới thông thoáng. Mỗi bộ phận có thể tùy chỉnh để phù hợp với vóc dáng người sử dụng.",
      "en": "This ergonomic office chair is designed to reduce fatigue for office workers. It features an adjustable headrest, a tall backrest that hugs the body, and breathable mesh. Every component can be customized to match the user's body type."
    },
    "benefits": {
      "vi": [
        "Tựa lưng cao hỗ trợ cột sống và vùng lưng",
        "Tựa đầu điều chỉnh độ cao linh hoạt",
        "Lưới thoáng mát cho sự thoải mái khi ngồi lâu",
        "Tay vịn hình chữ T có thể điều chỉnh chiều cao",
        "Ngả lưng nhiều góc độ với khóa ở mọi vị trí",
        "Khung chân xoay từ hợp kim chống gỉ",
        "Di chuyển linh hoạt trên bánh xe êm ái"
      ],
      "en": [
        "Tall backrest supporting the spine and back",
        "Headrest with flexible height adjustment",
        "Breathable mesh for comfort during long sitting sessions",
        "T-shaped armrests with adjustable height",
        "Multi-angle recline with lock at every position",
        "Swiveling, rust-resistant alloy leg base",
        "Smooth-rolling casters for easy mobility"
      ]
    },
    "specs": {
      "vi": {
        "Kiểu dáng": "Ghế xoay có tựa đầu, ngả hãm nhiều góc",
        "Kích thước": "625 × 585–900 × 1220–1360 mm (dung sai ±15mm)",
        "Chất liệu lót": "Mút đúc bọc vải",
        "Khung & tay ghế": "Nhựa",
        "Chân": "Hợp kim",
        "Màu sắc": "Đen (GLE05-2), Ghi (GLE05-1)",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Style": "Swivel chair with headrest, multi-angle recline lock",
        "Dimensions": "625 x 585-900 x 1220-1360 mm (tolerance ±15mm)",
        "Cushion material": "Fabric-covered molded foam",
        "Frame & armrests": "Plastic",
        "Legs": "Alloy",
        "Color": "Black (GLE05-2), Grey (GLE05-1)",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle09a",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2640000,
    "image": "/products/ghe-cong-thai-hoc-gle09a.jpg",
    "name": {
      "vi": "Ghế công thái học GLE09A",
      "en": "GLE09A Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học cao cấp GLE09A là một chiếc ghế xoay văn phòng hiện đại với tựa đầu và thiết kế...",
      "en": "The premium GLE09A ergonomic chair is a modern office swivel chair with a headrest and..."
    },
    "description": {
      "vi": "Ghế công thái học cao cấp GLE09A là một chiếc ghế xoay văn phòng hiện đại với tựa đầu và thiết kế bảo vệ đốt sống lưng. Sản phẩm kết hợp hoàn hảo giữa vật liệu lưới thoáng khí, đệm mút, và thép mạ cao cấp. Được thiết kế theo chuẩn công thái học, ghế phục vụ tốt cho những ai làm việc lâu dài tại văn phòng.",
      "en": "The premium GLE09A ergonomic chair is a modern office swivel chair with a headrest and spine-protecting design. It perfectly combines breathable mesh material, foam cushioning, and premium plated steel. Built to ergonomic standards, this chair serves those who spend long hours working in the office."
    },
    "benefits": {
      "vi": [
        "Tựa đầu nhô cao hỗ trợ vùng cổ và vùng đầu",
        "Tay ghế 3D điều chỉnh linh hoạt (xoay, đẩy tới, đẩy lùi)",
        "Lưng thư thái có tính năng ngả lưng ở nhiều góc độ",
        "Khung chân xoay 360°, di chuyển linh động",
        "Chất liệu lưới thoáng khí, không bí bách mồ hôi",
        "Chiều cao ghế có thể nâng hạ",
        "Móc áo treo tiện nghi (thiết kế 2D)"
      ],
      "en": [
        "Raised headrest supporting the neck and head",
        "3D armrests with flexible adjustment (rotate, push forward, push back)",
        "Relaxing backrest with multi-angle recline function",
        "360° swiveling leg base for smooth mobility",
        "Breathable mesh material that prevents sweaty discomfort",
        "Adjustable seat height",
        "Convenient coat hook (2D design)"
      ]
    },
    "specs": {
      "vi": {
        "Model": "GLE09A",
        "Thương hiệu": "The One",
        "Kích thước (RxSxC)": "660 × 670 × 1200–1350 mm",
        "Khung tựa": "Nhựa bọc vải lưới thoáng khí",
        "Tay vịn": "Nhựa PU mềm",
        "Màu sắc": "Đen sang trọng",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Model": "GLE09A",
        "Brand": "The One",
        "Dimensions (WxDxH)": "660 x 670 x 1200-1350 mm",
        "Backrest frame": "Plastic covered in breathable mesh fabric",
        "Armrests": "Soft PU plastic",
        "Color": "Elegant black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle06",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3300000,
    "image": "/products/ghe-cong-thai-hoc-gle06.jpg",
    "name": {
      "vi": "Ghế công thái học GLE06",
      "en": "GLE06 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE06 là mẫu ghế văn phòng hiện đại từ thương hiệu The One với lưng lưới mật độ...",
      "en": "The GLE06 ergonomic chair is a modern office chair from The One, featuring a high-density mesh..."
    },
    "description": {
      "vi": "Ghế công thái học GLE06 là mẫu ghế văn phòng hiện đại từ thương hiệu The One với lưng lưới mật độ cao dành cho người làm việc nhiều giờ. Sản phẩm giải quyết vấn đề đau lưng và tư thế nhờ hệ thống hỗ trợ thắt lưng thông minh và các bộ phận điều chỉnh. Thiết kế màu đen thanh lịch phù hợp nhiều không gian văn phòng. Chất liệu lưới thoáng khí, phù hợp khí hậu nhiệt đới, hạn chế tích nhiệt khi ngồi lâu.",
      "en": "The GLE06 ergonomic chair is a modern office chair from The One, featuring a high-density mesh backrest designed for those who work long hours. It addresses back pain and posture issues through a smart lumbar support system and adjustable components. Its elegant black design suits a wide range of office spaces. The breathable mesh material is well suited to tropical climates, limiting heat buildup during long sitting sessions."
    },
    "benefits": {
      "vi": [
        "Thiết kế chuẩn công thái học (Ergonomic) với hệ thống hỗ trợ thắt lưng",
        "Chất liệu lưới mật độ cao, thoáng khí, chống tích nhiệt",
        "Tựa lưng ngả nhiều góc; tay ghế chữ T điều chỉnh chiều cao",
        "Xoay 360° với bánh xe nylon cao cấp, di chuyển êm không gây tiếng ồn",
        "Thiết kế màu đen thanh lịch, phù hợp không gian văn phòng hiện đại",
        "Khung nhựa chắc chắn, chân thép mạ chrome",
        "Bảo hành 12 tháng"
      ],
      "en": [
        "Ergonomic-standard design with a lumbar support system",
        "High-density, breathable, heat-resistant mesh material",
        "Multi-angle reclining backrest; T-shaped height-adjustable armrests",
        "360° rotation on premium nylon casters, moving smoothly without noise",
        "Elegant black design suited to modern office spaces",
        "Sturdy plastic frame with chrome-plated steel legs",
        "12-month warranty"
      ]
    },
    "specs": {
      "vi": {
        "Model": "GLE06",
        "Thương hiệu": "The One",
        "Kiểu dáng": "Ghế lưới ergonomic",
        "Kích thước": "W650 × D725–995 × H1170–1250 mm",
        "Khung": "Nhựa cao cấp, chân thép mạ chrome",
        "Đệm/lưng": "Vải lưới mật độ cao",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Model": "GLE06",
        "Brand": "The One",
        "Style": "Ergonomic mesh chair",
        "Dimensions": "W650 x D725-995 x H1170-1250 mm",
        "Frame": "Premium plastic, chrome-plated steel legs",
        "Cushion/backrest": "High-density mesh fabric",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle07",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3160000,
    "image": "/products/ghe-cong-thai-hoc-gle07.jpg",
    "name": {
      "vi": "Ghế công thái học GLE07",
      "en": "GLE07 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE07 là sản phẩm nội thất văn phòng hiện đại từ thương hiệu The One.",
      "en": "The GLE07 ergonomic chair is a modern office furniture product from The One brand."
    },
    "description": {
      "vi": "Ghế công thái học GLE07 là sản phẩm nội thất văn phòng hiện đại từ thương hiệu The One. Được thiết kế để mang lại sự thoải mái và hỗ trợ cơ thể trong suốt ngày làm việc dài, ghế này kết hợp tính năng điều chỉnh linh hoạt với chất liệu lưới thông thoáng.",
      "en": "The GLE07 ergonomic chair is a modern office furniture product from The One brand. Designed to deliver comfort and body support throughout long working days, it combines flexible adjustment features with breathable mesh material."
    },
    "benefits": {
      "vi": [
        "Độ cao điều chỉnh dễ dàng phù hợp với vóc dáng người dùng",
        "Tay ghế chữ T điều chỉnh 3D với khả năng thay đổi chiều cao, độ nghiêng",
        "Chất liệu lưới thông thoáng giảm tình trạng nóng bức, mồ hôi",
        "Lưng tựa uốn cong hỗ trợ cột sống lưng dưới",
        "Đệm ngồi rộng rãi với thiết kế vát mép cong giảm áp lực",
        "Tựa đầu cao bọc lưới mềm mại",
        "Khung chân xoay 360° với bánh xe di chuyển êm ái"
      ],
      "en": [
        "Easy height adjustment to fit the user's body type",
        "T-shaped 3D armrests adjustable for height and tilt",
        "Breathable mesh material reduces heat and sweating",
        "Curved backrest supporting the lower spine",
        "Spacious seat cushion with a contoured edge that reduces pressure",
        "Tall headrest covered in soft mesh",
        "360° swiveling leg base with smooth-rolling casters"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kích thước": "Rộng 670 x Sâu 680–900 x Cao 1050–1130 mm",
        "Chất liệu": "Khung và đệm nhựa bọc vải lưới, chân thép mạ",
        "Màu sắc": "Đen",
        "Tay ghế": "Chữ T điều chỉnh 3D",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Dimensions": "Width 670 x Depth 680-900 x Height 1050-1130 mm",
        "Material": "Plastic frame and cushion covered in mesh fabric, plated steel legs",
        "Color": "Black",
        "Armrests": "T-shaped, 3D adjustable",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle08",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3160000,
    "image": "/products/ghe-cong-thai-hoc-gle08.jpg",
    "name": {
      "vi": "Ghế công thái học GLE08",
      "en": "GLE08 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE08 là sản phẩm được thiết kế khoa học để giải quyết vấn đề căng thẳng cơ thể...",
      "en": "The GLE08 ergonomic chair is a scientifically designed product addressing bodily strain from..."
    },
    "description": {
      "vi": "Ghế công thái học GLE08 là sản phẩm được thiết kế khoa học để giải quyết vấn đề căng thẳng cơ thể khi ngồi lâu trong môi trường văn phòng. Với các chi tiết được chăm chút tỉ mỉ từ đệm ngồi, tựa đầu đến khung chân, ghế mang lại cảm giác thoải mái và hỗ trợ sức khỏe tối ưu suốt giờ làm việc.",
      "en": "The GLE08 ergonomic chair is a scientifically designed product addressing bodily strain from prolonged sitting in office settings. With meticulous attention to detail from the seat cushion to the headrest and leg frame, the chair delivers comfort and optimal health support throughout the workday."
    },
    "benefits": {
      "vi": [
        "Lưng uốn cong nhẹ nhàng hỗ trợ vùng lưng, cổ và cột sống hiệu quả",
        "Đệm ngồi êm ái với nhiều lớp mút cao cấp và vải lưới thông thoáng",
        "Tay ghế linh hoạt dạng chữ T có thể điều chỉnh và xoay",
        "Chân ghế thép mạ 5 cánh sao với khả năng chịu lực cao",
        "Xoay 360 độ với bánh xe nylon di chuyển êm ái",
        "Khóa góc ngả giúp điều chỉnh nhiều tư thế làm việc"
      ],
      "en": [
        "Gently curved backrest effectively supporting the back, neck, and spine",
        "Comfortable seat cushion with multiple layers of premium foam and breathable mesh fabric",
        "Flexible T-shaped armrests that adjust and rotate",
        "Five-star plated steel legs with high load capacity",
        "360-degree rotation on smooth-rolling nylon casters",
        "Recline angle lock for adjusting between multiple working postures"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kích thước (WxDxH)": "650 × 630–890 × 1190–1270 mm",
        "Chất liệu đệm": "Mút bọc vải lưới",
        "Tay ghế": "Nhựa, hình chữ T, có thể điều chỉnh",
        "Chân ghế": "Thép mạ, thiết kế 5 cánh sao",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Dimensions (WxDxH)": "650 x 630-890 x 1190-1270 mm",
        "Cushion material": "Foam covered in mesh fabric",
        "Armrests": "Plastic, T-shaped, adjustable",
        "Legs": "Plated steel, five-star design",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-lr161b-1",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3371000,
    "image": "/products/ghe-cong-thai-hoc-lr161b-1.jpg",
    "name": {
      "vi": "Ghế công thái học LR161B-1",
      "en": "LR161B-1 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Chiếc ghế ergonomic LR161B-1 là một sản phẩm nổi bật trong danh mục ghế công thái học, được thiết...",
      "en": "The LR161B-1 ergonomic chair is a standout product in the ergonomic chair lineup, designed to..."
    },
    "description": {
      "vi": "Chiếc ghế ergonomic LR161B-1 là một sản phẩm nổi bật trong danh mục ghế công thái học, được thiết kế để cung cấp hỗ trợ tối ưu cho người dùng trong môi trường văn phòng. Ghế kết hợp các công nghệ hiện đại nhằm nâng cao sự thoải mái và sức khỏe của người ngồi.",
      "en": "The LR161B-1 ergonomic chair is a standout product in the ergonomic chair lineup, designed to provide optimal support for users in office environments. It incorporates modern technology to enhance the user's comfort and health."
    },
    "benefits": {
      "vi": [
        "Tựa lưng eo có thể nâng hạ, bọc lưới chất lượng cao",
        "Tay vịn 3D với khả năng điều chỉnh đa chiều (nâng hạ, xoay, thay đổi chiều rộng)",
        "Cơ chế mâm ghế điều khiển bằng dây với 4 mức ngả lưng",
        "Khung lưng từ nylon gia cố sợi màu xám",
        "Vải lưới bao bọc với lớp mút đàn hồi bên trong",
        "Khóa cố định vị trí tùy chỉnh"
      ],
      "en": [
        "Height-adjustable lumbar support backrest with high-quality mesh covering",
        "3D armrests with multi-directional adjustment (height, rotation, width)",
        "Cable-controlled tilt mechanism with 4 recline levels",
        "Backrest frame made from reinforced grey nylon",
        "Mesh covering with an elastic foam layer inside",
        "Position lock for customized settings"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "DSG",
        "Mã sản phẩm": "LR161B-1",
        "Kiểu dáng": "Tựa lưng cao bọc lưới thoáng khí",
        "Kích thước": "R690 × S680 × C1020–1070 mm",
        "Màu sắc": "Hàng đặt",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Brand": "DSG",
        "Product code": "LR161B-1",
        "Style": "Tall backrest with breathable mesh covering",
        "Dimensions": "W690 x D680 x H1020-1070 mm",
        "Color": "Made to order",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a561",
    "category": "ergonomic",
    "featured": true,
    "priceFromVnd": 5115000,
    "image": "/products/ghe-cong-thai-hoc-a561.jpg",
    "name": {
      "vi": "Ghế công thái học A561",
      "en": "A561 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học A561 được thiết kế để nâng cao hiệu quả công việc và mang lại sự thoải mái tối đa...",
      "en": "The A561 ergonomic chair is designed to boost work efficiency and deliver maximum comfort..."
    },
    "description": {
      "vi": "Ghế công thái học A561 được thiết kế để nâng cao hiệu quả công việc và mang lại sự thoải mái tối đa trong suốt thời gian làm việc dài. Sản phẩm có tính năng nâng cao giúp giảm khó chịu và hỗ trợ toàn diện cho cơ thể.",
      "en": "The A561 ergonomic chair is designed to boost work efficiency and deliver maximum comfort throughout long working hours. It features advanced functions that reduce discomfort and provide comprehensive body support."
    },
    "benefits": {
      "vi": [
        "Tựa đầu 2D điều chỉnh độ cao và góc nghiêng",
        "Tay vịn 6D (lên/xuống, xoay trái/phải, tiến/lùi)",
        "Tựa lưng điều chỉnh độ cao",
        "Chất liệu lưới thoáng khí, tản nhiệt, hạn chế đổ mồ hôi",
        "Cơ chế ngả lưng 3 nấc cho tư thế linh hoạt",
        "Điều chỉnh đệm ngồi (chiều cao và tiến/lùi)",
        "Chân nhôm chắc chắn (R350mm) với bánh xe PU êm ái"
      ],
      "en": [
        "2D headrest adjustable for height and tilt",
        "6D armrests (up/down, rotate left/right, forward/backward)",
        "Height-adjustable backrest",
        "Breathable, heat-dissipating mesh material that reduces sweating",
        "3-position recline mechanism for flexible postures",
        "Adjustable seat cushion (height and forward/backward slide)",
        "Sturdy aluminum legs (R350mm) with smooth-rolling PU casters"
      ]
    },
    "specs": {
      "vi": {
        "Tựa đầu": "Điều chỉnh 2D",
        "Tay vịn": "6 chiều",
        "Khung tựa lưng": "Nhựa chịu lực bọc lưới",
        "Điều chỉnh tựa lưng": "Điều chỉnh độ cao",
        "Chân": "Hợp kim nhôm R350mm",
        "Bánh xe": "PU, đường kính 60mm",
        "Màu sắc": "Khung đen (lưới đen), Khung ghi (lưới ghi/đỏ), Hồng",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Headrest": "2D adjustable",
        "Armrests": "6-directional",
        "Backrest frame": "Load-bearing plastic covered in mesh",
        "Backrest adjustment": "Height adjustable",
        "Legs": "Aluminum alloy, R350mm",
        "Casters": "PU, 60mm diameter",
        "Color": "Black frame (black mesh), Grey frame (grey/red mesh), Pink",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a567",
    "category": "ergonomic",
    "featured": true,
    "priceFromVnd": 3150000,
    "image": "/products/ghe-cong-thai-hoc-a567.jpg",
    "name": {
      "vi": "Ghế công thái học A567",
      "en": "A567 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học A567 là một chiếc ghế xoay văn phòng hiện đại được thiết kế để mang lại sự thoải...",
      "en": "The A567 ergonomic chair is a modern office swivel chair designed to deliver maximum comfort for..."
    },
    "description": {
      "vi": "Ghế công thái học A567 là một chiếc ghế xoay văn phòng hiện đại được thiết kế để mang lại sự thoải mái tối đa cho người dùng. Được trang bị các tính năng ưu việt như tựa đầu điều chỉnh 2D, hỗ trợ lưng 3D, tay vịn 3D và cấu trúc linh hoạt có thể điều chỉnh lên xuống, sản phẩm phù hợp cho những ai làm việc với máy tính nhiều, nhân viên văn phòng, game thủ hay người làm việc tại nhà.",
      "en": "The A567 ergonomic chair is a modern office swivel chair designed to deliver maximum comfort for users. Equipped with superior features such as a 2D adjustable headrest, 3D lumbar support, 3D armrests, and a flexible height-adjustable structure, it suits heavy computer users, office staff, gamers, or those working from home."
    },
    "benefits": {
      "vi": [
        "Tựa đầu 2D điều chỉnh chiều cao và góc nghiêng để bảo vệ cổ và đầu",
        "Tay vịn 3D điều chỉnh lên/xuống, xoay trái/phải, rộng/hẹp để giảm căng thẳng",
        "Cơ chế thắt lưng 3D hỗ trợ phần lưng dưới, giảm đau lưng",
        "Bộ nâng khí nén 3 cấp đạt tiêu chuẩn SGS, đảm bảo độ bền và an toàn",
        "Cơ chế ngả 3 mức khóa, ngả tối đa 135°",
        "Kiểu dáng vải lưới đen kết hợp khung chân nhôm sáng bóng"
      ],
      "en": [
        "2D headrest adjustable for height and tilt to protect the neck and head",
        "3D armrests adjustable up/down, rotate left/right, and widen/narrow to reduce strain",
        "3D lumbar mechanism supporting the lower back and reducing back pain",
        "3-stage SGS-certified pneumatic lift ensuring durability and safety",
        "3-position recline lock, reclining up to a maximum of 135°",
        "Black mesh design paired with a polished aluminum leg frame"
      ]
    },
    "specs": {
      "vi": {
        "Mã sản phẩm": "A567",
        "Tựa đầu": "Điều chỉnh 2D",
        "Đệm ngồi": "Lưới thoáng khí",
        "Cơ chế ngả": "3 mức khóa, 135° tối đa",
        "Bảo hành": "12 tháng",
        "Thương hiệu": "The One"
      },
      "en": {
        "Product code": "A567",
        "Headrest": "2D adjustable",
        "Seat cushion": "Breathable mesh",
        "Recline mechanism": "3-position lock, 135° maximum",
        "Warranty": "12 months",
        "Brand": "The One"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a537-1",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2915000,
    "image": "/products/ghe-cong-thai-hoc-a537-1.jpg",
    "name": {
      "vi": "Ghế công thái học A537-1",
      "en": "A537-1 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học hiện đại, phong cách, kết hợp thiết kế đương đại với các tính năng tiện nghi.",
      "en": "A modern, stylish ergonomic chair combining contemporary design with convenient features."
    },
    "description": {
      "vi": "Ghế công thái học hiện đại, phong cách, kết hợp thiết kế đương đại với các tính năng tiện nghi. Được thiết kế cho nhân viên văn phòng ngồi trong thời gian dài, mang lại sự hỗ trợ tối ưu cho những giờ làm việc kéo dài.",
      "en": "A modern, stylish ergonomic chair combining contemporary design with convenient features. Designed for office workers who sit for extended periods, it delivers optimal support during long working hours."
    },
    "benefits": {
      "vi": [
        "Tựa đầu điều chỉnh 2D (lên/xuống và nghiêng trước/sau)",
        "Hỗ trợ thắt lưng 3D bảo vệ cột sống và lưng dưới",
        "Lưng lưới thoáng khí tuyệt vời cho sự thoải mái",
        "Đệm mút mật độ cao, bền bỉ",
        "Piston khí nén đạt chứng nhận SGS đảm bảo an toàn",
        "Chân mạ chrome chống ăn mòn",
        "Bánh xe PU 60mm di chuyển êm ái, không tiếng ồn",
        "Tay vịn PU đệm êm cho tay"
      ],
      "en": [
        "2D adjustable headrest (up/down and forward/backward tilt)",
        "3D lumbar support protecting the spine and lower back",
        "Excellent breathable mesh backrest for comfort",
        "High-density, durable foam cushion",
        "SGS-certified pneumatic piston ensuring safety",
        "Corrosion-resistant chrome-plated legs",
        "60mm PU casters for smooth, silent movement",
        "PU-padded armrests for arm comfort"
      ]
    },
    "specs": {
      "vi": {
        "Model": "A537-1",
        "Kiểu dáng": "Lưng lưới tối giản hiện đại",
        "Chất liệu khung": "Khung nhựa bọc lưới, mút đàn hồi cao",
        "Bộ nâng": "Piston khí nén đạt chứng nhận SGS",
        "Bảo hành": "12 tháng",
        "Chân": "Mạ chrome chống ăn mòn",
        "Bánh xe": "PU 60mm"
      },
      "en": {
        "Model": "A537-1",
        "Style": "Minimalist modern mesh backrest",
        "Frame material": "Mesh-covered plastic frame, high-resilience foam",
        "Lift mechanism": "SGS-certified pneumatic piston",
        "Warranty": "12 months",
        "Legs": "Corrosion-resistant chrome plating",
        "Casters": "PU, 60mm"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a529g",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3748000,
    "image": "/products/ghe-cong-thai-hoc-a529g.jpg",
    "name": {
      "vi": "Ghế công thái học A529G",
      "en": "A529G Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế xoay văn phòng chuyên biệt cho những người làm việc lâu dài.",
      "en": "A specialized office swivel chair for those who work long hours."
    },
    "description": {
      "vi": "Ghế xoay văn phòng chuyên biệt cho những người làm việc lâu dài. Thiết kế theo tiêu chuẩn ergonomics với tựa đầu 3D và đệm ngồi lưới toàn phần, nhằm giảm căng thẳng, mỏi mệt và cải thiện hiệu quả công việc.",
      "en": "A specialized office swivel chair for those who work long hours. Designed to ergonomic standards with a 3D headrest and full-mesh seat cushion, it reduces strain and fatigue while improving work performance."
    },
    "benefits": {
      "vi": [
        "Tựa đầu 3D điều chỉnh linh hoạt theo chiều cao và góc nghiêng",
        "Đệm ngồi lưới với khả năng trượt trước/sau",
        "Tay vịn 3D bề mặt PU mềm, giảm căng thẳng vai và cánh tay",
        "Ngả lưng 135° với 3 nấc điều chỉnh",
        "Chân ghế mạ chrome đường kính R350mm, chống oxy hóa"
      ],
      "en": [
        "3D headrest with flexible height and tilt adjustment",
        "Mesh seat cushion with forward/backward slide capability",
        "3D armrests with soft PU surface, reducing shoulder and arm strain",
        "135° recline with 3 adjustment stages",
        "Chrome-plated R350mm chair legs, resistant to oxidation"
      ]
    },
    "specs": {
      "vi": {
        "Mã sản phẩm": "A529G",
        "Khung": "PP gia cường",
        "Đệm ngồi": "Lưới toàn phần",
        "Tay vịn": "Nhựa bề mặt PU mềm",
        "Bộ nâng": "Piston khí nén SGS",
        "Chân ghế": "Mạ chrome R350mm",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Product code": "A529G",
        "Frame": "Reinforced PP",
        "Seat cushion": "Full mesh",
        "Armrests": "Plastic with soft PU surface",
        "Lift mechanism": "SGS-certified pneumatic piston",
        "Legs": "Chrome-plated, R350mm",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a522",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 4251000,
    "image": "/products/ghe-cong-thai-hoc-a522.jpg",
    "name": {
      "vi": "Ghế công thái học A522",
      "en": "A522 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học A522 là một chiếc ghế văn phòng hiện đại được thiết kế theo nguyên lý ergonomic...",
      "en": "The A522 ergonomic chair is a modern office chair designed on ergonomic principles to provide..."
    },
    "description": {
      "vi": "Ghế công thái học A522 là một chiếc ghế văn phòng hiện đại được thiết kế theo nguyên lý ergonomic để hỗ trợ tối đa cho người dùng khi làm việc lâu. Sản phẩm được trang bị tựa đầu 3D điều chỉnh, tựa lưng công thái học, đệm ngồi rộng rãi và gác chân tiện lợi. Khung nhựa siêu chắc kết hợp với vải lưới chịu lực tạo sự bền bỉ và thoải mái.",
      "en": "The A522 ergonomic chair is a modern office chair designed on ergonomic principles to provide maximum support for those who work long hours. It comes equipped with an adjustable 3D headrest, ergonomic backrest, a spacious seat cushion, and a convenient footrest. The super-sturdy plastic frame combined with load-bearing mesh fabric ensures durability and comfort."
    },
    "benefits": {
      "vi": [
        "Tựa đầu 3D điều chỉnh lên/xuống, nghiêng trước/sau, trái/phải với khả năng tìm góc ngả lý tưởng",
        "Tựa lưng công thái học ôm sát cơ thể, hỗ trợ cột sống với độ cong phù hợp",
        "Đệm ngồi rộng rãi với thiết kế mép cong nhẹ nhàng giảm áp lực đùi",
        "Tay vịn linh hoạt điều chỉnh theo ba chiều (lên/xuống, trước/sau, trái/phải)",
        "Gác chân tiện lợi, kéo ra hoặc thu vào dễ dàng khi cần thiết",
        "Khung chân xoay cho phép di chuyển linh hoạt"
      ],
      "en": [
        "3D headrest adjustable up/down, tilt forward/back, left/right to find the ideal recline angle",
        "Ergonomic backrest that hugs the body, supporting the spine with an appropriately matched curve",
        "Spacious seat cushion with a gently curved edge that reduces thigh pressure",
        "Flexible armrests adjustable in three directions (up/down, forward/back, left/right)",
        "Convenient footrest that extends and retracts easily as needed",
        "Swiveling leg base for flexible mobility"
      ]
    },
    "specs": {
      "vi": {
        "Model": "A522",
        "Kiểu dáng": "Ghế làm việc/chơi game với tựa đầu 3D",
        "Chất liệu khung": "Nhựa siêu chắc",
        "Chất liệu bề mặt": "Vải lưới chịu lực",
        "Tay vịn": "Nhựa, điều chỉnh 3 chiều",
        "Màu sắc": "Ghi",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Model": "A522",
        "Style": "Work/gaming chair with 3D headrest",
        "Frame material": "Super-sturdy plastic",
        "Surface material": "Load-bearing mesh fabric",
        "Armrests": "Plastic, adjustable in 3 directions",
        "Color": "Grey",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle09c",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2870000,
    "image": "/products/ghe-cong-thai-hoc-gle09c.jpg",
    "name": {
      "vi": "Ghế công thái học GLE09C",
      "en": "GLE09C Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE09C là sản phẩm ghế xoay văn phòng hiện đại với thiết kế ergonomic vượt bậc.",
      "en": "The GLE09C ergonomic chair is a modern office swivel chair with outstanding ergonomic design."
    },
    "description": {
      "vi": "Ghế công thái học GLE09C là sản phẩm ghế xoay văn phòng hiện đại với thiết kế ergonomic vượt bậc. Mẫu ghế này sở hữu dáng lưng cao kèm tựa đầu, các bộ phận như tay vịn và bộ mâm gạt cần hơi tiện lợi. Đệm tựa được bao bọc bởi vải lưới thông thoáng, cấu trúc đàn hồi và co giãn tốt. Sản phẩm phù hợp bố trí với bất kỳ mẫu bàn làm việc nào, tạo không gian làm việc hiện đại và chuyên nghiệp.",
      "en": "The GLE09C ergonomic chair is a modern office swivel chair with outstanding ergonomic design. This model features a tall backrest with headrest, along with components such as armrests and a convenient pneumatic tilt mechanism. The cushioning is wrapped in breathable mesh fabric with good elasticity and stretch. The product pairs well with any desk style, creating a modern, professional workspace."
    },
    "benefits": {
      "vi": [
        "Trục xoay 360 độ thông minh tạo sự bập bênh thư giãn",
        "Khả năng ngả hãm tại một vị trí cố định",
        "Tay chữ T và tựa đầu có thể điều chỉnh chiều cao",
        "Cần gạt hơi dưới mâm ghế tùy chỉnh lên-xuống linh hoạt",
        "Vải lưới thoáng khí, tránh bí bách khi ngồi lâu",
        "Dáng lưng cao ôm sát cột sống, giữ tư thế ngồi thẳng"
      ],
      "en": [
        "Smart 360-degree rotation creating a relaxing rocking motion",
        "Tilt-lock function at a fixed position",
        "T-shaped armrests and headrest with height adjustment",
        "Pneumatic lever under the seat base for flexible up-down adjustment",
        "Breathable mesh fabric, avoiding stuffiness during long sitting sessions",
        "Tall backrest hugging the spine, maintaining an upright sitting posture"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kích thước": "620 x (620-895) x (1190-1330) mm ±15mm",
        "Kiểu dáng": "Ghế ergonomic hiện đại, có ngả lưng",
        "Chất liệu tựa": "Khung nhựa bọc vải lưới + đệm mút",
        "Tay ghế": "Nhựa PP cứng cáp",
        "Chân ghế": "Hợp kim nhôm",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Dimensions": "620 x (620-895) x (1190-1330) mm ±15mm",
        "Style": "Modern ergonomic chair with recline",
        "Backrest material": "Mesh-covered plastic frame + foam cushion",
        "Armrests": "Rigid PP plastic",
        "Legs": "Aluminum alloy",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a514w",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2894000,
    "image": "/products/ghe-cong-thai-hoc-a514w.jpg",
    "name": {
      "vi": "Ghế công thái học A514W",
      "en": "A514W Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học A514W có phần tựa lưng và đệm ngồi bằng lưới, được thiết kế để hỗ trợ tư thế tối...",
      "en": "The A514W ergonomic chair features a mesh backrest and seat cushion, designed to support optimal..."
    },
    "description": {
      "vi": "Ghế công thái học A514W có phần tựa lưng và đệm ngồi bằng lưới, được thiết kế để hỗ trợ tư thế tối ưu trong thời gian làm việc dài. Sản phẩm kết hợp thiết kế thông minh và tính năng thực dụng, phù hợp cho nhân viên văn phòng, học sinh sinh viên, hoặc người làm việc tại nhà, đặc biệt hữu ích cho những ai gặp vấn đề về cột sống hoặc lưng dưới.",
      "en": "The A514W ergonomic chair features a mesh backrest and seat cushion, designed to support optimal posture during long working hours. It combines smart design with practical features, suitable for office workers, students, or those working from home, and is especially helpful for those with spine or lower back issues."
    },
    "benefits": {
      "vi": [
        "Toàn lưới thoáng khí, hạn chế tích nhiệt khi sử dụng lâu",
        "Tay vịn 2D điều chỉnh linh hoạt chiều cao và góc độ",
        "Khung nhựa trắng hiện đại phù hợp không gian văn phòng đương đại",
        "Cơ chế ngả đa chức năng với khóa 3 vị trí thoải mái",
        "Chân mạ chrome cùng bánh xe PU đảm bảo ổn định, bảo vệ sàn nhà"
      ],
      "en": [
        "Full mesh construction, limiting heat buildup during extended use",
        "2D armrests with flexible height and angle adjustment",
        "Modern white plastic frame suited to contemporary office spaces",
        "Multi-function recline mechanism with a comfortable 3-position lock",
        "Chrome-plated legs with PU casters for stability and floor protection"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "680 x 520 x 1160 mm",
        "Khung": "Nhựa bọc lưới",
        "Chất liệu ngồi/tựa": "Vải lưới cao cấp",
        "Chân": "Mạ chrome, bánh xe PU",
        "Màu sắc": "Khung trắng, lưới ghi",
        "Tay vịn": "Điều chỉnh 2D",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Dimensions": "680 x 520 x 1160 mm",
        "Frame": "Mesh-covered plastic",
        "Seat/backrest material": "Premium mesh fabric",
        "Legs": "Chrome-plated, PU casters",
        "Color": "White frame, grey mesh",
        "Armrests": "2D adjustable",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a514b",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2730000,
    "image": "/products/ghe-cong-thai-hoc-a514b.jpg",
    "name": {
      "vi": "Ghế công thái học A514B",
      "en": "A514B Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học A514B là một lựa chọn cao cấp trong phân khúc giá tầm trung, kết hợp thiết kế...",
      "en": "The A514B ergonomic chair is a premium option in the mid-range price segment, combining elegant..."
    },
    "description": {
      "vi": "Ghế công thái học A514B là một lựa chọn cao cấp trong phân khúc giá tầm trung, kết hợp thiết kế sang trọng với tính năng thông minh. Sản phẩm mang đến sự thoải mái vượt trội và giúp giảm mệt mỏi, đặc biệt phù hợp cho những ai muốn giảm thiểu đau lưng và căng thẳng cột sống. Với gam màu đen cơ bản, ghế dễ dàng kết hợp với mọi phong cách nội thất văn phòng.",
      "en": "The A514B ergonomic chair is a premium option in the mid-range price segment, combining elegant design with smart features. It delivers exceptional comfort and helps reduce fatigue, especially suited to those seeking to minimize back pain and spinal strain. In a classic black tone, the chair pairs easily with any office interior style."
    },
    "benefits": {
      "vi": [
        "Thiết kế hiện đại toàn lưới thoáng khí",
        "Ngả lưng linh hoạt với khóa vị trí cố định",
        "Nâng hạ chiều cao điều chỉnh được",
        "Tay vịn 2D có thể điều chỉnh chiều cao và góc độ",
        "Chân đế mạ chrome 350mm sáng bóng",
        "Bánh xe PU chống trượt, xoay 360 độ",
        "Đệm mút định hình đàn hồi cao, không xẹp lún",
        "Cơ chế đa chức năng hiện đại",
        "Bề mặt dễ vệ sinh"
      ],
      "en": [
        "Modern design with full breathable mesh",
        "Flexible recline with position lock",
        "Adjustable height lift",
        "2D armrests adjustable for height and angle",
        "Glossy 350mm chrome-plated leg base",
        "Anti-slip PU casters with 360-degree rotation",
        "High-resilience molded foam cushion, resistant to sagging",
        "Modern multi-function mechanism",
        "Easy-to-clean surface"
      ]
    },
    "specs": {
      "vi": {
        "Kiểu dáng": "Hiện đại, toàn lưới thông thoáng",
        "Kích thước": "680 x 520 x 1160 mm",
        "Chất liệu": "Lưới cao cấp",
        "Màu sắc": "Đen",
        "Khung chân": "Mạ chrome 350 mm",
        "Bánh xe": "PU chống trượt",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Style": "Modern, fully breathable mesh",
        "Dimensions": "680 x 520 x 1160 mm",
        "Material": "Premium mesh",
        "Color": "Black",
        "Leg frame": "Chrome-plated, 350 mm",
        "Casters": "Anti-slip PU",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-a514-1h",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2391000,
    "image": "/products/ghe-cong-thai-hoc-a514-1h.jpg",
    "name": {
      "vi": "Ghế công thái học A514-1H",
      "en": "A514-1H Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học A514-1H được thiết kế với thẩm mỹ hiện đại và các tính năng thoải mái phù hợp cho...",
      "en": "The A514-1H ergonomic chair is designed with a modern aesthetic and comfort features suited to..."
    },
    "description": {
      "vi": "Ghế công thái học A514-1H được thiết kế với thẩm mỹ hiện đại và các tính năng thoải mái phù hợp cho môi trường làm việc chuyên nghiệp, đặc biệt thích hợp cho công việc sử dụng máy tính nhiều.",
      "en": "The A514-1H ergonomic chair is designed with a modern aesthetic and comfort features suited to professional work environments, especially for heavy computer use."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic hỗ trợ cột sống với tựa lưng có thể điều chỉnh",
        "Chất liệu thoáng khí: lưng và đệm ngồi bọc lưới",
        "Cơ chế đa chức năng: khóa ngả 3 nấc, góc ngả tựa lưng tối đa 135°",
        "Các bộ phận điều chỉnh: chiều cao, tay vịn, vị trí tựa đầu",
        "Xoay 360 độ mượt mà trên chân đế 5 bánh xe",
        "Có 2 màu: khung trắng hoặc khung đen kèm lưới tương ứng"
      ],
      "en": [
        "Ergonomic design supporting the spine with an adjustable backrest",
        "Breathable material: mesh-covered backrest and seat cushion",
        "Multi-function mechanism: 3-position recline lock, maximum backrest recline of 135°",
        "Adjustable components: height, armrests, headrest position",
        "Smooth 360-degree rotation on a 5-caster base",
        "Available in 2 colors: white frame or black frame with matching mesh"
      ]
    },
    "specs": {
      "vi": {
        "Kiểu dáng": "Ghế xoay lưới với đệm ngồi bọc mút",
        "Chất liệu": "Khung nhựa, lưng lưới, đệm mút đúc, tay chữ T nhựa, chân thép mạ",
        "Màu sắc": "Khung trắng/lưới ghi hoặc khung đen/lưới đen",
        "Cơ chế ngả": "Khóa 3 nấc, góc ngả 135°",
        "Chiều cao ghế": "Điều chỉnh bằng piston khí nén",
        "Chân": "5 bánh xe thép",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Style": "Mesh swivel chair with foam-covered seat cushion",
        "Material": "Plastic frame, mesh backrest, molded foam cushion, plastic T-shaped armrests, plated steel legs",
        "Color": "White frame/grey mesh or black frame/black mesh",
        "Recline mechanism": "3-position lock, 135° recline angle",
        "Seat height": "Adjustable via pneumatic piston",
        "Legs": "5 steel casters",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle10",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3380000,
    "image": "/products/ghe-cong-thai-hoc-gle10.jpg",
    "name": {
      "vi": "Ghế công thái học GLE10",
      "en": "GLE10 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE10 được thiết kế để hỗ trợ những nhân viên làm việc 8-10 giờ liên tục.",
      "en": "The GLE10 ergonomic chair is designed to support employees working 8-10 hours continuously."
    },
    "description": {
      "vi": "Ghế công thái học GLE10 được thiết kế để hỗ trợ những nhân viên làm việc 8-10 giờ liên tục. Sản phẩm giải quyết các vấn đề sức khỏe như đau cột sống, đau vai gáy thông qua thiết kế ergonomic với các tính năng thông minh và chất liệu êm ái.",
      "en": "The GLE10 ergonomic chair is designed to support employees working 8-10 hours continuously. It addresses health issues such as spinal pain and shoulder strain through ergonomic design, smart features, and cushioned materials."
    },
    "benefits": {
      "vi": [
        "Tựa lưng lưới thông thoáng giảm mồ hôi",
        "Khung nhựa PP bền bỉ, chống va đập",
        "Chân xoay thép mạ ổn định, chống hoen gỉ",
        "7 tính năng điều chỉnh linh hoạt (ngả tựa, trượt đệm, tay vịn 3D, tựa đầu 2D)",
        "Xoay 360 độ không cần đứng dậy",
        "Tăng hiệu suất công việc nhờ giảm đau mỏi"
      ],
      "en": [
        "Breathable mesh backrest reducing sweat",
        "Durable, impact-resistant PP plastic frame",
        "Stable, rust-resistant plated steel swivel legs",
        "7 flexible adjustment features (recline, cushion slide, 3D armrests, 2D headrest)",
        "360-degree rotation without needing to stand up",
        "Boosts work performance by reducing fatigue"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kích thước rộng": "650 mm",
        "Kích thước sâu": "670–895 mm",
        "Kích thước cao": "1160–1290 mm",
        "Chất liệu tựa": "Vải lưới căng",
        "Khung": "Nhựa PP",
        "Chân": "Thép mạ",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Width": "650 mm",
        "Depth": "670-895 mm",
        "Height": "1160-1290 mm",
        "Backrest material": "Taut mesh fabric",
        "Frame": "PP plastic",
        "Legs": "Plated steel",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle11",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3830000,
    "image": "/products/ghe-cong-thai-hoc-gle11.jpg",
    "name": {
      "vi": "Ghế công thái học GLE11",
      "en": "GLE11 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE11 là sản phẩm từ thương hiệu The One, được thiết kế hiện đại với gam màu đen...",
      "en": "The GLE11 ergonomic chair is a product from The One, featuring a modern design in a refined black..."
    },
    "description": {
      "vi": "Ghế công thái học GLE11 là sản phẩm từ thương hiệu The One, được thiết kế hiện đại với gam màu đen tinh tế. Ghế kết hợp các chất liệu cao cấp như vải lưới, khung nhựa căng và chân hợp kim nhôm để mang lại sự thoải mái và bền bỉ cho người sử dụng. Được tối ưu hóa cho công việc văn phòng, ghế cung cấp nhiều lợi ích về sức khỏe như giảm áp lực lên cột sống và phù hợp với nhiều không gian khác nhau.",
      "en": "The GLE11 ergonomic chair is a product from The One, featuring a modern design in a refined black tone. It combines premium materials such as mesh fabric, a taut plastic frame, and aluminum alloy legs to deliver comfort and durability. Optimized for office work, the chair offers health benefits including reduced spinal pressure and versatility across different spaces."
    },
    "benefits": {
      "vi": [
        "Tay ghế 3D với mặt PU mềm mại, có thể điều chỉnh",
        "Đệm tựa với khả năng điều chỉnh chiều sâu",
        "Tựa lưng có thể ngả và hãm ở nhiều góc độ",
        "Vải lưới thông thoáng, tạo sự êm ái suốt ngày",
        "Chân hợp kim nhôm chắc chắn",
        "Giảm mệt mỏi và cải thiện hiệu suất làm việc"
      ],
      "en": [
        "3D armrests with soft, adjustable PU surface",
        "Cushion with adjustable depth",
        "Multi-angle reclining and locking backrest",
        "Breathable mesh fabric for all-day comfort",
        "Sturdy aluminum alloy legs",
        "Reduces fatigue and improves work performance"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kích thước": "640W × 640-1000D × 1190H mm (±15mm)",
        "Kiểu dáng": "Ghế công thái học hiện đại",
        "Chất liệu": "Vải lưới, khung nhựa, tay PU, chân hợp kim nhôm",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Dimensions": "640W x 640-1000D x 1190H mm (±15mm)",
        "Style": "Modern ergonomic chair",
        "Material": "Mesh fabric, plastic frame, PU armrests, aluminum alloy legs",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle12-2",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 6750000,
    "image": "/products/ghe-cong-thai-hoc-gle12-2.jpg",
    "name": {
      "vi": "Ghế công thái học GLE12-2",
      "en": "GLE12-2 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE12-2 được thiết kế để bảo vệ cột sống và nâng cao hiệu quả công việc.",
      "en": "The GLE12-2 ergonomic chair is designed to protect the spine and enhance work performance."
    },
    "description": {
      "vi": "Ghế công thái học GLE12-2 được thiết kế để bảo vệ cột sống và nâng cao hiệu quả công việc. Ghế có thiết kế tối giản với tông màu đen đồng nhất phù hợp không gian làm việc hiện đại. Chất liệu vải lưới bọc phần tựa lưng và đệm ngồi mang lại sự thoải mái, thoáng khí khi sử dụng lâu dài. Khung hợp kim nhôm chống ăn mòn, tựa lưng cao được uốn cong ôm theo đường cong tự nhiên của cột sống.",
      "en": "The GLE12-2 ergonomic chair is designed to protect the spine and enhance work performance. Its minimalist design in a uniform black tone suits modern workspaces. The mesh fabric covering the backrest and seat cushion delivers breathable comfort for extended use. The corrosion-resistant aluminum alloy frame and tall backrest curve to follow the spine's natural shape."
    },
    "benefits": {
      "vi": [
        "Tựa lưng cong ergonomic hỗ trợ thắt lưng",
        "Chức năng ngả nhiều góc độ với cơ chế khóa",
        "Tay ghế 5D điều chỉnh (chiều cao, chiều rộng, chiều sâu, góc độ, xoay)",
        "Điều chỉnh chiều sâu và chiều cao đệm ngồi",
        "Xoay 360 độ",
        "Chất liệu lưới thoáng khí",
        "Chân hợp kim nhôm chống ăn mòn",
        "Phù hợp cho người làm việc nhiều giờ"
      ],
      "en": [
        "Ergonomic curved backrest supporting the lower back",
        "Multi-angle recline function with locking mechanism",
        "5D armrests (height, width, depth, angle, rotation adjustment)",
        "Adjustable seat cushion depth and height",
        "360-degree rotation",
        "Breathable mesh material",
        "Corrosion-resistant aluminum alloy legs",
        "Suited for those who work long hours"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "R670 × S710-1120 × C1175-1275 mm (±15mm)",
        "Khung": "Hợp kim nhôm",
        "Chất liệu ngồi/tựa": "Vải lưới bọc lõi nhựa",
        "Tay ghế": "Nhựa điều chỉnh 5D",
        "Chân": "Hợp kim nhôm chống ăn mòn",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Dimensions": "W670 x D710-1120 x H1175-1275 mm (±15mm)",
        "Frame": "Aluminum alloy",
        "Seat/backrest material": "Mesh fabric over a plastic core",
        "Armrests": "5D adjustable plastic",
        "Legs": "Corrosion-resistant aluminum alloy",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle12-1",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 6870000,
    "image": "/products/ghe-cong-thai-hoc-gle12-1.jpg",
    "name": {
      "vi": "Ghế công thái học GLE12-1",
      "en": "GLE12-1 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE12-1 được thiết kế theo nguyên tắc ergonomics để cung cấp sự thoải mái và hỗ...",
      "en": "The GLE12-1 ergonomic chair is designed on ergonomic principles to deliver comfort and optimal..."
    },
    "description": {
      "vi": "Ghế công thái học GLE12-1 được thiết kế theo nguyên tắc ergonomics để cung cấp sự thoải mái và hỗ trợ tối ưu cho người dùng văn phòng. Chiếc ghế này cho phép làm việc liên tục 8-10 giờ mà không gặp các vấn đề đau lưng, vai gáy hay cột sống thông thường. Với lưng cao có độ cong ôm sát cơ thể, nó tạo điểm tựa cho vùng cột sống và giảm tải áp lực.",
      "en": "The GLE12-1 ergonomic chair is designed on ergonomic principles to deliver comfort and optimal support for office users. It enables 8-10 hours of continuous work without common issues like back pain, shoulder strain, or spinal discomfort. Its tall, body-hugging curved backrest supports the spine and reduces pressure."
    },
    "benefits": {
      "vi": [
        "Điều chỉnh đa chiều: chiều cao ghế, góc tựa lưng, tựa đầu, đệm ngồi, và tay armrest",
        "Thiết kế tối giản: phong cách hiện đại phù hợp với xu hướng nội thất văn phòng",
        "Vải lưới thông thoáng: tăng độ mát mẻ, lưu thông không khí tốt",
        "Khung chắc chắn: hợp kim nhôm chống hoen gỉ và oxy hóa",
        "Tựa đầu 3D: hỗ trợ góc tựa thoải mái cho cổ vai gáy"
      ],
      "en": [
        "Multi-directional adjustment: seat height, backrest angle, headrest, seat cushion, and armrests",
        "Minimalist design: modern style matching current office furniture trends",
        "Breathable mesh fabric: improves airflow and coolness",
        "Sturdy frame: rust- and oxidation-resistant aluminum alloy",
        "3D headrest: supports a comfortable angle for the neck and shoulders"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước (Rộng x Sâu x Cao)": "670 x 710-1120 x 1175-1275 mm",
        "Chất liệu khung": "Nhựa căng lưới",
        "Tựa đỡ": "Hợp kim nhôm",
        "Tay armrest": "PU",
        "Chân": "Hợp kim nhôm",
        "Màu sắc": "Vải ghi",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Dimensions (Width x Depth x Height)": "670 x 710-1120 x 1175-1275 mm",
        "Frame material": "Mesh-covered plastic",
        "Support frame": "Aluminum alloy",
        "Armrests": "PU",
        "Legs": "Aluminum alloy",
        "Color": "Grey fabric",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle13",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 4630000,
    "image": "/products/ghe-cong-thai-hoc-gle13.jpg",
    "name": {
      "vi": "Ghế công thái học GLE13",
      "en": "GLE13 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE13 là một giải pháp nội thất văn phòng hiện đại, được thiết kế để mang lại sự...",
      "en": "The GLE13 ergonomic chair is a modern office furniture solution designed to deliver comfort and..."
    },
    "description": {
      "vi": "Ghế công thái học GLE13 là một giải pháp nội thất văn phòng hiện đại, được thiết kế để mang lại sự thoải mái và an toàn cho người dùng. Sản phẩm này thuộc dòng ghế lưới công năng với gam màu đen, phù hợp cho môi trường văn phòng, học tập tại nhà, và các cấp bậc từ nhân viên đến quản lý cấp cao.",
      "en": "The GLE13 ergonomic chair is a modern office furniture solution designed to deliver comfort and safety for users. It belongs to the functional mesh chair line in a black tone, suitable for office environments, home study, and users ranging from staff to senior management."
    },
    "benefits": {
      "vi": [
        "Tựa tay 3D có mặt PU mềm mại với khả năng điều chỉnh linh hoạt",
        "Tựa lưng ngả được với góc điều chỉnh dễ dàng",
        "Chất liệu lưới mát mẻ, chống tích tụ mồ hôi",
        "Bánh xe di chuyển nhẹ nhàng không gây tiếng động",
        "Khả năng xoay 360 độ trên tất cả hướng",
        "Gác chân tiện dụng",
        "Chân hợp kim nhôm chịu tải trọng lớn"
      ],
      "en": [
        "3D armrests with a soft PU surface and flexible adjustment",
        "Reclining backrest with easy angle adjustment",
        "Cool mesh material that resists sweat buildup",
        "Smooth-moving casters that operate quietly",
        "360-degree rotation in all directions",
        "Convenient footrest",
        "Aluminum alloy legs with high load capacity"
      ]
    },
    "specs": {
      "vi": {
        "Kích Thước": "660W × 1405D × 1185-1365H mm (±15mm)",
        "Chất Liệu Khung": "Nhựa căng vải lưới",
        "Chân": "Hợp kim nhôm",
        "Màu Sắc": "Đen",
        "Bảo Hành": "12 tháng"
      },
      "en": {
        "Dimensions": "660W x 1405D x 1185-1365H mm (±15mm)",
        "Frame material": "Mesh-covered plastic",
        "Legs": "Aluminum alloy",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle14",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 4020000,
    "image": "/products/ghe-cong-thai-hoc-gle14.jpg",
    "name": {
      "vi": "Ghế công thái học GLE14",
      "en": "GLE14 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE14 có thiết kế tựa lưng cong ôm sát hỗ trợ đường cong tự nhiên của cột sống.",
      "en": "The GLE14 ergonomic chair features a curved backrest that hugs the body, supporting the spine's..."
    },
    "description": {
      "vi": "Ghế công thái học GLE14 có thiết kế tựa lưng cong ôm sát hỗ trợ đường cong tự nhiên của cột sống. Sử dụng chất liệu lưới thoáng khí cùng chân hợp kim nhôm và piston đạt chuẩn BIFMA cấp 3 chịu tải đến 150kg. Điểm nổi bật gồm góc tựa lưng điều chỉnh, tay ghế 4D, trượt đệm ngồi 5cm và bánh xe chống trượt êm ái. Thiết kế dành cho dân văn phòng cần ngồi lâu thoải mái.",
      "en": "The GLE14 ergonomic chair features a curved backrest that hugs the body, supporting the spine's natural curve. It uses breathable mesh material along with aluminum alloy legs and a BIFMA Level 3-certified piston rated for up to 150kg. Highlights include an adjustable backrest angle, 4D armrests, a 5cm seat cushion slide, and smooth anti-slip casters. It's designed for office workers who need comfortable long-term sitting."
    },
    "benefits": {
      "vi": [
        "Dáng lưng ôm sát, khít với đường cong cột sống",
        "Thiết kế lưng thoáng khí, hạn chế tích nhiệt khi ngồi lâu",
        "Chân hợp kim nhôm 5 cánh chống ăn mòn, chịu thời tiết",
        "Hai cần gạt điều khiển chiều cao và độ ngả",
        "Tay ghế 4D điều chỉnh linh hoạt (cao, xoay, tiến/lùi)",
        "Trượt đệm ngồi phạm vi 5cm tùy chỉnh vị trí",
        "Bánh xe êm ái, chống trượt"
      ],
      "en": [
        "Body-hugging backrest that closely follows the spine's curve",
        "Breathable backrest design that limits heat buildup during long sitting sessions",
        "Corrosion- and weather-resistant five-star aluminum alloy legs",
        "Dual levers controlling height and recline angle",
        "Flexible 4D armrests (height, rotation, forward/backward)",
        "5cm seat cushion slide range for customized positioning",
        "Smooth, anti-slip casters"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "R640mm × S600-830mm × C1190-1240mm",
        "Khung": "Nhựa căng lưới, chân hợp kim nhôm",
        "Màu sắc": "Đen",
        "Đệm ngồi": "Lưới kèm đệm mút, mép vát",
        "Tải trọng": "150kg (piston BIFMA cấp 3)",
        "Tay ghế": "Chữ T, điều chỉnh 4D",
        "Bánh xe": "Nhựa, chống ồn, chống trượt",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Dimensions": "W640mm x D600-830mm x H1190-1240mm",
        "Frame": "Mesh-covered plastic, aluminum alloy legs",
        "Color": "Black",
        "Seat cushion": "Mesh with foam padding, contoured edge",
        "Load capacity": "150kg (BIFMA Level 3 piston)",
        "Armrests": "T-shaped, 4D adjustable",
        "Casters": "Plastic, noise- and slip-resistant",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-van-phong-gle15",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 3920000,
    "image": "/products/ghe-cong-thai-hoc-van-phong-gle15.jpg",
    "name": {
      "vi": "Ghế công thái học GLE15",
      "en": "GLE15 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE15 là giải pháp nâng đỡ cột sống hoàn hảo, thiết kế dựa trên nguyên lý khoa...",
      "en": "The GLE15 ergonomic chair is a perfect spine-support solution, designed based on scientific..."
    },
    "description": {
      "vi": "Ghế công thái học GLE15 là giải pháp nâng đỡ cột sống hoàn hảo, thiết kế dựa trên nguyên lý khoa học về tư thế ngồi. Tựa lưng ôm sát cột sống, đệm ngồi có độ vát cong hợp lý giúp giảm thiểu áp lực lên lưng và chân. Khung nhựa bọc lưới cao cấp với bánh xe linh động hỗ trợ chuyển động êm ái.",
      "en": "The GLE15 ergonomic chair is a perfect spine-support solution, designed based on scientific sitting-posture principles. Its backrest hugs the spine, and the seat cushion features a well-contoured curve that reduces pressure on the back and legs. The premium mesh-covered plastic frame and smooth-rolling casters support effortless movement."
    },
    "benefits": {
      "vi": [
        "Tựa đầu 2D với chức năng nâng hạ cao thấp và xoay góc độ",
        "Tựa lưng điều chỉnh góc ngả lên đến 135 độ",
        "Đệm gác chân tiện lợi cho những giây phút thư giãn",
        "Vùng tay điều chỉnh độ cao, xoay và trượt trước-sau",
        "Trục xoay 360 độ với bánh xe chống ồn",
        "Lưới thông thoáng duy trì thoáng khí khi làm việc lâu"
      ],
      "en": [
        "2D headrest with height adjustment and angle rotation",
        "Backrest with recline angle up to 135 degrees",
        "Convenient footrest cushion for relaxing moments",
        "Armrests adjustable for height, rotation, and forward/backward slide",
        "360-degree rotation with noise-reducing casters",
        "Breathable mesh maintaining airflow during long work sessions"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "660W x 710-1405D x 1185-1365H mm (±15mm)",
        "Chất liệu khung": "Nhựa căng lưới, tay nhựa",
        "Chân": "Hợp kim nhôm chống gỉ, 5 cánh",
        "Bánh xe": "Nhựa chống ồn",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Dimensions": "660W x 710-1405D x 1185-1365H mm (±15mm)",
        "Frame material": "Mesh-covered plastic, plastic armrests",
        "Legs": "Rust-resistant aluminum alloy, five-star",
        "Casters": "Noise-reducing plastic",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-gle16",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 6630000,
    "image": "/products/ghe-cong-thai-hoc-gle16.jpg",
    "name": {
      "vi": "Ghế công thái học GLE16",
      "en": "GLE16 Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học GLE16 là một chiếc ghế xoay văn phòng thiết kế theo chuẩn ergonomics, phù hợp cho...",
      "en": "The GLE16 ergonomic chair is an office swivel chair designed to ergonomic standards, suited for..."
    },
    "description": {
      "vi": "Ghế công thái học GLE16 là một chiếc ghế xoay văn phòng thiết kế theo chuẩn ergonomics, phù hợp cho những người làm việc nhiều giờ. Sản phẩm hội tụ các tính năng thông minh với khung nhựa căng lưới chịu lực, đệm ngồi thoáng khí và chân thép mạ. Ghế được thiết kế để hỗ trợ tư thế ngồi chuẩn, giảm căng thẳng và cải thiện sức khỏe trong môi trường công sở.",
      "en": "The GLE16 ergonomic chair is an office swivel chair designed to ergonomic standards, suited for those who work long hours. It brings together smart features with a load-bearing mesh-covered plastic frame, breathable seat cushion, and plated steel legs. The chair is designed to support correct sitting posture, reduce stress, and improve health in the workplace."
    },
    "benefits": {
      "vi": [
        "Tựa ghế điều chỉnh chiều cao và ngả hãm tại nhiều góc độ",
        "Tay ghế 5D xoay 360° với khả năng điều chỉnh linh hoạt",
        "Phần eo điều chỉnh phù hợp với cột sống, hỗ trợ vùng lưng tối ưu",
        "Tựa đầu 4D có thể điều chỉnh hỗ trợ vùng cổ và đầu",
        "Đệm ghế điều chỉnh chiều sâu giúp hỗ trợ lưng hiệu quả",
        "Cơ cấu điều chỉnh bằng tay gạt tiện lợi",
        "Phân tán áp lực đều ở khung chậu, giúp thoáng mát suốt ngày"
      ],
      "en": [
        "Height-adjustable backrest with multi-angle recline lock",
        "5D armrests with 360° rotation and flexible adjustment",
        "Adjustable lumbar section matching the spine, optimizing back support",
        "4D headrest adjustable to support the neck and head",
        "Adjustable seat cushion depth for effective back support",
        "Convenient lever-based adjustment mechanism",
        "Even pressure distribution across the pelvic area for all-day comfort"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "The One",
        "Kích thước": "Rộng 670 x Sâu 740–1240 x Cao 1140–1415 mm (±15 mm)",
        "Kiểu dáng": "Ghế xoay văn phòng công thái học",
        "Chất liệu khung": "Nhựa căng lưới chịu lực",
        "Chất liệu đệm": "Thoáng khí",
        "Chân ghế": "Thép mạ",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One",
        "Dimensions": "Width 670 x Depth 740-1240 x Height 1140-1415 mm (±15 mm)",
        "Style": "Ergonomic office swivel chair",
        "Frame material": "Load-bearing mesh-covered plastic",
        "Cushion material": "Breathable",
        "Legs": "Plated steel",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-lr-186a",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 3120000,
    "image": "/products/ghe-xoay-hien-dai-lr-186a.jpg",
    "name": {
      "vi": "Ghế xoay hiện đại LR186A",
      "en": "LR186A Modern Swivel Chair"
    },
    "tagline": {
      "vi": "Chiếc ghế văn phòng công thái học LR-186A được thiết kế để hỗ trợ sức khỏe người dùng trong suốt...",
      "en": "The LR-186A ergonomic office chair is designed to support user health throughout the workday."
    },
    "description": {
      "vi": "Chiếc ghế văn phòng công thái học LR-186A được thiết kế để hỗ trợ sức khỏe người dùng trong suốt ngày làm việc. Ghế kết hợp tựa đầu điều chỉnh, khung lưng tách rời, tay vịn 3D linh hoạt và đệm ngồi có thể điều chỉnh. Sản phẩm sử dụng lưới nylon chất lượng cao, giúp thoáng khí và giảm mệt mỏi.",
      "en": "The LR-186A ergonomic office chair is designed to support user health throughout the workday. It combines an adjustable headrest, a split backrest frame, flexible 3D armrests, and an adjustable seat cushion. The product uses high-quality nylon mesh, providing breathability and reducing fatigue."
    },
    "benefits": {
      "vi": [
        "Tựa đầu điều chỉnh 6cm lên xuống với phụ kiện tiêm nylon",
        "Khung lưng công thái học tách rời, ngả lưng tối đa 145 độ",
        "Tay vịn nâng hạ 3D, bề mặt PU loại 960",
        "Đệm ngồi điều chỉnh bằng dây cáp",
        "Mâm ghế nghiêng 4 chế độ",
        "Bánh xe PU di chuyển mượt mà, xoay 360 độ",
        "Chân nylon cường độ cao"
      ],
      "en": [
        "Headrest adjustable 6cm up/down with injection-molded nylon components",
        "Split ergonomic backrest frame, reclining up to a maximum of 145 degrees",
        "3D height-adjustable armrests with Type 960 PU surface",
        "Cable-controlled seat cushion adjustment",
        "4-mode tilting seat base",
        "PU casters for smooth movement, 360-degree rotation",
        "High-strength nylon legs"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "DSGGROUP",
        "Kích thước": "Rộng 515 x Sâu 500 x Cao 1150-1290 mm",
        "Khung lưng": "Tách rời, thiết kế công thái học",
        "Tay vịn": "Nâng hạ 3D, PU loại 960",
        "Đệm ngồi": "Điều chỉnh bằng dây cáp",
        "Chân ghế": "Nylon cường độ cao loại 340#",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Brand": "DSGGROUP",
        "Dimensions": "Width 515 x Depth 500 x Height 1150-1290 mm",
        "Backrest frame": "Split design, ergonomic",
        "Armrests": "3D height-adjustable, Type 960 PU",
        "Seat cushion": "Cable-adjustable",
        "Legs": "High-strength Type 340# nylon",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-a963-qw",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 3665000,
    "image": "/products/ghe-xoay-hien-dai-a963-qw.jpg",
    "name": {
      "vi": "Ghế xoay hiện đại A963-QW",
      "en": "A963-QW Modern Swivel Chair"
    },
    "tagline": {
      "vi": "Ghế xoay hiện đại A963-QW là mẫu ghế công thái học thiết kế tối giản với kết cấu hiện đại.",
      "en": "The A963-QW modern swivel chair is an ergonomic chair with a minimalist, contemporary structure."
    },
    "description": {
      "vi": "Ghế xoay hiện đại A963-QW là mẫu ghế công thái học thiết kế tối giản với kết cấu hiện đại. Sản phẩm kết hợp lưới chống tích nhiệt, đệm ngồi đàn hồi, và hỗ trợ thoải mái cho người dùng. Phù hợp với nhiều đối tượng sử dụng và không gian nội thất khác nhau, mang đến sự thoải mái cho vùng lưng vừa định hình tư thế ngồi chuẩn.",
      "en": "The A963-QW modern swivel chair is an ergonomic chair with a minimalist, contemporary structure. It combines heat-resistant mesh, a resilient seat cushion, and comfortable support for the user. Suited to a wide range of users and interior spaces, it delivers back comfort while maintaining correct sitting posture."
    },
    "benefits": {
      "vi": [
        "Lưới cao cấp chống tích nhiệt ở tựa lưng và đệm ngồi",
        "Tựa đầu 3D điều chỉnh 5 mức",
        "Đế ghế nghiêng tự động với 3 mức điều chỉnh độ ngả",
        "Tay vịn 2D bọc PU, điều chỉnh nâng hạ và lướt trước-sau",
        "Trục khí nén cấp 3, chứng nhận TUV, thép không gỉ 2.0mm",
        "Bánh xe di chuyển linh hoạt và êm ái",
        "Khung hỗ trợ thắt lưng kiểu cánh bướm"
      ],
      "en": [
        "Premium heat-resistant mesh on the backrest and seat cushion",
        "3D headrest with 5-level adjustment",
        "Auto-tilting seat base with 3 recline adjustment levels",
        "2D PU-covered armrests, adjustable for height and forward/backward slide",
        "3-stage TUV-certified pneumatic cylinder, 2.0mm stainless steel",
        "Smooth, flexible-moving casters",
        "Butterfly-style lumbar support frame"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "DSGGROUP",
        "Kiểu dáng": "Tối giản, hiện đại",
        "Chất liệu tựa/đệm": "Lưới cao cấp chống tích nhiệt",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Brand": "DSGGROUP",
        "Style": "Minimalist, modern",
        "Backrest/cushion material": "Premium heat-resistant mesh",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-a963-1",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 3387000,
    "image": "/products/ghe-xoay-hien-dai-a963-1.jpg",
    "name": {
      "vi": "Ghế Xoay Văn Phòng A963-1",
      "en": "A963-1 Swivel Office Chair"
    },
    "tagline": {
      "vi": "Ghế xoay văn phòng A963-1 là một mẫu ghế lưới hiện đại thuộc dòng ghế công thái học.",
      "en": "The A963-1 swivel office chair is a modern mesh chair in the ergonomic chair category."
    },
    "description": {
      "vi": "Ghế xoay văn phòng A963-1 là một mẫu ghế lưới hiện đại thuộc dòng ghế công thái học. Sản phẩm kết hợp kiểu dáng năng động với chất liệu bền bỉ, phù hợp cho các phòng ban doanh nghiệp và công ty. Ghế được thiết kế với tựa lưng cong ôm sát vùng lưng, đệm ngồi rộng rãi và tay vịn 3D có thể điều chỉnh linh hoạt.",
      "en": "The A963-1 swivel office chair is a modern mesh chair in the ergonomic chair category. It combines a dynamic silhouette with durable materials, suitable for corporate departments and companies. The chair features a curved backrest that hugs the back, a spacious seat cushion, and flexible 3D armrests."
    },
    "benefits": {
      "vi": [
        "Tựa lưng kiểu cánh bướm với hỗ trợ tối ưu cho vùng lưng dưới",
        "Tay vịn 3D điều chỉnh 3 chế độ (lên xuống, tiến lùi, xoay mặt ốp)",
        "Tựa đầu 2D uốn lượn 5 mức độ điều chỉnh khác nhau",
        "Xoay 360 độ đa hướng với trục khí nén cấp 3",
        "Chất liệu lưới chống tích nhiệt, thông thoáng",
        "Đệm mút PU định hình mật độ 50 cho sự thoải mái lâu dài",
        "Chế độ ngả đồng bộ với 3 mức khóa cố định",
        "Bảo hành 24 tháng"
      ],
      "en": [
        "Butterfly-style backrest offering optimal lower back support",
        "3D armrests with 3 adjustment modes (up/down, forward/back, rotating pads)",
        "2D headrest with 5 different curve adjustment levels",
        "360-degree multi-directional rotation with a 3-stage pneumatic cylinder",
        "Heat-resistant, breathable mesh material",
        "Density-50 molded PU foam cushion for long-lasting comfort",
        "Synchronized tilt mode with 3 locking levels",
        "24-month warranty"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "505 (R) x 450 (S) x 1210–1330 (C) mm",
        "Tựa đầu": "2D, nylon PA màu xám",
        "Tay vịn": "3D, nylon PA màu xám",
        "Lưng ghế": "Kiểu cánh bướm, chuẩn BIFMA5.1",
        "Chân ghế": "Hợp kim nhôm",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Dimensions": "505 (W) x 450 (D) x 1210-1330 (H) mm",
        "Headrest": "2D, grey PA nylon",
        "Armrests": "3D, grey PA nylon",
        "Backrest": "Butterfly style, BIFMA5.1 standard",
        "Legs": "Aluminum alloy",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-lrc-186a",
    "category": "swivel",
    "featured": true,
    "priceFromVnd": 3922000,
    "image": "/products/ghe-xoay-hien-dai-lrc-186a.jpg",
    "name": {
      "vi": "Ghế xoay hiện đại LRC186A",
      "en": "LRC186A Modern Swivel Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học LRC-186A là mẫu ghế văn phòng hiện đại với thiết kế ergonomic chuẩn, kết hợp lưới...",
      "en": "The LRC-186A ergonomic chair is a modern office chair with a standard ergonomic design, combining..."
    },
    "description": {
      "vi": "Ghế công thái học LRC-186A là mẫu ghế văn phòng hiện đại với thiết kế ergonomic chuẩn, kết hợp lưới thông thoáng và các bộ phận hỗ trợ cơ thể. Sản phẩm được đánh giá cao về tính thoải mái và phù hợp với mọi thể trạng người dùng.",
      "en": "The LRC-186A ergonomic chair is a modern office chair with a standard ergonomic design, combining breathable mesh with body-supporting components. The product is highly rated for comfort and suits a wide range of body types."
    },
    "benefits": {
      "vi": [
        "Tựa đầu điều chỉnh: phụ kiện tiêm nylon + sợi thủy tinh, có thể điều chỉnh lên xuống 6cm",
        "Thiết kế lưng cong: tách rời lưng và eo, tạo độ ôm sát hiệu quả",
        "Tay vịn 3D: nâng hạ 3D, bề mặt PU loại 960",
        "Đệm ngồi điều khiển: bằng dây cáp với bàn đạp",
        "Mâm ghế đa chế độ: đồng bộ nghiêng, khóa 4 chế độ bằng dây cáp",
        "Bánh xe 5 cánh: cho phép di chuyển dễ dàng",
        "Chân nylon cường độ cao loại 340#"
      ],
      "en": [
        "Adjustable headrest: injection-molded nylon and fiberglass components, adjustable 6cm up/down",
        "Curved backrest design: split back and lumbar sections for an effective hugging fit",
        "3D armrests: 3D height adjustment, Type 960 PU surface",
        "Cable-controlled seat cushion with pedal",
        "Multi-mode seat base: synchronized tilt, 4-mode cable lock",
        "Five-star casters for easy mobility",
        "High-strength Type 340# nylon legs"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "DSG",
        "Mã sản phẩm": "LRC-186A",
        "Bảo hành": "24 tháng",
        "Tựa đầu": "Điều chỉnh 6cm",
        "Tay vịn": "Nâng hạ 3D",
        "Chân ghế": "Nylon 340#",
        "Chất liệu lưng": "Lưới thông thoáng"
      },
      "en": {
        "Brand": "DSG",
        "Product code": "LRC-186A",
        "Warranty": "24 months",
        "Headrest": "6cm adjustable",
        "Armrests": "3D height-adjustable",
        "Legs": "340# nylon",
        "Backrest material": "Breathable mesh"
      }
    }
  },
  {
    "slug": "ghe-luoi-gl342",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 3710000,
    "image": "/products/ghe-luoi-gl342.jpg",
    "name": {
      "vi": "Ghế lưới GL342",
      "en": "GL342 Mesh Chair"
    },
    "tagline": {
      "vi": "Ghế lưới GL342 là một chiếc ghế xoay cao cấp dành cho lãnh đạo, thiết kế theo nguyên tắc công thái...",
      "en": "The GL342 mesh chair is a premium swivel chair for executives, designed on ergonomic principles."
    },
    "description": {
      "vi": "Ghế lưới GL342 là một chiếc ghế xoay cao cấp dành cho lãnh đạo, thiết kế theo nguyên tắc công thái học. Sản phẩm kết hợp khung tựa nhựa cứng cáp với lưới thoáng khí, đảm bảo sự thoải mái và bảo vệ sức khỏe người dùng. Ghế có tính năng điều chỉnh độ cao, độ ngã, tay vịn nâng hạ và xoay 360 độ, phù hợp cho môi trường văn phòng hiện đại.",
      "en": "The GL342 mesh chair is a premium swivel chair for executives, designed on ergonomic principles. It combines a sturdy plastic backrest frame with breathable mesh, ensuring comfort and protecting user health. The chair features height adjustment, recline adjustment, height-adjustable armrests, and 360-degree rotation, suited to modern office environments."
    },
    "benefits": {
      "vi": [
        "Thiết kế công thái học: lưng tựa cong ôm theo mô cột sống, nâng đỡ vùng lưng hiệu quả",
        "Chất liệu lưới thoáng khí: hạn chế tích tụ mồ hôi, bảo vệ vệ sinh da",
        "Điều chỉnh linh hoạt: nâng hạ độ cao, điều chỉnh độ ngả, tay vịn hình chữ T",
        "Di chuyển đa hướng: xoay 360 độ với bánh xe êm ái",
        "Gam màu đen thanh lịch: dễ phối hợp với nội thất, thể hiện sự mạnh mẽ",
        "Tuổi thọ cao: sản xuất trên dây chuyền hiện đại, bảo hành 12 tháng"
      ],
      "en": [
        "Ergonomic design: curved backrest following the spine's contour, effectively supporting the back",
        "Breathable mesh material: limits sweat buildup, protecting skin hygiene",
        "Flexible adjustment: height lift, recline adjustment, T-shaped armrests",
        "Multi-directional mobility: 360-degree rotation with smooth-rolling casters",
        "Elegant black tone: easy to pair with interiors, conveying a strong presence",
        "Long lifespan: produced on a modern production line, 12-month warranty"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "Nội Thất The One",
        "Loại ghế": "Ghế lưới lãnh đạo cao cấp",
        "Kích thước rộng": "670 mm",
        "Kích thước sâu": "680-900 mm",
        "Kích thước cao": "1050-1130 mm",
        "Khung tựa": "Nhựa bọc vải lưới",
        "Đệm ngồi": "Nhựa bọc vải lưới",
        "Chân": "Thép mạ",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "The One Furniture",
        "Chair type": "Premium executive mesh chair",
        "Width": "670 mm",
        "Depth": "680-900 mm",
        "Height": "1050-1130 mm",
        "Backrest frame": "Mesh-covered plastic",
        "Seat cushion": "Mesh-covered plastic",
        "Legs": "Plated steel",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-luoi-gl339",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 3680000,
    "image": "/products/ghe-luoi-gl339.jpg",
    "name": {
      "vi": "Ghế lưới GL339",
      "en": "GL339 Mesh Chair"
    },
    "tagline": {
      "vi": "Ghế lưới GL339 là mẫu ghế văn phòng công thái học từ thương hiệu The One, thiết kế hiện đại với các...",
      "en": "The GL339 mesh chair is an ergonomic office chair from The One brand, featuring a modern design..."
    },
    "description": {
      "vi": "Ghế lưới GL339 là mẫu ghế văn phòng công thái học từ thương hiệu The One, thiết kế hiện đại với các tính năng thoải mái. Sản phẩm chú trọng thiết kế ergonomic hỗ trợ tư thế đúng chuẩn cho 8 giờ làm việc, với tựa đầu điều chỉnh, lưng cong, đệm mút chất lượng và mép vát giảm áp lực đùi.",
      "en": "The GL339 mesh chair is an ergonomic office chair from The One brand, featuring a modern design with comfort-focused features. It emphasizes ergonomic design supporting correct posture through 8-hour workdays, with an adjustable headrest, curved backrest, quality foam cushion, and a contoured edge that reduces thigh pressure."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic: lưng cong hỗ trợ cổ, đệm ngồi định hình phân bổ trọng lượng đều",
        "Bộ phận điều chỉnh: chiều cao ghế, cơ chế ngả nhiều góc độ, tay vịn di động",
        "Chất liệu lưới: thoáng khí, hạn chế tích nhiệt và bụi bẩn",
        "Xoay 360 độ với piston êm ái, dễ dàng di chuyển",
        "Chất liệu cao cấp: khung nhựa, chân thép mạ, lưới bền bỉ",
        "Bảo hành 12 tháng"
      ],
      "en": [
        "Ergonomic design: curved backrest supporting the neck, contoured seat cushion for even weight distribution",
        "Adjustable components: seat height, multi-angle recline mechanism, movable armrests",
        "Mesh material: breathable, limiting heat buildup and dust",
        "360-degree rotation with a smooth piston for easy mobility",
        "Premium materials: plastic frame, chrome-plated legs, durable mesh",
        "12-month warranty"
      ]
    },
    "specs": {
      "vi": {
        "Rộng": "650 mm",
        "Sâu": "725-995 mm",
        "Cao": "1170-1250 mm",
        "Khung": "Nhựa",
        "Tựa lưng": "Vải lưới",
        "Tay vịn": "Nhựa, điều chỉnh",
        "Chân": "Thép mạ chrome",
        "Đệm ngồi": "Mút đàn hồi tốt",
        "Màu sắc tùy chọn": "Vải, da CN, PVC",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Width": "650 mm",
        "Depth": "725-995 mm",
        "Height": "1170-1250 mm",
        "Frame": "Plastic",
        "Backrest": "Mesh fabric",
        "Armrests": "Plastic, adjustable",
        "Legs": "Chrome-plated steel",
        "Seat cushion": "Highly resilient foam",
        "Optional colors": "Fabric, Chinese leather, PVC",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-giam-doc-ggd-17-00",
    "category": "executive",
    "featured": true,
    "priceFromVnd": 11747000,
    "image": "/products/ghe-giam-doc-ggd-17-00.jpg",
    "name": {
      "vi": "Ghế Giám Đốc GGD-17-00",
      "en": "GGD-17-00 Executive Chair"
    },
    "tagline": {
      "vi": "Ghế giám đốc GGD-17-00 từ Nội Thất Xuân Hòa là một mẫu ghế xoay cao cấp được thiết kế theo phong...",
      "en": "The GGD-17-00 executive chair from Xuan Hoa Furniture is a premium swivel chair with a modern style."
    },
    "description": {
      "vi": "Ghế giám đốc GGD-17-00 từ Nội Thất Xuân Hòa là một mẫu ghế xoay cao cấp được thiết kế theo phong cách hiện đại. Sản phẩm này hỗ trợ tư thế ngồi khoa học với công suất điều chỉnh linh hoạt, phù hợp cho không gian làm việc của lãnh đạo và các cấp quản lý.",
      "en": "The GGD-17-00 executive chair from Xuan Hoa Furniture is a premium swivel chair with a modern style. It supports scientifically correct sitting posture with flexible adjustment capability, ideal for executive and managerial workspaces."
    },
    "benefits": {
      "vi": [
        "Lưng tựa cong với tựa đầu, có gối đầu thoải mái",
        "Vải lưới thoáng khí trên lưng tựa, cùng mặt ngồi bọc da giả dày dặn",
        "Tay ghế bọc PU thiết kế kiểu chữ T an toàn",
        "Chân xoay có piston nâng hạ và bánh xe di chuyển",
        "Hỗ trợ điều chỉnh độ cao và xoay chuyển dễ dàng",
        "Khả năng chịu lực tốt với hợp kim nhôm"
      ],
      "en": [
        "Curved backrest with headrest, including a comfortable head cushion",
        "Breathable mesh on the backrest paired with a thick faux-leather seat",
        "PU-covered T-shaped armrests for safety",
        "Swivel legs with height-adjustment piston and casters",
        "Easy height adjustment and rotation",
        "Strong load capacity thanks to the aluminum alloy build"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "Nội Thất Xuân Hòa",
        "Kích thước": "670 x (490-570) x (1180-1260) mm",
        "Chất liệu": "Lưới, hợp kim nhôm",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "Xuan Hoa Furniture",
        "Dimensions": "670 x (490-570) x (1180-1260) mm",
        "Material": "Mesh, aluminum alloy",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-giam-doc-ggd-15-00",
    "category": "executive",
    "featured": false,
    "priceFromVnd": 9991000,
    "image": "/products/ghe-giam-doc-ggd-15-00.jpg",
    "name": {
      "vi": "Ghế giám đốc GGD-15-00",
      "en": "GGD-15-00 Executive Chair"
    },
    "tagline": {
      "vi": "Ghế giám đốc GGD-15-00 là mẫu ghế lưới cao cấp từ thương hiệu Xuân Hòa, thiết kế dành cho không...",
      "en": "The GGD-15-00 executive chair is a premium mesh chair from the Xuan Hoa brand, designed for..."
    },
    "description": {
      "vi": "Ghế giám đốc GGD-15-00 là mẫu ghế lưới cao cấp từ thương hiệu Xuân Hòa, thiết kế dành cho không gian làm việc của cấp quản lý. Ghế kết hợp thẩm mỹ hiện đại với các tính năng công thái học, có lưng tựa và mặt ngồi bằng lưới thoáng khí phù hợp làm việc lâu dài. Sản phẩm tích hợp tựa đầu điều chỉnh, tay vịn 3D, và chân hợp kim nhôm có bánh xe di chuyển.",
      "en": "The GGD-15-00 executive chair is a premium mesh chair from the Xuan Hoa brand, designed for managerial workspaces. It combines modern aesthetics with ergonomic features, featuring a breathable mesh backrest and seat suited for long working hours. The chair includes an adjustable headrest, 3D armrests, and aluminum alloy legs with casters."
    },
    "benefits": {
      "vi": [
        "Chất liệu lưới thoáng khí ngăn tích nhiệt và mùi khi làm việc lâu",
        "Tựa đầu điều chỉnh giảm áp lực lên cổ và vai",
        "Tay vịn 3D nâng hạ, xoay trái/phải, khung nhôm hình chữ T",
        "Hỗ trợ ergonomic với bảng lưng rộng nâng đỡ toàn diện vùng thắt lưng, đệm ngồi thiết kế cong",
        "Chân đế hợp kim nhôm đúc nguyên khối chống biến dạng, chống mài mòn",
        "Xoay linh hoạt với chân đế vòng bi và bánh xe di chuyển êm ái"
      ],
      "en": [
        "Breathable mesh material preventing heat and odor buildup during long use",
        "Adjustable headrest reducing pressure on the neck and shoulders",
        "3D armrests with height adjustment, left/right rotation, T-shaped aluminum frame",
        "Ergonomic support with a wide backrest panel offering comprehensive lumbar support and a contoured seat cushion",
        "One-piece cast aluminum alloy leg base resistant to deformation and wear",
        "Smooth rotation on a bearing-equipped leg base with easy-rolling casters"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "Nội Thất Xuân Hòa",
        "Mã sản phẩm": "GGD-15-00",
        "Kích thước (RxSxC)": "670 × (490-570) × (1100-1180) mm",
        "Chất liệu": "Lưới, hợp kim nhôm",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Brand": "Xuan Hoa Furniture",
        "Product code": "GGD-15-00",
        "Dimensions (WxDxH)": "670 x (490-570) x (1100-1180) mm",
        "Material": "Mesh, aluminum alloy",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-giam-doc-ggd-10-00",
    "category": "executive",
    "featured": false,
    "priceFromVnd": 8413000,
    "image": "/products/ghe-giam-doc-ggd-10-00.jpg",
    "name": {
      "vi": "Ghế giám đốc GGD-10-00",
      "en": "GGD-10-00 Executive Chair"
    },
    "tagline": {
      "vi": "Ghế giám đốc GGD-10-00 là mẫu ghế xoay công thái học dành cho cấp quản lý cao cấp.",
      "en": "The GGD-10-00 executive chair is an ergonomic swivel chair for senior management."
    },
    "description": {
      "vi": "Ghế giám đốc GGD-10-00 là mẫu ghế xoay công thái học dành cho cấp quản lý cao cấp. Sản phẩm mang lại chỗ ngồi thoải mái nhờ chất liệu thoáng khí và thiết kế hỗ trợ khoa học, giúp giảm các vấn đề sức khỏe văn phòng do ngồi lâu.",
      "en": "The GGD-10-00 executive chair is an ergonomic swivel chair for senior management. It offers a comfortable seat thanks to breathable material and a scientifically supportive design, helping reduce office-related health issues caused by prolonged sitting."
    },
    "benefits": {
      "vi": [
        "Lưng lưới ergonomic tích hợp tựa đầu hỗ trợ vùng cổ đúng chuẩn",
        "Lưng tựa cong ôm theo đường cong cột sống và hỗ trợ lưng dưới",
        "Tay vịn 3D điều chỉnh, bề mặt bọc PU êm ái",
        "Cơ chế ngả với chức năng điều chỉnh độ nghiêng",
        "Đệm ngồi trượt tới trước, bọc mút mềm với vải mềm mại",
        "Chân hợp kim nhôm chịu tải trọng tốt",
        "Bánh xe xoay êm ái, không gây tiếng ồn",
        "Tăng cường lưu thông máu nhờ thiết kế lưới thoáng khí"
      ],
      "en": [
        "Ergonomic mesh backrest with an integrated headrest properly supporting the neck",
        "Curved backrest following the spine's contour and supporting the lower back",
        "Adjustable 3D armrests with a comfortable PU-covered surface",
        "Recline mechanism with tilt-angle adjustment",
        "Forward-sliding seat cushion covered in soft foam and fabric",
        "Aluminum alloy legs with strong load capacity",
        "Smooth-rotating, silent casters",
        "Improves blood circulation thanks to the breathable mesh design"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "Xuân Hòa",
        "Mã sản phẩm": "GGD-10-00",
        "Kích thước": "740 × 540 × (1190-1280) mm",
        "Chất liệu": "Lưới, vải, hợp kim nhôm",
        "Bảo hành": "12 tháng",
        "Tay vịn": "Chữ T, điều chỉnh 3 chiều",
        "Bánh xe": "Xoay êm, giảm tiếng ồn"
      },
      "en": {
        "Brand": "Xuan Hoa",
        "Product code": "GGD-10-00",
        "Dimensions": "740 x 540 x (1190-1280) mm",
        "Material": "Mesh, fabric, aluminum alloy",
        "Warranty": "12 months",
        "Armrests": "T-shaped, 3-directional adjustment",
        "Casters": "Smooth rotation, noise reduction"
      }
    }
  },
  {
    "slug": "ghe-cong-thai-hoc-c960a",
    "category": "ergonomic",
    "featured": true,
    "priceFromVnd": 7880000,
    "image": "/products/ghe-cong-thai-hoc-c960a.jpg",
    "name": {
      "vi": "Ghế Công thái học C960A",
      "en": "C960A Ergonomic Chair"
    },
    "tagline": {
      "vi": "Ghế công thái học C960A đạt chuẩn Ergonomics, được thiết kế để bảo vệ sức khỏe người dùng và phòng...",
      "en": "The C960A ergonomic chair meets Ergonomics standards, designed to protect user health and help..."
    },
    "description": {
      "vi": "Ghế công thái học C960A đạt chuẩn Ergonomics, được thiết kế để bảo vệ sức khỏe người dùng và phòng tránh các bệnh văn phòng. Ghế có chân xoay cùng lưng tựa lưới phù hợp khí hậu nóng, mang lại sự thoải mái và cải thiện hiệu suất làm việc nhờ thiết kế thoáng khí và cấu trúc chăm chút.",
      "en": "The C960A ergonomic chair meets Ergonomics standards, designed to protect user health and help prevent common office ailments. It features swivel legs and a mesh backrest suited to hot climates, delivering comfort and improved work performance through its breathable design and carefully crafted structure."
    },
    "benefits": {
      "vi": [
        "Lưng tựa lưới chống tích nhiệt, thoáng khí giảm mồ hôi ở tay và lưng",
        "Hỗ trợ thắt lưng cong theo đường cong tự nhiên của cột sống",
        "Đệm ngồi hình giọt nước nâng đỡ xương chậu, giảm áp lực lên đùi",
        "Tựa đầu bọc da PU rộng rãi, thoải mái hỗ trợ cổ và cột sống trên",
        "Tay ghế chữ T điều chỉnh độ cao, tối ưu không gian bàn làm việc",
        "Khung thép với bánh xe nhựa, chống ăn mòn, di chuyển êm ái",
        "Thiết kế hiện đại phù hợp không gian gia đình hoặc văn phòng"
      ],
      "en": [
        "Heat-resistant, breathable mesh backrest reducing sweat on the arms and back",
        "Lumbar support curved to follow the spine's natural contour",
        "Teardrop-shaped seat cushion supporting the pelvis and reducing thigh pressure",
        "Spacious PU-leather headrest comfortably supporting the neck and upper spine",
        "T-shaped armrests with height adjustment, optimizing desk space",
        "Steel frame with plastic casters, corrosion-resistant and smooth-rolling",
        "Modern design suited to both home and office spaces"
      ]
    },
    "specs": {
      "vi": {
        "Mã sản phẩm": "C960A",
        "Xuất xứ": "Nội Thất Đông Sài Gòn (Việt Nam)",
        "Màu sắc": "Đen, Đỏ, Ghi",
        "Bảo hành": "24 tháng",
        "Chất liệu lưng tựa": "Vải lưới, khung nhựa",
        "Chất liệu đệm ngồi": "Lưới cong dạng giọt nước",
        "Chất liệu tựa đầu": "Da PU",
        "Chất liệu tay ghế": "Nhựa hình chữ T",
        "Chân/bánh xe": "Khung thép, bánh xe nhựa"
      },
      "en": {
        "Product code": "C960A",
        "Origin": "Dong Sai Gon Furniture (Vietnam)",
        "Color": "Black, Red, Grey",
        "Warranty": "24 months",
        "Backrest material": "Mesh fabric, plastic frame",
        "Seat cushion material": "Teardrop-shaped curved mesh",
        "Headrest material": "PU leather",
        "Armrest material": "T-shaped plastic",
        "Legs/casters": "Steel frame, plastic casters"
      }
    }
  },
  {
    "slug": "ghe-luoi-xoay-c300h",
    "category": "ergonomic",
    "featured": false,
    "priceFromVnd": 2682000,
    "image": "/products/ghe-luoi-xoay-c300h.jpg",
    "name": {
      "vi": "Ghế Lưới Xoay C300H",
      "en": "C300H Swivel Mesh Chair"
    },
    "tagline": {
      "vi": "Ghế lưới xoay C300H là mẫu ghế văn phòng hiện đại kết hợp thiết kế tối giản với sự thoải mái cao...",
      "en": "The C300H swivel mesh chair is a modern office chair combining minimalist design with premium..."
    },
    "description": {
      "vi": "Ghế lưới xoay C300H là mẫu ghế văn phòng hiện đại kết hợp thiết kế tối giản với sự thoải mái cao cấp. Ghế có tựa lưng điều chỉnh nhiều góc ngả, hỗ trợ lưng công thái học bằng lưới, và đệm ngồi có thiết kế hình giọt nước. Ghế tích hợp gối tựa cổ, tay ghế chữ T, và chân đế 5 cánh chắc chắn với chân thép mạ Cr-Ni cùng bánh xe nylon di chuyển êm ái.",
      "en": "The C300H swivel mesh chair is a modern office chair combining minimalist design with premium comfort. It features a backrest adjustable to multiple recline angles, ergonomic mesh back support, and a teardrop-shaped seat cushion. The chair integrates a neck support cushion, T-shaped armrests, and a sturdy five-star base with Cr-Ni plated legs and smooth-rolling nylon casters."
    },
    "benefits": {
      "vi": [
        "Tựa lưng linh hoạt hỗ trợ nhiều góc ngả để thư giãn khi làm việc",
        "Lưng lưới thoáng khí với độ đàn hồi tốt giảm căng thẳng khi sử dụng lâu",
        "Gối tựa cổ công thái học hỗ trợ hiệu quả vùng cổ, giảm mỏi",
        "Chất liệu cao cấp kết hợp lưới, nhựa và thép mạ tạo độ bền cao",
        "Điều chỉnh chiều cao dễ dàng bằng piston khí nén phù hợp nhiều vóc dáng",
        "Di chuyển êm ái với chân đế 5 cánh và bánh xe nylon"
      ],
      "en": [
        "Flexible backrest supporting multiple recline angles for relaxation while working",
        "Breathable, highly resilient mesh backrest reducing strain during long use",
        "Ergonomic neck support cushion effectively easing neck fatigue",
        "Premium materials combining mesh, plastic, and plated steel for high durability",
        "Easy height adjustment via pneumatic piston, suiting a range of body types",
        "Smooth mobility with a five-star base and nylon casters"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "610 x 560 x 1150-1280 mm",
        "Chất liệu": "Khung nhựa bọc vải, chân thép mạ Ni-Cr",
        "Tay ghế": "Hình chữ T",
        "Tựa lưng": "Vải lưới thoáng khí",
        "Xuất xứ": "DSG Group Furniture",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Dimensions": "610 x 560 x 1150-1280 mm",
        "Material": "Fabric-covered plastic frame, Ni-Cr plated steel legs",
        "Armrests": "T-shaped",
        "Backrest": "Breathable mesh fabric",
        "Origin": "DSG Group Furniture",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-c350ht",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 3053000,
    "image": "/products/ghe-xoay-hien-dai-c350ht.jpg",
    "name": {
      "vi": "Ghế Xoay Hiện Đại C350HT",
      "en": "C350HT Modern Swivel Chair"
    },
    "tagline": {
      "vi": "Ghế xoay hiện đại C350HT là mẫu ghế văn phòng công thái học với tựa lưng lưới và đệm êm thoáng khí,...",
      "en": "The C350HT modern swivel chair is an ergonomic office chair with a mesh backrest and breathable..."
    },
    "description": {
      "vi": "Ghế xoay hiện đại C350HT là mẫu ghế văn phòng công thái học với tựa lưng lưới và đệm êm thoáng khí, phù hợp cho cả quản lý và nhân viên. Ghế nhấn mạnh phong cách hiện đại chuyên nghiệp, kết hợp nguyên lý ergonomic phù hợp với khí hậu nhiệt đới.",
      "en": "The C350HT modern swivel chair is an ergonomic office chair with a mesh backrest and breathable cushioning, suitable for both managers and staff. It emphasizes a modern, professional style combined with ergonomic principles suited to tropical climates."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic: tựa lưng cong với khay đỡ cổ và hỗ trợ thắt lưng theo cấu trúc cột sống",
        "Chất liệu thoáng khí: vải lưới chống tích nhiệt, phù hợp khí hậu nhiệt đới Việt Nam",
        "Công nghệ thoải mái: đệm ngồi định hình chống thấm nước, giảm áp lực lên đùi",
        "Kết cấu bền bỉ: tay vịn và chân đế nhựa trắng gia cố cho sử dụng hàng ngày",
        "Khả năng điều chỉnh: nâng hạ độ cao và xoay 360° bằng cần gạt",
        "Vẻ ngoài chuyên nghiệp: phối màu lưới và khung trắng thanh lịch phù hợp văn phòng"
      ],
      "en": [
        "Ergonomic design: curved backrest with a neck support tray and lumbar support following the spine's structure",
        "Breathable material: heat-resistant mesh fabric, suited to Vietnam's tropical climate",
        "Comfort technology: contoured, water-resistant seat cushion reducing thigh pressure",
        "Durable structure: reinforced white plastic armrests and leg base for daily use",
        "Adjustability: height lift and 360° rotation via lever",
        "Professional look: elegant mesh and white frame color combination suited to office settings"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "610 x 560 x 1150-1280 mm",
        "Chất liệu chân": "Nhựa trắng cao cấp",
        "Bọc đệm": "Đệm xanh, lưng lưới ghi",
        "Tựa đầu": "Khung nhựa bọc lưới",
        "Tay ghế": "Nhựa hình chữ T",
        "Bánh xe": "5 bánh, có gai",
        "Xuất xứ": "DSG Group Furniture",
        "Bảo hành": "24 tháng"
      },
      "en": {
        "Dimensions": "610 x 560 x 1150-1280 mm",
        "Leg material": "Premium white plastic",
        "Upholstery": "Blue cushion, grey mesh backrest",
        "Headrest": "Mesh-covered plastic frame",
        "Armrests": "T-shaped plastic",
        "Casters": "5 casters, with treads",
        "Origin": "DSG Group Furniture",
        "Warranty": "24 months"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-ch302a",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 3064000,
    "image": "/products/ghe-xoay-hien-dai-ch302a.jpg",
    "name": {
      "vi": "Ghế Xoay Hiện Đại CH302A",
      "en": "CH302A Modern Swivel Chair"
    },
    "tagline": {
      "vi": "Ghế văn phòng hiện đại với tựa lưng lưới và hỗ trợ tựa đầu, thiết kế mang lại sự thoải mái công...",
      "en": "A modern office chair with a mesh backrest and headrest support, designed to deliver ergonomic..."
    },
    "description": {
      "vi": "Ghế văn phòng hiện đại với tựa lưng lưới và hỗ trợ tựa đầu, thiết kế mang lại sự thoải mái công thái học trong suốt thời gian làm việc dài. Có tính năng điều chỉnh độ cao, ngả lưng, và chất liệu thoáng khí hạn chế tích nhiệt.",
      "en": "A modern office chair with a mesh backrest and headrest support, designed to deliver ergonomic comfort throughout long working hours. It features height adjustment, recline function, and breathable material that limits heat buildup."
    },
    "benefits": {
      "vi": [
        "Tựa đầu hỗ trợ nghỉ ngơi khi giải lao và thư giãn",
        "Tựa lưng lưới thoáng khí giúp lưu thông không khí và tạo cảm giác thoải mái",
        "Thiết kế ergonomic: lưng tựa cong ngăn mỏi lưng dưới",
        "Chất liệu cao cấp: tay ghế nhựa hình chữ T và chân đế thép chất lượng cao",
        "Điều chỉnh độ cao bằng hệ thống piston khí nén",
        "Di chuyển dễ dàng với chân đế có bánh xe"
      ],
      "en": [
        "Headrest supporting rest during breaks and relaxation",
        "Breathable mesh backrest improving airflow and comfort",
        "Ergonomic design: curved backrest preventing lower back fatigue",
        "Premium materials: T-shaped plastic armrests and high-quality steel leg base",
        "Height adjustment via pneumatic piston system",
        "Easy mobility with a caster-equipped leg base"
      ]
    },
    "specs": {
      "vi": {
        "Rộng": "630 mm",
        "Sâu": "550 mm",
        "Cao": "1145-1245 mm",
        "Tay ghế": "Nhựa, hình chữ T",
        "Chân đế": "Thép mạ chrome",
        "Chất liệu tựa lưng": "Lưới",
        "Đệm ngồi": "Mút bọc vải lưới"
      },
      "en": {
        "Width": "630 mm",
        "Depth": "550 mm",
        "Height": "1145-1245 mm",
        "Armrests": "Plastic, T-shaped",
        "Leg base": "Chrome-plated steel",
        "Backrest material": "Mesh",
        "Seat cushion": "Foam covered in mesh fabric"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-ch230a",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 2852000,
    "image": "/products/ghe-xoay-hien-dai-ch230a.jpg",
    "name": {
      "vi": "Ghế Xoay Hiện Đại CH230A",
      "en": "CH230A Modern Swivel Chair"
    },
    "tagline": {
      "vi": "Mẫu ghế văn phòng CH230A từ DSG GROUP kết hợp thiết kế hiện đại với chất liệu lưới thoáng mát, mang...",
      "en": "The CH230A office chair from DSG GROUP combines a modern design with cool, breathable mesh..."
    },
    "description": {
      "vi": "Mẫu ghế văn phòng CH230A từ DSG GROUP kết hợp thiết kế hiện đại với chất liệu lưới thoáng mát, mang lại sự thoải mái và an toàn cho người sử dụng trong môi trường làm việc chuyên nghiệp.",
      "en": "The CH230A office chair from DSG GROUP combines a modern design with cool, breathable mesh material, delivering comfort and safety for users in a professional work environment."
    },
    "benefits": {
      "vi": [
        "Thoải mái: lưới cao cấp với lỗ thoát khí, tựa đầu hỗ trợ giải lao",
        "An toàn sức khỏe: tựa lưng cong bắt buộc tư thế ngồi khoa học, mặt ngồi lõm có mép vát tròn",
        "Thiết kế hiện đại: tay vịn chữ T độc đáo, chân xoay 360° với bánh xe di chuyển thuận tiện",
        "Chất lượng cao: chân thép mạ chống hoen rỉ, cần hơi điều khiển độ cao"
      ],
      "en": [
        "Comfort: premium mesh with ventilation holes, headrest supporting rest breaks",
        "Health and safety: curved backrest enforcing a scientifically correct sitting posture, concave seat with a rounded contoured edge",
        "Modern design: distinctive T-shaped armrests, 360° swiveling legs with convenient casters",
        "High quality: rust-resistant plated steel legs, pneumatic lever for height control"
      ]
    },
    "specs": {
      "vi": {
        "Thương hiệu": "Nội thất DSG Group",
        "Kích thước": "650 x 640 x 1150-1250 mm",
        "Chất liệu": "Chân thép mạ, lưng lưới, khung nhựa",
        "Màu sắc": "Đệm đen với lưới xanh; Đen",
        "Tay ghế": "Nhựa hình chữ T",
        "Tính năng đặc biệt": "Hỗ trợ tựa đầu"
      },
      "en": {
        "Brand": "DSG Group Furniture",
        "Dimensions": "650 x 640 x 1150-1250 mm",
        "Material": "Plated steel legs, mesh backrest, plastic frame",
        "Color": "Black cushion with blue mesh; Black",
        "Armrests": "T-shaped plastic",
        "Special feature": "Headrest support"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-ch198a",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 3339000,
    "image": "/products/ghe-xoay-hien-dai-ch198a.jpg",
    "name": {
      "vi": "Ghế Xoay Văn Phòng CH198A",
      "en": "CH198A Swivel Office Chair"
    },
    "tagline": {
      "vi": "Ghế CH198A là mẫu ghế văn phòng công thái học dành cho không gian làm việc thoải mái.",
      "en": "The CH198A is an ergonomic office chair designed for a comfortable workspace."
    },
    "description": {
      "vi": "Ghế CH198A là mẫu ghế văn phòng công thái học dành cho không gian làm việc thoải mái. Ghế có tựa lưng cao kèm tựa đầu, lưng bọc lưới thông thoáng, và hỗ trợ thắt lưng dạng cong để duy trì tư thế đúng chuẩn khi làm việc lâu. Ghế tích hợp tay vịn điều chỉnh, chân đế 5 cánh, và hệ thống khí nén nâng cao cấp. Chất liệu kết hợp lưới thoáng khí, đệm mút đúc và các chi tiết thép đánh bóng.",
      "en": "The CH198A is an ergonomic office chair designed for a comfortable workspace. It features a tall backrest with headrest, breathable mesh back covering, and curved lumbar support to maintain correct posture during long working hours. The chair includes adjustable armrests, a five-star leg base, and a premium pneumatic lift system. Materials combine breathable mesh, molded foam cushioning, and polished steel details."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic: tựa lưng theo đường cong hỗ trợ cột sống, giảm mỏi lưng dưới",
        "Lưng lưới thoáng khí tạo sự thông thoáng, mát mẻ, hạn chế tích nhiệt khi làm việc lâu",
        "Điều chỉnh độ cao: hệ thống khí nén cho phép tùy chỉnh chiều cao ghế theo nhu cầu",
        "Mép ghế giảm áp lực: bề mặt ngồi cong giảm áp lực lên đùi, tránh tê mỏi",
        "Thẩm mỹ chuyên nghiệp: chân đế 5 cánh sao viền nhựa mang phong cách văn phòng hiện đại",
        "Kết cấu bền bỉ: khung thép chống oxy hóa, đệm mút đảm bảo thoải mái lâu dài"
      ],
      "en": [
        "Ergonomic design: curved backrest supporting the spine, reducing lower back fatigue",
        "Breathable mesh backrest creating airflow, coolness, and limiting heat buildup during long work sessions",
        "Height adjustment: pneumatic system allows customizing chair height as needed",
        "Pressure-reducing seat edge: curved seating surface reduces thigh pressure and numbness",
        "Professional aesthetics: five-star plastic-trimmed leg base with a modern office style",
        "Durable structure: oxidation-resistant steel frame, foam cushion ensuring long-lasting comfort"
      ]
    },
    "specs": {
      "vi": {
        "Rộng": "490 mm",
        "Sâu": "510 mm",
        "Cao": "1160-1290 mm",
        "Chất liệu đệm ngồi": "Mút đúc",
        "Chất liệu tựa lưng": "Vải lưới chống tích nhiệt",
        "Khung": "Thép đánh bóng, chống ăn mòn",
        "Màu sắc": "Đen",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Width": "490 mm",
        "Depth": "510 mm",
        "Height": "1160-1290 mm",
        "Seat cushion material": "Molded foam",
        "Backrest material": "Heat-resistant mesh fabric",
        "Frame": "Polished, corrosion-resistant steel",
        "Color": "Black",
        "Warranty": "12 months"
      }
    }
  },
  {
    "slug": "ghe-xoay-hien-dai-ch163a",
    "category": "swivel",
    "featured": false,
    "priceFromVnd": 4050000,
    "image": "/products/ghe-xoay-hien-dai-ch163a.jpg",
    "name": {
      "vi": "Ghế xoay hiện đại CH163A",
      "en": "CH163A Modern Swivel Chair"
    },
    "tagline": {
      "vi": "Ghế xoay văn phòng CH163A là một mẫu ghế hiện đại với thiết kế đơn giản nhưng chuyên nghiệp.",
      "en": "The CH163A swivel office chair is a modern chair with a simple yet professional design."
    },
    "description": {
      "vi": "Ghế xoay văn phòng CH163A là một mẫu ghế hiện đại với thiết kế đơn giản nhưng chuyên nghiệp. Sản phẩm kết hợp tính năng ergonomic với thẩm mỹ cao, phù hợp cho các không gian làm việc từ phòng giám đốc đến khu vực sảnh chờ. Tựa lưới thoáng mát, đệm mút đúc êm ái, và các chi tiết được bo tròn tạo sự thoải mái cho người sử dụng trong suốt ngày làm việc.",
      "en": "The CH163A swivel office chair is a modern chair with a simple yet professional design. It combines ergonomic function with high aesthetics, suited to spaces ranging from executive offices to waiting areas. The cool mesh backrest, comfortable molded foam cushion, and rounded details provide comfort for users throughout the workday."
    },
    "benefits": {
      "vi": [
        "Thiết kế ergonomic: tựa cong ôm lưng, hỗ trợ cột sống tối ưu",
        "Chất liệu lưới thoáng mát: chống tích nhiệt, có độ đàn hồi cao",
        "Đệm ghế vừa vặn: mút đúc mềm mại, không gây bí bách khi ngồi lâu",
        "Mép ghế kiểu thác nước: giảm áp lực lên đùi, cải thiện tuần hoàn máu",
        "Tay ghế điều chỉnh: hình chữ T cố định, có thể nâng hạ độ cao",
        "Chân ghế 5 cánh: bánh xe tiện dụng cho di chuyển dễ dàng",
        "Cần hơi điều chỉnh: nâng cao độ cao và ngả về sau để thư giãn"
      ],
      "en": [
        "Ergonomic design: curved backrest hugging the back, optimally supporting the spine",
        "Cool, breathable mesh material: heat-resistant with high elasticity",
        "Well-fitted cushion: soft molded foam that doesn't feel stuffy during long sitting",
        "Waterfall-edge seat: reduces thigh pressure and improves blood circulation",
        "Adjustable armrests: fixed T-shape, height-adjustable",
        "Five-star chair legs: convenient casters for easy movement",
        "Adjustable pneumatic lever: raises height and reclines backward for relaxation"
      ]
    },
    "specs": {
      "vi": {
        "Kích thước": "610 x 650 x 1180-1255 mm",
        "Chất liệu tựa": "Lưới",
        "Chất liệu đệm": "Cao su đúc",
        "Màu sắc": "Đen",
        "Thương hiệu": "DSGGROUP",
        "Bảo hành": "12 tháng"
      },
      "en": {
        "Dimensions": "610 x 650 x 1180-1255 mm",
        "Backrest material": "Mesh",
        "Cushion material": "Molded rubber",
        "Color": "Black",
        "Brand": "DSGGROUP",
        "Warranty": "12 months"
      }
    }
  }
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
