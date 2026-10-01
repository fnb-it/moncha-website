import { NavItem } from "../types";

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: { vi: "Trang chủ", en: "Home" } },
  { id: "about", label: { vi: "Về chúng tôi", en: "About Us" } },
  { id: "products", label: { vi: "Sản phẩm", en: "Products" } },
  // { id: "office", label: { vi: "Văn phòng", en: "Tea Studio" } },
  { id: "contact", label: { vi: "Liên hệ", en: "Contact" } },
];

export const COMPANY_INFO = {
  name: {
    vi: "CÔNG TY CỔ PHẦN DỊCH VỤ FNB VIỆT NAM",
    en: "VIETNAM FNB SERVICES JOINT STOCK COMPANY",
  },
  brandName: "MONCHA — Premium Tealeaf",
  tagline: {
    vi: "Nghệ thuật trà xanh Nhật Bản",
    en: "The Art of Japanese Green Tea",
  },
  address: {
    vi: "96 Đường số 6, Phường Bình Trưng, Thành phố Hồ Chí Minh",
    en: "96 Street No. 6, Binh Trung Ward, Ho Chi Minh City, Vietnam",
  },
  mst: "0317244534",
  hotline: "0968 099 119",
  email: "info@moncha.vn",
  shopee: "https://shopee.vn/monchatealeaf",
  openingHours: {
    vi: "Thứ Hai — Thứ Bảy: 08:30 – 17:30",
    en: "Mon — Sat: 08:30 – 17:30",
  },
};

