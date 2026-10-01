import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // --- 1. MATCHA PURE ---
  {
    id: 'matcha-pure',
    category: 'matcha-pure',
    name: {
      vi: 'Bột Trà Xanh Matcha Pure',
      en: 'Matcha Pure Ceremonial Powder',
    },
    subtitle: {
      vi: '100% nguyên chất chuẩn Nhật Bản',
      en: '100% Pure Japanese Ceremonial Standard',
    },
    description: {
      vi: 'Được làm từ 100% lá trà non vùng cao, nghiền mịn theo công nghệ Nhật Bản, giữ nguyên màu xanh tươi tự nhiên cùng hương thơm thanh khiết đặc trưng. Hỗ trợ thanh lọc cơ thể, làm đẹp da, tăng cường tập trung và mang lại cảm giác tỉnh táo, thư giãn.',
      en: 'Crafted from 100% tender highland tea leaves and micro-ground using traditional Japanese technique. Preserves natural vibrant jade color and delicate refreshing aroma while promoting focus, mental clarity, and antioxidant skin wellness.',
    },
    weight: '15g (10 gói × 1.5g)',
    accentColor: '#254A21',
    accentTextColor: '#FFFFFF',
    image: '/images/products/matchaPure/matchapure.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Aichi & Shizuoka, Nhật Bản',
      en: 'Aichi & Shizuoka, Japan',
    },
    brewing: {
      vi: 'Cho 1 gói (1.5g) vào 60-70ml nước ấm (70-80°C), khuấy hoặc đánh đều cho tan hoàn toàn. Có thể dùng pha latte, làm bánh, mix sữa chua hoặc sinh tố.',
      en: 'Mix 1 stick (1.5g) with 60-70ml hot water (70-80°C), whisk thoroughly until smooth. Perfect for traditional tea, lattes, baking, or smoothies.',
    },
    features: {
      vi: ['100% Bột matcha nguyên chất', 'Không chất bảo quản, không phẩm màu', 'Chống oxy hóa mạnh nhờ EGCG', 'Gói nhỏ 1.5g tiện lợi mang theo'],
      en: ['100% Pure ceremonial matcha', 'No preservatives or artificial coloring', 'High in natural EGCG antioxidants', 'Ultra-portable 1.5g single sticks'],
    },
    ingredients: {
      vi: '100% bột trà xanh matcha nguyên chất, không phẩm màu, không chất bảo quản.',
      en: '100% pure green tea matcha powder, no artificial colorings or preservatives.',
    },
    shelfLife: {
      vi: '24 tháng kể từ ngày sản xuất. Bảo quản nơi khô ráo, tránh ánh nắng.',
      en: '24 months from manufacturing date. Store in cool, dry place away from sunlight.',
    },
  },

  // --- 2. MATCHA LATTE SERIES ---
  {
    id: 'matcha-latte-original',
    category: 'matcha-latte',
    name: {
      vi: 'Matcha Latte Nguyên Bản',
      en: 'Matcha Latte — Original',
    },
    subtitle: {
      vi: 'Thơm béo đậm đà, chuẩn gu Nhật Bản',
      en: 'Creamy, rich and authentic Japanese recipe',
    },
    description: {
      vi: 'Trải nghiệm hương vị Matcha Latte thơm béo chuẩn vị Nhật Bản ngay tại nhà! Bột trà xanh matcha nguyên chất kết hợp sữa béo cao cấp mang đến ly matcha latte đậm đà, thơm mịn, giúp tỉnh táo, thư giãn và tràn đầy năng lượng mà không gây say caffeine.',
      en: 'Enjoy café-quality Japanese Matcha Latte in just 1 minute! Premium green tea matcha blended with creamy non-dairy creamer delivers a rich, soothing latte that boosts focus and gentle all-day vitality.',
    },
    weight: '180g (12 gói × 15g)',
    accentColor: '#2E5A27',
    accentTextColor: '#FFFFFF',
    image: '/images/products/matchaLatte/lattenguyenban.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Cho 1 gói (15g) vào ly, thêm 120-150ml nước nóng (80-90°C), khuấy đều. Thêm đá hoặc sữa tươi tùy thích. Ngon hơn khi dùng lạnh!',
      en: 'Empty 1 sachet (15g) into a cup, add 120-150ml hot water (80-90°C), stir well. Serve hot or add ice cubes for a refreshing iced latte.',
    },
    features: {
      vi: ['Pha sẵn tiện lợi trong 1 phút', 'Matcha thơm béo chuẩn vị', 'Ít caffeine, không lo mất ngủ', 'Hộp sang trọng thích hợp làm quà'],
      en: ['Ready in 60 seconds', 'Silky Japanese café taste', 'Gentle energy without coffee jitters', 'Elegant premium gift-ready packaging'],
    },
    ingredients: {
      vi: 'Bột trà xanh matcha nguyên chất, sữa bột, kem không sữa, đường mía tinh luyện. Không chất bảo quản, không phẩm màu.',
      en: 'Pure matcha powder, whole milk powder, non-dairy creamer, refined cane sugar. Zero preservatives or artificial colors.',
    },
    shelfLife: {
      vi: '18 tháng kể từ ngày sản xuất. Bảo quản nơi thoáng mát.',
      en: '18 months from manufacturing date. Keep in a dry, cool place.',
    },
  },
  {
    id: 'matcha-latte-strawberry',
    category: 'matcha-latte',
    name: {
      vi: 'Matcha Latte Vị Dâu',
      en: 'Matcha Latte — Strawberry',
    },
    subtitle: {
      vi: 'Hương dâu ngọt ngào hòa quyện matcha thanh nhẹ',
      en: 'Sweet ripe strawberry blended with smooth matcha',
    },
    description: {
      vi: 'Hương thơm dịu nhẹ, ngọt thanh tự nhiên và hậu vị dễ chịu. Sự kết hợp giữa matcha và dâu mang đến cảm giác mới lạ, cân bằng giữa vị trà xanh hơi đắng nhẹ và vị trái cây thanh ngọt, rất phù hợp cho những ai yêu thích thức uống nhẹ nhàng, tinh tế.',
      en: 'A delightful fusion of pure matcha and fragrant ripe strawberries. Perfectly balances delicate green tea notes with berry sweetness for an uplifting, aesthetic café experience at home.',
    },
    weight: '180g (12 gói × 15g)',
    accentColor: '#E26D7D',
    accentTextColor: '#FFFFFF',
    image: '/images/products/matchaLatte/lattevidau.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Cho 1 gói (15g) vào ly, thêm 120-150ml nước nóng (80-90°C), khuấy đều. Có thể thêm đá hoặc sữa tươi. Ngon hơn khi uống lạnh!',
      en: 'Add 1 stick (15g) into 120-150ml hot water (80-90°C), stir thoroughly. Add ice cubes or fresh milk for optimal chilled indulgence.',
    },
    features: {
      vi: ['Hương dâu ngọt ngào dễ uống', 'Đẹp da & chống oxy hóa EGCG', 'Thay thế cà phê buổi sáng', 'Gói pha sẵn 1 phút có ngay'],
      en: ['Sweet luscious strawberry aroma', 'Rich in natural EGCG', 'Gentle morning coffee alternative', 'Instant 1-minute preparation'],
    },
    ingredients: {
      vi: 'Bột trà xanh matcha nguyên chất, sữa bột, kem không sữa, đường mía tinh luyện, hương dâu tự nhiên.',
      en: 'Pure green tea matcha powder, milk powder, non-dairy creamer, refined cane sugar, natural strawberry flavoring.',
    },
    shelfLife: {
      vi: '18 tháng kể từ ngày sản xuất.',
      en: '18 months from manufacturing date.',
    },
  },
  {
    id: 'matcha-latte-peach',
    category: 'matcha-latte',
    name: {
      vi: 'Matcha Latte Vị Đào',
      en: 'Matcha Latte — White Peach',
    },
    subtitle: {
      vi: 'Vị đào ngọt thanh, thanh mát thư giãn',
      en: 'Subtle white peach sweetness with calming green tea',
    },
    description: {
      vi: 'Matcha Latte Vị Đào với hương thơm dịu nhẹ, ngọt thanh tự nhiên và hậu vị dễ chịu. Sự kết hợp giữa matcha và đào mang đến cảm giác mới lạ, cân bằng giữa vị trà xanh hơi đắng nhẹ và vị trái cây tươi mát.',
      en: 'An aromatic duet between authentic green tea and succulent white peach. Delivers a refreshing, mellow finish that brightens your work hours and relaxes the mind.',
    },
    weight: '180g (12 gói × 15g)',
    accentColor: '#F4A261',
    accentTextColor: '#FFFFFF',
    image: '/images/products/matchaLatte/lattevidao.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Cho 1 gói (15g) vào ly, thêm 120-150ml nước nóng (80-90°C), khuấy đều. Thêm đá và thưởng thức lạnh.',
      en: 'Pour 1 sachet (15g) into 120-150ml hot water (80-90°C), mix thoroughly. Serve iced for maximum refreshment.',
    },
    features: {
      vi: ['Hương đào thơm dịu ngọt mát', 'Tăng tập trung, giảm căng thẳng', 'Tiện lợi cho văn phòng, học tập', 'Ít caffeine, không say trà'],
      en: ['Gentle natural peach fragrance', 'Sharpens focus & eases tension', 'Perfect for office and study desks', 'Low caffeine, gentle on the stomach'],
    },
    ingredients: {
      vi: 'Bột trà xanh matcha nguyên chất, sữa bột, kem không sữa, đường mía tinh luyện, chiết xuất hương đào tự nhiên.',
      en: 'Pure matcha powder, milk powder, non-dairy creamer, refined sugar, natural peach extract.',
    },
    shelfLife: {
      vi: '18 tháng kể từ ngày sản xuất.',
      en: '18 months from manufacturing date.',
    },
  },
  {
    id: 'matcha-latte-mango',
    category: 'matcha-latte',
    name: {
      vi: 'Matcha Latte Vị Xoài',
      en: 'Matcha Latte — Mango',
    },
    subtitle: {
      vi: 'Xoài chín ngọt dịu hòa cùng matcha đậm đà',
      en: 'Tropical golden mango paired with rich matcha',
    },
    description: {
      vi: 'Hương thơm tươi mát, vị ngọt dịu tự nhiên và hậu vị thanh nhẹ. Sự kết hợp giữa matcha và xoài mang đến trải nghiệm mới lạ, cân bằng giữa vị trà xanh hơi đắng nhẹ và vị xoài chín ngọt ngào, tạo nên thức uống hài hòa, cuốn hút.',
      en: 'A tropical twist on traditional latte. Golden ripe mango meets earthy Japanese green tea, balancing mild bitter notes with natural sweet warmth for an invigorating daily pick-me-up.',
    },
    weight: '180g (12 gói × 15g)',
    accentColor: '#E9B44C',
    accentTextColor: '#FFFFFF',
    image: '/images/products/matchaLatte/lattevixoai.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Cho 1 gói (15g) vào ly, hòa tan với 120-150ml nước nóng (80-90°C), khuấy đều. Thêm đá lạnh nếu muốn thưởng thức sảng khoái.',
      en: 'Stir 1 stick (15g) with 120-150ml hot water (80-90°C). Pour over ice for an invigorating chilled tropical latte.',
    },
    features: {
      vi: ['Vị xoài nhiệt đới thanh ngọt', 'Năng lượng xanh cho cả ngày', 'Chống oxy hóa, đẹp da', 'Pha nhanh 1 phút chuẩn vị quán'],
      en: ['Tropical golden mango aroma', 'Clean gentle energy all day', 'Antioxidant skin-brightening', '1-minute barista style latte'],
    },
    ingredients: {
      vi: 'Bột trà xanh matcha nguyên chất, sữa bột, kem không sữa, đường mía tinh luyện, hương xoài tự nhiên.',
      en: 'Pure matcha powder, milk powder, non-dairy creamer, refined sugar, natural mango flavoring.',
    },
    shelfLife: {
      vi: '18 tháng kể từ ngày sản xuất.',
      en: '18 months from manufacturing date.',
    },
  },
  {
    id: 'matcha-latte-dragonfruit',
    category: 'matcha-latte',
    name: {
      vi: 'Matcha Latte Vị Thanh Long',
      en: 'Matcha Latte — Dragon Fruit',
    },
    subtitle: {
      vi: 'Sắc hồng ấn tượng, vị ngọt thanh độc đáo',
      en: 'Exotic pitaya fusion with smooth matcha creaminess',
    },
    description: {
      vi: 'Matcha Latte Vị Thanh Long với hương thơm thanh mát, sắc hồng tự nhiên bắt mắt và hậu vị ngọt dịu nhẹ nhàng. Thức uống sáng tạo mang lại sự thư thái, sảng khoái và nuôi dưỡng sắc đẹp từ thiên nhiên.',
      en: 'An innovative specialty blend combining rich green tea and vibrant dragon fruit. Brings a refreshing taste, stunning color, and gentle natural antioxidants in every sip.',
    },
    weight: '180g (12 gói × 15g)',
    accentColor: '#D63384',
    accentTextColor: '#FFFFFF',
    image: '/images/products/matchaLatte/lattethanhlong.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Pha 1 gói (15g) cùng 120-150ml nước nóng (80-90°C). Khuấy tan hoàn toàn, thêm đá để cảm nhận trọn vẹn hương vị.',
      en: 'Dissolve 1 sachet (15g) into 120-150ml hot water (80-90°C). Stir well and serve chilled with ice.',
    },
    features: {
      vi: ['Màu sắc bắt mắt, vị mới lạ', 'Giàu chất chống oxy hóa tự nhiên', 'Thư giãn tinh thần, đẹp da', 'Dạng gói stick tiện lợi'],
      en: ['Vibrant color & unique profile', 'Abundant in natural antioxidants', 'Relaxes mind and supports skin', 'Convenient travel-ready sticks'],
    },
    ingredients: {
      vi: 'Bột trà xanh matcha nguyên chất, sữa bột, kem không sữa, đường mía tinh luyện, hương thanh long thơm ngát.',
      en: 'Pure green tea matcha, milk powder, non-dairy creamer, refined sugar, fragrant dragon fruit aroma.',
    },
    shelfLife: {
      vi: '18 tháng kể từ ngày sản xuất.',
      en: '18 months from manufacturing date.',
    },
  },

  // --- 3. HERBAL TEA SERIES ---
  {
    id: 'tra-hoa-nhai',
    category: 'herbal-tea',
    name: {
      vi: 'Trà Hoa Nhài Nguyên Bông',
      en: 'Whole Jasmine Blossom Herbal Tea',
    },
    subtitle: {
      vi: 'Hoa sấy khô nguyên bông trắng đẹp, thơm thanh tự nhiên',
      en: 'Sun-dried whole pristine jasmine blossoms',
    },
    description: {
      vi: 'Làm từ những bông hoa nhài tươi chọn lọc, thu hái khi vừa nở, sấy khô nhẹ bằng công nghệ hiện đại để giữ nguyên màu trắng tinh khôi, hương thơm dịu ngọt đặc trưng và dưỡng chất tự nhiên. 100% hoa nguyên bông không hương liệu hóa học.',
      en: 'Crafted from hand-harvested fresh white jasmine blooms at their prime unfurling stage. Gently dried to seal in ethereal floral aromatics and calming essential oils. Zero artificial essences.',
    },
    weight: '50g',
    accentColor: '#C1D66E',
    accentTextColor: '#254A21',
    image: '/images/products/herbalTea/nuhoalai.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Dùng 3-5 bông hoa nhài khô, hãm với 200-300ml nước sôi khoảng 5-7 phút. Có thể uống riêng hoặc phối cùng trà xanh, hoa cúc, kỷ tử, mật ong.',
      en: 'Infuse 3-5 dried jasmine flowers in 200-300ml boiling water for 5-7 minutes. Sublime on its own or paired with green tea, honey, or goji berries.',
    },
    features: {
      vi: ['100% Hoa nhài sấy khô nguyên bông', 'Thư giãn tinh thần, giúp ngủ ngon', 'Giúp hơi thở thơm mát', 'Dễ dàng mix cùng nhiều loại trà'],
      en: ['100% Whole dried jasmine blossoms', 'Eases anxiety & promotes deep sleep', 'Naturally freshens breath', 'Versatile pairing with artisan teas'],
    },
    ingredients: {
      vi: '100% hoa nhài (hoa lài) tự nhiên sấy khô nguyên bông, không hương liệu nhân tạo.',
      en: '100% naturally dried whole jasmine flowers, unflavored and preservative-free.',
    },
    shelfLife: {
      vi: '18 tháng. Đậy kín nắp sau khi dùng, bảo quản nơi thoáng mát.',
      en: '18 months. Keep sealed in a cool, dry place away from heat.',
    },
  },
  {
    id: 'tra-hoa-cuc-vang',
    category: 'herbal-tea',
    name: {
      vi: 'Trà Hoa Cúc Vàng',
      en: 'Golden Chrysanthemum Herbal Tea',
    },
    subtitle: {
      vi: 'Hoàng cúc nguyên bông sấy khô tự nhiên, thanh mát',
      en: 'Naturally dried golden chrysanthemum buds',
    },
    description: {
      vi: 'Được tuyển chọn từ những bông cúc vàng tươi nở vừa độ, sấy khô bằng công nghệ hiện đại giúp giữ nguyên hình dáng, màu vàng óng đẹp mắt và hương thơm dịu nhẹ. Giúp an thần, ngủ sâu, thanh nhiệt mát gan và sáng mắt.',
      en: 'Carefully selected whole golden chrysanthemum flowers dried with modern temperature control to preserve vibrant golden color and soothing floral notes. A time-honored infusion for liver detox, restful sleep, and eye health.',
    },
    weight: '50g',
    accentColor: '#F8D785',
    accentTextColor: '#254A21',
    image: '/images/products/herbalTea/nuhoacuc.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Dùng 5-7 bông cúc khô, hãm với 200-300ml nước sôi khoảng 5-7 phút. Có thể thêm kỷ tử, táo đỏ hoặc mật ong để tăng hương vị.',
      en: 'Steep 5-7 dried chrysanthemum blossoms in 200-300ml hot water for 5-7 minutes. Enhance with red dates, wolfberries, or raw honey.',
    },
    features: {
      vi: ['Thanh nhiệt giải độc, làm mát gan', 'Giúp an thần, ngủ ngon sâu giấc', 'Chống oxy hóa & tăng đề kháng', '100% Hoàng cúc nguyên bông'],
      en: ['Cools body and supports liver', 'Promotes sound, peaceful sleep', 'Natural antioxidant defense', '100% Intact golden blossoms'],
    },
    ingredients: {
      vi: '100% hoa cúc vàng (hoàng cúc) tự nhiên, sấy khô nguyên bông.',
      en: '100% pure naturally dried golden chrysanthemum flowers.',
    },
    shelfLife: {
      vi: '18 tháng. Đậy kín hũ hoặc túi sau khi sử dụng.',
      en: '18 months. Reseal tightly after opening.',
    },
  },
  {
    id: 'tra-xanh-hoa-nhai',
    category: 'herbal-tea',
    name: {
      vi: 'Trà Xanh Hoa Nhài Sấy Khô',
      en: 'Jasmine Scented Green Leaf Tea',
    },
    subtitle: {
      vi: 'Trà xanh mộc ướp hoa nhài thanh khiết, ngừa lão hóa',
      en: 'Artisan green tea infused with natural fresh jasmine blossoms',
    },
    description: {
      vi: 'Sự kết hợp hoàn hảo giữa trà xanh nguyên chất thượng hạng và hoa nhài tươi sấy khô, mang đến hương thơm thanh khiết, vị chát nhẹ ngọt hậu sâu và giàu hợp chất EGCG chống lão hóa, hỗ trợ ổn định đường huyết và tim mạch.',
      en: 'A classic master blend of whole-leaf green tea and fragrant jasmine blooms. Offers a refreshing herbal aroma, sweet crisp finish, and rich catechins that support healthy metabolism and heart vitality.',
    },
    weight: '50g',
    accentColor: '#8EAD4E',
    accentTextColor: '#FFFFFF',
    image: '/images/products/herbalTea/traxanhnuhoalai.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Bảo Lộc, Việt Nam',
      en: 'Bao Loc, Vietnam',
    },
    brewing: {
      vi: 'Dùng 3-5g trà + hoa nhài, hãm với 200-250ml nước nóng (85-90°C) trong 3-5 phút. Có thể châm thêm 2-3 lần nước.',
      en: 'Steep 3-5g in 200-250ml water at 85-90°C for 3-5 minutes. Yields multiple aromatic infusions.',
    },
    features: {
      vi: ['Chống lão hóa mạnh nhờ EGCG', 'Hỗ trợ ổn định đường huyết', 'Thư giãn tinh thần, xua tan mệt mỏi', 'Trà xanh mộc ướp hoa tươi tự nhiên'],
      en: ['Potent anti-aging EGCG catechins', 'Promotes metabolic balance', 'Relieves mental fatigue', 'Handcrafted with fresh jasmine'],
    },
    ingredients: {
      vi: 'Trà xanh nguyên lá tuyển chọn + hoa nhài sấy khô tự nhiên, 100% nguyên chất.',
      en: 'Hand-picked whole green tea leaves + sun-dried natural jasmine flowers, 100% pure.',
    },
    shelfLife: {
      vi: '18 tháng kể từ ngày sản xuất.',
      en: '18 months from manufacturing date.',
    },
  },
  {
    id: 'tra-hoa-atiso-do',
    category: 'herbal-tea',
    name: {
      vi: 'Trà Hoa Atiso Đỏ (Bụp Giấm)',
      en: 'Ruby Hibiscus Herbal Tea',
    },
    subtitle: {
      vi: 'Nụ hoa nguyên sấy khô tự nhiên, vị chua thanh sảng khoái',
      en: 'Whole dried hibiscus calyces with invigorating citrus tang',
    },
    description: {
      vi: 'Tuyển chọn từ những đài nụ hoa atiso đỏ tươi mọng, sấy khô nhẹ nhàng bằng công nghệ hiện đại để giữ trọn màu đỏ thẫm tự nhiên, vị chua thanh ngọt hậu đặc trưng và nguồn Vitamin C dồi dào. Hỗ trợ thanh lọc cơ thể, mát gan và tăng đề kháng.',
      en: 'Selected from pristine whole hibiscus flowers and gently dried to preserve their striking jewel-toned ruby hue and tart refreshing zest. Naturally caffeine-free and bursting with Vitamin C to revitalize and hydrate.',
    },
    weight: '75g',
    accentColor: '#A62B38',
    accentTextColor: '#FFFFFF',
    image: '/images/products/herbalTea/hoaatisodo.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Dùng 3-5 nụ hoa, hãm với 200-250ml nước sôi khoảng 5-7 phút. Ngon hơn khi thêm mật ong hoặc đường phèn. Dùng nóng hoặc thêm đá giải nhiệt.',
      en: 'Steep 3-5 calyces in 200-250ml boiling water for 5-7 minutes. Sweeten with rock sugar or wild honey. Exceptional served iced.',
    },
    features: {
      vi: ['Màu đỏ ruby sang trọng', 'Thanh lọc cơ thể, làm mát gan', 'Dồi dào Vitamin C tự nhiên', 'Thức uống giải nhiệt thanh mát'],
      en: ['Striking ruby infusion', 'Detoxifying and liver cleansing', 'Abundant in Vitamin C', 'Ultimate cooling herbal beverage'],
    },
    ingredients: {
      vi: '100% hoa atiso đỏ (bụp giấm) sấy khô nguyên nụ, không pha trộn.',
      en: '100% pure dried hibiscus calyces, unadulterated.',
    },
    shelfLife: {
      vi: '18 tháng kể từ ngày sản xuất.',
      en: '18 months from manufacturing date.',
    },
  },
  {
    id: 'tra-nu-hoa-hong',
    category: 'herbal-tea',
    name: {
      vi: 'Trà Nụ Hoa Hồng Khô',
      en: 'Dried Rose Bud Herbal Tea',
    },
    subtitle: {
      vi: 'Thơm tự nhiên, đẹp da, dưỡng nhan thư giãn',
      en: 'Aromatic baby rosebuds for inner glow and relaxation',
    },
    description: {
      vi: 'Tuyển chọn từ những nụ hồng tươi tự nhiên, sấy khô bằng công nghệ hiện đại giúp giữ trọn hương thơm tinh khiết và dưỡng chất quý giá. Đóng hũ PET nắp vặn cao cấp, tiện bảo quản và sang trọng. Giúp dưỡng nhan, làm đẹp da và cân bằng nội tiết tố.',
      en: 'Hand-picked tender crimson rose buds gently dried to retain therapeutic floral oils. Packaged in a premium airtight jar. Renowned for nourishing glowing skin, soothing cramps, and uplifting moods.',
    },
    weight: '75g',
    accentColor: '#E57373',
    accentTextColor: '#FFFFFF',
    image: '/images/products/herbalTea/nuhoahong.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Đà Lạt, Việt Nam',
      en: 'Dalat, Vietnam',
    },
    brewing: {
      vi: 'Dùng 5-7 nụ hoa hồng, hãm với 200-300ml nước sôi trong 5-7 phút. Có thể uống nóng hoặc lạnh, thêm mật ong hoặc táo đỏ tùy thích.',
      en: 'Steep 5-7 rose buds in 200-300ml freshly boiled water for 5-7 minutes. Enjoy hot or iced with honey or jujube slices.',
    },
    features: {
      vi: ['Làm đẹp da & dưỡng nhan', 'Hương hoa hồng sang trọng thư thái', 'Giảm căng thẳng, dễ ngủ', 'Hũ PET tiện bảo quản'],
      en: ['Beautifies skin and inner vitality', 'Romantic, soothing aroma', 'Calms the senses for good sleep', 'Airtight protective jar'],
    },
    ingredients: {
      vi: '100% nụ hoa hồng tự nhiên, không phẩm màu, không chất bảo quản hay hương liệu nhân tạo.',
      en: '100% natural dried rose buds, zero chemical colorings or essences.',
    },
    shelfLife: {
      vi: '18 tháng kể từ ngày sản xuất.',
      en: '18 months from manufacturing date.',
    },
  },
  {
    id: 'hoa-dau-biec',
    category: 'herbal-tea',
    name: {
      vi: 'Hoa Đậu Biếc Sấy Khô',
      en: 'Butterfly Pea Flower Tea',
    },
    subtitle: {
      vi: 'Sắc xanh tím huyền ảo, giàu anthocyanin chống lão hóa',
      en: 'Vibrant indigo blue petals packed with anthocyanins',
    },
    description: {
      vi: 'Chọn lọc từ những bông hoa tươi sấy khô theo công nghệ hiện đại, giữ nguyên màu xanh biếc tự nhiên, hương thơm dịu nhẹ và dinh dưỡng quý giá. Tuyệt vời để pha trà, làm bánh, nấu xôi, thạch chè và tạo màu tự nhiên an toàn.',
      en: 'Sun-kissed butterfly pea flowers dried under gentle heat to lock in deep sapphire pigments and antioxidants. Magical natural color-changing properties when paired with citrus for drinks, baking, and artisan cuisine.',
    },
    weight: '40g',
    accentColor: '#492E80',
    accentTextColor: '#FFFFFF',
    image: '/images/products/herbalTea/hoadaubiec.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Pha trà: Hãm 5-7 bông với 200-300ml nước sôi 5-7 phút. Thêm chanh hoặc mật ong để nước chuyển sang màu tím đẹp mắt. Có thể dùng tạo màu tự nhiên cho món ăn.',
      en: 'Brewing: Steep 5-7 blossoms in 200-300ml hot water for 5-7 minutes. Add a squeeze of lemon to watch it turn magically magenta.',
    },
    features: {
      vi: ['100% Hoa đậu biếc nguyên bông', 'Giàu anthocyanin nuôi dưỡng tóc & da', 'Tạo màu xanh - tím tự nhiên cho ẩm thực', 'An thần, giảm căng thẳng'],
      en: ['100% Whole intact dried blossoms', 'Rich in anthocyanins for hair and skin', 'Safe, stunning natural food dye', 'Calming and mood-balancing'],
    },
    ingredients: {
      vi: '100% hoa đậu biếc sấy khô nguyên bông, không phẩm màu, không chất bảo quản.',
      en: '100% whole dried butterfly pea flowers, no artificial preservatives.',
    },
    shelfLife: {
      vi: '18 tháng. Để nơi khô ráo, tránh ánh sáng trực tiếp.',
      en: '18 months. Store in a cool dark pantry.',
    },
  },

  // --- 4. DRIED FRUIT & WELLNESS ---
  {
    id: 'tao-tau-den',
    category: 'dried-fruit',
    name: {
      vi: 'Táo Tàu Đen Sấy Dẻo',
      en: 'Soft-Dried Black Jujube (Black Dates)',
    },
    subtitle: {
      vi: 'Quả to dày thịt, dẻo mềm không tẩm đường',
      en: 'Plump, chewy & naturally sweet with zero added sugar',
    },
    description: {
      vi: 'Táo tàu đen sấy dẻo được tuyển chọn kỹ, quả to – dày thịt, sấy mềm tự nhiên, không tẩm đường, giữ trọn vị ngọt dịu và hương thơm đặc trưng. Thích hợp ăn liền trực tiếp hoặc nấu canh hầm bổ dưỡng, nấu chè dưỡng nhan, pha trà bổ khí huyết.',
      en: 'Selected top-grade black jujubes naturally dried to a succulent, chewy texture. Free from added sugars or chemical additives. Ideal as a wholesome healthy snack, or simmered in tonics, soups, and herbal teas.',
    },
    weight: '230g',
    accentColor: '#5C3D2E',
    accentTextColor: '#FFFFFF',
    image: '/images/products/driedFruit/taotauden.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Ăn trực tiếp hàng ngày; hoặc thả 2-3 quả vào bình trà hoa cúc, kỷ tử; dùng nấu súp, gà hầm thuốc bắc, chè dưỡng nhan.',
      en: 'Enjoy directly as a superfood snack; slice into herbal teas; or simmer with medicinal soups and nourishing broths.',
    },
    features: {
      vi: ['Dày thịt, dẻo mềm, không khô cứng', 'Không tẩm đường, vị ngọt tự nhiên', 'Bổ máu huyết, tăng cường sinh lực', 'Đóng gói kín tiện bảo quản'],
      en: ['Plump & juicy, pleasantly chewy', 'No added sugar or artificial sweeteners', 'Nourishes blood and vital energy', 'Resealable protective packaging'],
    },
    ingredients: {
      vi: '100% táo tàu đen sấy dẻo tự nhiên, không chất bảo quản.',
      en: '100% naturally dried black jujubes, no additives.',
    },
    shelfLife: {
      vi: '18 tháng. Đậy kín sau khi mở, bảo quản nơi thoáng mát.',
      en: '18 months. Seal tightly after opening.',
    },
  },
  {
    id: 'long-nhan-say',
    category: 'dried-fruit',
    name: {
      vi: 'Long Nhãn Sấy',
      en: 'Dried Longan Meat',
    },
    subtitle: {
      vi: 'Long nhãn loại 1, cùi dày ngọt thanh không gắt',
      en: 'First-grade orchard longan, golden & naturally sweet',
    },
    description: {
      vi: 'Long nhãn loại 1 được tuyển chọn từ nhãn lồng Hưng Yên trứ danh, sấy khô tự nhiên, không tẩm đường, giữ trọn vị ngọt thanh và hương thơm đặc trưng của nhãn chín. Quả đều, dày thịt, bổ khí huyết và an thần ngủ ngon.',
      en: 'Carefully deseeded and warm-air dried from authentic Hung Yen longans. Naturally golden, tender, and richly aromatic without sugar soaking. Beloved for brewing comforting teas, bird’s nest soups, and calming remedies.',
    },
    weight: '170g',
    accentColor: '#C8963E',
    accentTextColor: '#FFFFFF',
    image: '/images/products/driedFruit/longnhan.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Hưng Yên, Việt Nam',
      en: 'Hung Yen, Vietnam',
    },
    brewing: {
      vi: 'Ăn trực tiếp 5-10 múi; ngâm cùng trà hoa cúc hoặc kỷ tử; dùng chưng yến, nấu chè hạt sen, sâm bổ lượng.',
      en: 'Eat 5-8 pieces directly; drop into herbal teas; or cook with lotus seeds and bird’s nest desserts.',
    },
    features: {
      vi: ['Nhãn lồng Hưng Yên loại 1', 'Cùi dày, dẻo vàng óng ả', 'Không tẩm đường hóa học', 'An thần, bổ tâm tỳ, ngủ ngon'],
      en: ['Authentic Hung Yen Grade 1', 'Thick tender golden meat', '100% Unsweetened natural fruit', 'Relieves insomnia & nourishes heart'],
    },
    ingredients: {
      vi: '100% cùi long nhãn sấy khô tự nhiên.',
      en: '100% naturally dried longan flesh.',
    },
    shelfLife: {
      vi: '18 tháng. Đậy kín nắp sau khi mở, bảo quản nơi khô ráo.',
      en: '18 months. Keep tightly sealed in a cool dry space.',
    },
  },
  {
    id: 'cam-lat-say-kho',
    category: 'dried-fruit',
    name: {
      vi: 'Cam Lát Sấy Khô',
      en: 'Dehydrated Orange Slices',
    },
    subtitle: {
      vi: 'Lát cam vàng mộc thơm ngát, dồi dào Vitamin C',
      en: 'Fragrant citrus wheels for detox teas and aesthetic cocktails',
    },
    description: {
      vi: 'Những quả cam vàng tươi được tuyển chọn, cắt lát đều và sấy nhiệt thấp giúp lưu giữ màu sắc tươi tắn, hương tinh dầu tự nhiên cùng lượng vitamin phong phú. Hoàn hảo để pha trà detox, cocktail, trang trí bánh hoặc thưởng trà.',
      en: 'Sun-ripened oranges gently sliced and dehydrated at gentle temperatures to lock in zesty essential oils, golden color, and Vitamin C. Ideal for detox water, craft teas, mulled wine, and beverage garnish.',
    },
    weight: '60g',
    accentColor: '#E76F51',
    accentTextColor: '#FFFFFF',
    image: '/images/products/driedFruit/camlat.png',
    shopeeUrl: 'https://shopee.vn/monchatealeaf',
    origin: {
      vi: 'Việt Nam',
      en: 'Vietnam',
    },
    brewing: {
      vi: 'Thả 1-2 lát cam vào 300ml nước ấm hoặc trà xanh, trà thảo mộc. Ngâm 3-5 phút trước khi thưởng thức. Rất thích hợp làm trà quế cam nóng hoặc cold brew.',
      en: 'Drop 1-2 slices into 300ml warm water, herbal or black tea. Steep for 3-5 minutes. Excellent in hot spiced cider or chilled citrus detox water.',
    },
    features: {
      vi: ['100% Cam tươi sấy nhiệt thấp', 'Giàu Vitamin C & chất xơ', 'Hương tinh dầu cam thơm sảng khoái', 'Thích hợp pha detox & trang trí'],
      en: ['Low-temperature dried fresh oranges', 'Packed with Vitamin C & citrus bioflavonoids', 'Invigorating natural citrus oils', 'Great for detox infusions & culinary decor'],
    },
    ingredients: {
      vi: '100% cam tươi sấy khô, không phẩm màu, không chất bảo quản.',
      en: '100% dried sliced orange, no additives.',
    },
    shelfLife: {
      vi: '18 tháng. Bảo quản nơi khô ráo, tránh ẩm ướt.',
      en: '18 months. Store in an airtight container.',
    },
  },
];