export const SITE_CONTENT = {
  hero: {
    badge: {
      vi: "100% NGUYÊN CHẤT NHẬP KHẨU TRỰC TIẾP TỪ NHẬT BẢN",
      en: "100% PURE IMPORTED DIRECTLY FROM JAPAN",
    },
    title: "MONCHA",
    subtitle: {
      vi: "Tinh hoa từ những lá trà",
      en: "The Essence of Japanese Tea",
    },
    description: {
      vi: "Một khoảng xanh bình yên giữa nhịp sống hiện đại — lành mạnh, cân bằng, và gần gũi với thiên nhiên hơn. Trải nghiệm sống chậm và an nhiên trong từng ngụm trà.",
      en: "A peaceful green sanctuary amidst modern life — healthy, balanced, and closer to nature. Experience mindful, unhurried serenity in every sip.",
    },
    ctaProducts: {
      vi: "Khám phá bộ sưu tập",
      en: "Explore Collection",
    },
    ctaStory: {
      vi: "Câu chuyện thương hiệu",
      en: "Our Story",
    },
    scrollDown: {
      vi: "Cuộn xuống",
      en: "Scroll Down",
    },
  },

  pillars: {
    title: {
      vi: "HEALTHY — ENERGY — SUSTAINABLE",
      en: "HEALTHY — ENERGY — SUSTAINABLE",
    },
    subtitle: {
      vi: "MONCHA - PREMIUM TEALEAF",
      en: "MONCHA - PREMIUM TEALEAF",
    },
    items: [
      {
        id: "healthy",
        number: "01",
        title: { vi: "HEALTHY", en: "HEALTHY" },
        sub: { vi: "Thuần khiết tự nhiên", en: "Pure & Wholesome" },
        description: {
          vi: "100% nguyên liệu tự nhiên, không màu tổng hợp, không chất bảo quản — nâng niu sức khỏe từ những điều mộc mạc và chân thực nhất.",
          en: "100% pure natural ingredients, zero artificial dyes or preservatives — nurturing health through the most honest, natural nourishment.",
        },
        image: "/index/hero-matcha.png",
      },
      {
        id: "energy",
        number: "02",
        title: { vi: "ENERGY", en: "ENERGY" },
        sub: { vi: "Tái tạo tinh thần", en: "Sustained Vitality" },
        description: {
          vi: "Từ tách matcha đến những món snack trái cây và trà, MONCHA đồng hành cùng bạn trong những khoảnh khắc cần thêm cảm hứng và năng lượng.",
          en: "From a warm cup of matcha to wholesome dried fruits and botanical teas, MONCHA accompanies you through every moment requiring renewed inspiration and vitality.",
        },
        image: "/index/matcha-latte.png",
      },
      {
        id: "sustainable",
        number: "03",
        title: { vi: "SUSTAINABLE", en: "SUSTAINABLE" },
        sub: { vi: "Hài hòa bền vững", en: "Mindful Harmony" },
        description: {
          vi: "Lựa chọn và chế biến nguyên liệu với những giá trị tự nhiên vốn có, đồng thời hướng đến cách thưởng thức hiện đại và có trách nhiệm hơn.",
          en: "Selecting and crafting ingredients honoring their natural essence, fostering a modern, mindful, and responsible way to enjoy tea.",
        },
        image: "/index/sustainable.jpg",
      },
    ],
  },

  story: {
    badge: {
      vi: "CÂU CHUYỆN CỦA CHÚNG TÔI",
      en: "OUR STORY",
    },
    heading: {
      vi: "Giao Điểm Giữa Đỉnh Cao Tự Nhiên & Văn Hóa Trà Đạo",
      en: "Where Mountain Purity Meets the Soul of Japanese Tea",
    },
    originQuote: {
      vi: "“Sống chậm để hiểu mình, sống lành để hiểu đời.”",
      en: "“Slow down to understand yourself, live wholesome to embrace life.”",
    },
    paragraphs: {
      vi: [
        "MONCHA ra đời tại Tokyo, Nhật Bản — nơi truyền thống Nhật Bản gặp gỡ nhịp sống hiện đại toàn cầu. Chúng tôi mong muốn đưa Matcha trở thành một phần dễ dàng trong cuộc sống hàng ngày của bạn — từ ly Matcha buổi sáng giúp khởi đầu ngày mới tràn đầy năng lượng, cho đến ly Latte xanh dịu nhẹ giữa giờ làm việc giúp tái tạo sự tập trung và thư giãn tinh thần.",
        "Không chỉ là một loại đồ uống, Matcha MONCHA còn là biểu tượng của lối sống lành mạnh và thanh tao. Chúng tôi tin rằng việc chăm sóc bản thân bắt đầu từ những điều nhỏ bé — và mỗi tách Matcha chính là một khoảnh khắc bình an, giúp bạn kết nối với chính mình.",
        "Hãy để MONCHA đồng hành cùng bạn trên hành trình hướng đến sức khỏe, cân bằng và vẻ đẹp tự nhiên từ bên trong.",
      ],
      en: [
        "Born in Tokyo, Japan — where ancestral Japanese traditions meet dynamic modern global lifestyles — MONCHA aims to make Matcha a natural, effortless part of your daily routine. From a restorative morning cup that awakens your senses, to a silky afternoon green latte that calms the mind and sharpens focus.",
        "Far beyond a simple drink, MONCHA Matcha represents an art of living — mindful, serene, and grounded. True self-care starts in the quietest rituals, and each warm whisked bowl is a peaceful sanctuary to reconnect with your center.",
        "Let MONCHA accompany you on this quiet journey toward radiant well-being, mindfulness, and effortless inner harmony.",
      ],
    },
  },

  craft: {
    badge: {
      vi: "NÔNG TRẠI & NGHỆ THUẬT CHẾ TÁC",
      en: "OUR FARM & ARTISAN CRAFT",
    },
    title: {
      vi: "Từ Những Búp Chè Nhật Bản Đến Chén Trà Xanh Thuần Khiết",
      en: "From Shaded Japanese Terraces to Your Sacred Tea Bowl",
    },
    description: {
      vi: "Matcha của chúng tôi được làm từ những lá trà thượng hạng, trồng và thu hái tại các nông trại được chăm sóc cẩn thận bởi những người nông dân giàu kinh nghiệm.",
      en: "Our Matcha is crafted from prized tea leaves, nurtured and harvested on shaded hillsides by multi-generational master tea growers.",
    },
    steps: [
      {
        step: "01",
        title: {
          vi: "Che Phủ Râm Tự Nhiên (Tana Shading)",
          en: "Traditional Shading (Tana Technique)",
        },
        text: {
          vi: "Từng luống chè được che phủ rèm râm từ 3-4 tuần trước ngày thu hoạch. Việc hạn chế ánh nắng trực tiếp thúc đẩy tích tụ diệp lục tố và L-theanine quý giá, tạo nên vị umami ngọt hậu êm ái.",
          en: "Bushes are carefully shaded 3-4 weeks prior to harvest. Sunlight deprivation boosts pure chlorophyll and precious L-theanine, crafting its signature sweet umami.",
        },
      },
      {
        step: "02",
        title: {
          vi: "Hái Thủ Công Tuyển Chọn",
          en: "Hand-Selected Spring Picking",
        },
        text: {
          vi: "Chỉ những búp chè non mềm nhất của vụ thu hoạch đầu xuân (First Flush) được hái cẩn trọng bằng tay để giữ nguyên vẹn tế bào lá trà tươi mát.",
          en: "Only the tenderest tips from the pristine first spring harvest are picked by hand to maintain intact cellular integrity and vibrant vitality.",
        },
      },
      {
        step: "03",
        title: {
          vi: "Hấp Nhanh & Tách Gân (Tencha)",
          en: "Gentle Steaming & Tencha Refining",
        },
        text: {
          vi: "Lá được hấp nhanh trong vài chục giây để khóa trọn sắc xanh và hoạt chất EGCG, sau đó sấy khô và tách bỏ hoàn toàn cuống gân lá, tạo thành Tencha hảo hạng.",
          en: "Flash-steamed within hours to lock in brilliant green chlorophyll and antioxidants, then destemmed to isolate only pure Tencha leaf meat.",
        },
      },
      {
        step: "04",
        title: {
          vi: "Nghiền Mịn Bằng Cối Đá Granite",
          en: "Slow Granite Stone Milling",
        },
        text: {
          vi: "Tencha được xay từ từ trên cối đá granite tự nhiên với tốc độ chỉ khoảng 30-40g mỗi giờ. Quá trình không sinh nhiệt này tạo ra lớp bột siêu mịn 5-10 micron mượt như lụa.",
          en: "Stone-milled on artisan granite wheels turning at a deliberate pace (30-40g/hr). Zero frictional heat preserves volatile aromatics and silk-fine particle texture.",
        },
      },
    ],
  },

  ritual: {
    badge: {
      vi: "LÀM THẾ NÀO ĐỂ THƯỞNG THỨC TRÀ NGON",
      en: "HOW TO ENJOY — THE TEA RITUAL",
    },
    title: {
      vi: "Cách Pha Một Chén Matcha Chuẩn Vị Nhật",
      en: "Whisking the Perfect Bowl of Ceremonial Matcha",
    },
    steps: [
      {
        num: "01",
        name: { vi: "Rây Bột Mịn", en: "Sift The Matcha" },
        desc: {
          vi: "Rây 1 gói (khoảng 1.5g) qua rây kim loại vào bát gốm để bột tơi xốp, không bị vón cục.",
          en: "Sift 1.5g of matcha powder into a ceramic chawan bowl to break up electrostatic clusters for effortless blending.",
        },
      },
      {
        num: "02",
        name: { vi: "Nước Ấm 80°C", en: "Warm Water at 80°C" },
        desc: {
          vi: "Rót khoảng 60–70ml nước ấm 80°C (không dùng nước sôi 100°C để tránh làm cháy vị ngọt thanh của trà).",
          en: "Add 60-70ml of spring water heated to 80°C (175°F). Never use rolling boiling water to protect delicate floral amino acids.",
        },
      },
      {
        num: "03",
        name: { vi: "Đánh Bọt Chữ M", en: "Whisk in M-Motion" },
        desc: {
          vi: "Dùng chổi tre Chasen đánh nhanh tay theo hình chữ M hoặc W trong 15–20 giây cho đến khi mặt trà sủi bọt ngọc bích mịn màng.",
          en: "Using a bamboo chasen whisk, whip briskly from the wrist in an M or W shape for 20 seconds until a creamy jade microfoam blooms.",
        },
      },
    ],
    tip: {
      vi: "💡 Thưởng thức nguyên bản để cảm nhận trọn vẹn vị ngọt Umami, hoặc thêm sữa hạt ấm để biến tấu thành một ly Matcha Latte êm dịu.",
      en: "💡 Enjoy straight for pure grounding mindfulness, or blend with warm oat or fresh milk for a velvety soothing Matcha Latte.",
    },
  },

  office: {
    badge: {
      vi: "KHÔNG GIAN TRẢI NGHIỆM",
      en: "OUR TEA STUDIO & SPACE",
    },
    title: {
      vi: "Điểm Chạm An Nhiên Giữa Lòng Thành Phố",
      en: "A Quiet Sanctuary of Mindfulness in the Heart of the City",
    },
    description: {
      vi: "Được thiết kế theo tinh thần tối giản hiện đại Nhật Bản (Wabi-Sabi Modern), không gian văn phòng & tea studio MONCHA là nơi bạn có thể chạm vào chất liệu tự nhiên: gỗ sáng mộc, rèm vải linen thô, gốm thủ công men tro và hương thơm thoang thoảng của trà mới đánh.",
      en: "Crafted under the warm restraint of modern Japanese wabi-sabi aesthetics, MONCHA studio embraces raw light timber, tactile natural linen, wood-fired ceramics, and the intoxicating fragrance of fresh whisked matcha.",
    },
    highlights: [
      {
        title: {
          vi: "Quầy Trải Nghiệm Matcha Tasting",
          en: "Matcha Tasting Counter",
        },
        desc: {
          vi: "Tận mắt quan sát và trực tiếp thử nghiệm các dòng bột trà nguyên chất cùng dụng cụ đánh trà truyền thống Nhật Bản.",
          en: "Experience live whisking rituals, comparative single-origin tastings, and artisan tea ceremony tools.",
        },
      },
      {
        title: {
          vi: "Góc Làm Việc Sống Chậm (Slow-Working)",
          en: "Mindful Slow-Working Corner",
        },
        desc: {
          vi: "Bàn gỗ dài ngập tràn ánh sáng tự nhiên, âm nhạc thiền êm dịu, không gian lý tưởng để tái tạo cảm hứng sáng tạo.",
          en: "Sun-drenched wooden tables, minimalist acoustics, and quiet corners curated for thoughtful, unhurried focus.",
        },
      },
      {
        title: {
          vi: "Không Gian Kết Nối B2B & Quán F&B",
          en: "B2B & Wholesale Collaboration",
        },
        desc: {
          vi: "Tiếp đón các đối tác quán cafe, nhà hàng, chuỗi F&B trao đổi giải pháp cung cấp nguyên liệu trà chuẩn Nhật Bản.",
          en: "Dedicated consulting hub for cafe founders, restaurateurs, and distribution partners sourcing authentic Japanese ingredients.",
        },
      },
    ],
  },

  contact: {
    badge: {
      vi: "KẾT NỐI VÀ HỢP TÁC",
      en: "CONNECT & WHOLESALE",
    },
    title: {
      vi: "Cùng MONCHA Lan Tỏa Văn Hóa Trà",
      en: "Begin a Conversation With Us",
    },
    description: {
      vi: "Cho dù bạn đang tìm kiếm những hũ matcha hảo hạng cho gia đình, muốn đặt lịch ghé thăm văn phòng hay mong muốn hợp tác cung ứng trà sỉ cho quán — chúng tôi luôn sẵn lòng lắng nghe bạn.",
      en: "Whether you are seeking ceremonial tins for your home ritual, reserving a tea studio visit, or exploring wholesale solutions for your F&B venture — our doors and teacups are always open.",
    },
    wholesaleBadge: {
      vi: "DÀNH CHO ĐỐI TÁC BÁN SỈ & QUÁN F&B",
      en: "WHOLESALE & HO.RE.CA PARTNERS",
    },
    wholesaleDesc: {
      vi: "Từ Matcha Nhật Bản nguyên chất đến trà và trái cây sấy tuyển chọn, MONCHA mang đến nguồn nguyên liệu ổn định, chất lượng cùng chính sách hỗ trợ linh hoạt dành cho quán cafe, nhà hàng và đối tác phân phối.",
      en: "From authentic Japanese Matcha to premium teas and dried fruits, MONCHA provides a reliable supply of high-quality ingredients, backed by flexible support policies for cafés, restaurants, and distribution partners.",
    },
    wholesaleMission: {
      vi: "Không chỉ là nhà cung cấp, chúng tôi mong muốn trở thành người đồng hành lâu dài trên hành trình phát triển thương hiệu của bạn.",
      en: "We aim to be more than just a supplier; we strive to be a long-term partner in your brand's growth journey.",
    },
  },
};
