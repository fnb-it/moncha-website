export interface PolicySection {
  title: {
    vi: string;
    en: string;
  };
  content: {
    vi: string[];
    en: string[];
  };
}

export interface PolicyData {
  title: {
    vi: string;
    en: string;
  };
  subtitle: {
    vi: string;
    en: string;
  };
  lastUpdated: {
    vi: string;
    en: string;
  };
  intro: {
    vi: string;
    en: string;
  };
  sections: PolicySection[];
}

export const RETURN_POLICY: PolicyData = {
  title: {
    vi: "Chính sách đổi trả & Hoàn tiền",
    en: "Return & Refund Policy",
  },
  subtitle: {
    vi: "Quy định đổi trả và cam kết quyền lợi dành cho quý khách hàng tại MONCHA",
    en: "Guidelines and guarantee of customer rights at MONCHA",
  },
  lastUpdated: {
    vi: "Cập nhật lần cuối: Tháng 03/2026",
    en: "Last updated: March 2026",
  },
  intro: {
    vi: "Tại MONCHA, sự hài lòng và trải nghiệm thưởng trà của quý khách là ưu tiên hàng đầu của chúng tôi. Chúng tôi luôn nỗ lực đảm bảo từng gói trà và phụ kiện gửi đến bạn đạt tiêu chuẩn chất lượng cao nhất.",
    en: "At MONCHA, your satisfaction and tea-tasting experience are our top priorities. We are committed to ensuring every package of tea and accessory delivered meets the highest quality standards.",
  },
  sections: [
    {
      title: {
        vi: "1. Điều kiện trả hàng",
        en: "1. Return Conditions",
      },
      content: {
        vi: [
          "1.1 Hoàn trả ngay khi nhận hàng: Nếu quý khách phát hiện kiện hàng có dấu hiệu móp méo, ướt rách, niêm phong không còn nguyên vẹn hoặc sai thông tin người nhận, quý khách vui lòng từ chối nhận hàng trực tiếp từ nhân viên giao hàng.",
          "1.2 Đổi trả sau khi đã nhận và thanh toán: Sau khi mở kiện hàng, quý khách có quyền yêu cầu đổi/trả nếu sản phẩm gặp phải một trong các trường hợp sau:",
          "- Sản phẩm bị rách bao bì, vỡ hộp, hư hỏng trong quá trình vận chuyển.",
          "- Sản phẩm bị giao sai chủng loại, sai khối lượng hoặc nhầm dòng trà so với đơn đặt hàng.",
          "- Sản phẩm bị thiếu phụ kiện, thiếu quà tặng đính kèm theo chương trình ưu đãi.",
          "1.3 Lưu ý đối với thực phẩm và lá trà: Do đặc thù sản phẩm trà cao cấp có yêu cầu nghiêm ngặt về vệ sinh an toàn thực phẩm, chúng tôi rất tiếc không thể hỗ trợ đổi trả đối với các sản phẩm đã bị bóc seal, đã qua sử dụng hoặc có lỗi bảo quản phát sinh từ phía khách hàng (trừ trường hợp lỗi kỹ thuật đóng gói từ nhà sản xuất).",
        ],
        en: [
          "1.1 Immediate Return Upon Delivery: If you notice that the shipping parcel is damaged, torn, unsealed, or has incorrect recipient details, please refuse receipt directly with the courier.",
          "1.2 Return After Receipt and Payment: After unboxing, you are entitled to request an exchange or refund if the product meets any of the following conditions:",
          "- The packaging is torn, broken, or compromised during transit.",
          "- The items delivered are incorrect in type, weight, or specification compared to your order.",
          "- The order is missing accessories or promotional gifts included in your purchase.",
          "1.3 Food & Tea Product Notice: Due to strict food safety and hygiene regulations for premium Japanese tea, we regret that we cannot accept returns for opened seals, used items, or damage caused by improper storage after delivery (except manufacturing defects).",
        ],
      },
    },
    {
      title: {
        vi: "2. Phương thức hoàn tiền",
        en: "2. Refund Methods",
      },
      content: {
        vi: [
          "- Đơn hàng lỗi toàn bộ hoặc không thể gửi bổ sung: MONCHA hỗ trợ thu hồi sản phẩm và hoàn tiền 100% qua tài khoản ngân hàng của quý khách.",
          "- Đơn hàng lỗi một phần hoặc giao thiếu: Chúng tôi ưu tiên gửi đổi/bổ sung sản phẩm mới nhanh nhất có thể. Trong trường hợp sản phẩm đã hết hàng, MONCHA sẽ hoàn lại số tiền tương ứng của phần sản phẩm bị lỗi.",
        ],
        en: [
          "- Full Order Defect or Inability to Reship: MONCHA will recall the items and provide a 100% refund via direct bank transfer.",
          "- Partial Defect or Missing Items: We prioritize sending replacement or missing items promptly. If out of stock, we will refund the exact value of the affected portion.",
        ],
      },
    },
    {
      title: {
        vi: "3. Quy trình và Cách thức đổi trả",
        en: "3. Return & Refund Procedure",
      },
      content: {
        vi: [
          "Quý khách vui lòng thông báo cho chúng tôi trong vòng 24 giờ kể từ thời điểm nhận hàng (không tính Thứ 7, Chủ Nhật và ngày lễ theo luật định). MONCHA có quyền từ chối tiếp nhận các khiếu nại phát sinh sau thời gian này.",
          "Các bước thực hiện hoàn trả hợp lệ:",
          "3.1 Liên hệ Hotline CSKH hoặc gửi email về info@moncha.vn để cung cấp mã đơn hàng, hình ảnh/video mở kiện hàng. Đội ngũ CSKH sẽ phản hồi tính hợp lệ trong vòng 24 - 48 giờ làm việc.",
          "3.2 Nếu yêu cầu được chấp thuận, quý khách vui lòng đóng gói hàng hóa cẩn thận kèm phụ kiện/quà tặng và gửi về địa chỉ sau:",
          "• Người nhận: CÔNG TY CỔ PHẦN DỊCH VỤ FNB VIỆT NAM",
          "• Địa chỉ: 96 Đường số 6, Phường Bình Trưng Tây, TP. Thủ Đức, TP. Hồ Chí Minh",
          "• Hotline: 0968 099 119",
          "• Nội dung gửi: Hoàn trả đơn hàng số [Mã đơn hàng] - MONCHA",
          "3.3 Trong vòng 10 ngày kể từ ngày yêu cầu được xác nhận, nếu MONCHA chưa nhận được kiện hàng gửi về, chúng tôi xin phép đóng yêu cầu khiếu nại.",
          "3.4 Thời gian hoàn tiền: Sau khi nhận và kiểm định hàng hóa đạt yêu cầu, MONCHA sẽ tiến hành chuyển khoản hoàn tiền vào tài khoản ngân hàng của quý khách trong vòng 5 - 15 ngày làm việc.",
        ],
        en: [
          "Please notify us within 24 hours of receiving the parcel (excluding weekends and official public holidays). MONCHA reserves the right to decline claims raised after this timeframe.",
          "Step-by-step return process:",
          "3.1 Contact our Customer Care hotline or email with your Order ID and unboxing photo/video evidence. Our team will verify and respond within 24 - 48 business hours.",
          "3.2 Upon approval, please pack all products along with gifts/accessories and send them to:",
          "• Recipient: VIETNAM FNB SERVICES JOINT STOCK COMPANY",
          "• Address: 96 Street No. 6, Binh Trung Ward, Thu Duc City, Ho Chi Minh City, Vietnam",
          "• Phone: (+84)968 099 119",
          "• Package Note: Return Order #[Order ID] - MONCHA",
          "3.3 If MONCHA does not receive the returned goods within 10 days of request confirmation, the return ticket will automatically be closed.",
          "3.4 Refund Timeline: Following inspection and confirmation of eligibility, the refund will be transferred to your bank account within 5 - 15 business days.",
        ],
      },
    },
    {
      title: {
        vi: "4. Tiêu chuẩn đơn hàng hoàn trả",
        en: "4. Return Standards & Validity",
      },
      content: {
        vi: [
          "4.1 Đơn hàng hoàn trả hợp lệ:",
          "- Sản phẩm đúng với mô tả và khiếu nại đã gửi cho bộ phận CSKH.",
          "- Sản phẩm còn nguyên bao bì bên trong, tem phụ, nguyên trạng như khi nhận (đối với lỗi giao nhầm hàng).",
          "- Đơn hàng được trả về đầy đủ gồm sản phẩm, phụ kiện và quà tặng kèm (nếu có).",
          "4.2 Đơn hàng không hợp lệ:",
          "- Quá 10 ngày kể từ khi được chấp thuận mà chưa gửi hàng về.",
          "- Thiếu sản phẩm hoặc quà tặng so với đăng ký ban đầu.",
          "- Sản phẩm đã bị bóc nắp/xé gói, sử dụng dở dang hoặc hư hỏng do điều kiện bảo quản của người mua (nơi ẩm ướt, nhiệt độ cao, tiếp xúc trực tiếp ánh sáng mặt trời).",
        ],
        en: [
          "4.1 Valid Return Criteria:",
          "- The product matches the condition and issues documented in your initial request.",
          "- Products remain unconsumed, intact in internal vacuum packaging with original labels (for incorrect item deliveries).",
          "- Returned package includes all components, accessories, and gifts.",
          "4.2 Invalid Return Criteria:",
          "- Exceeding 10 days post-approval without shipping the return parcel.",
          "- Missing products or promotional gifts compared to initial declaration.",
          "- Products opened, partially consumed, or damaged due to improper customer storage (high humidity, heat, direct sunlight exposure).",
        ],
      },
    },
  ],
};

export const PRIVACY_POLICY: PolicyData = {
  title: {
    vi: "Chính sách Bảo mật Thông tin",
    en: "Privacy Policy",
  },
  subtitle: {
    vi: "Cam kết bảo vệ dữ liệu cá nhân và sự an tâm tuyệt đối của quý khách tại MONCHA",
    en: "Our commitment to protecting your personal data and ensuring total peace of mind at MONCHA",
  },
  lastUpdated: {
    vi: "Cập nhật lần cuối: Tháng 03/2026",
    en: "Last updated: March 2026",
  },
  intro: {
    vi: "Chào mừng quý khách đến với MONCHA (thuộc Công ty Cổ phần Dịch vụ FNB Việt Nam). Chúng tôi tôn trọng quyền riêng tư của bạn và cam kết bảo vệ dữ liệu cá nhân theo các tiêu chuẩn bảo mật hiện đại nhất. Chính sách này giải thích cách chúng tôi thu thập, sử dụng và bảo đảm an toàn cho thông tin của bạn.",
    en: "Welcome to MONCHA (operated by Vietnam FNB Services JSC). We respect your privacy and are committed to protecting your personal data in accordance with modern security standards. This policy outlines how we collect, use, and protect your information.",
  },
  sections: [
    {
      title: {
        vi: "1. Thông tin chúng tôi thu thập",
        en: "1. Information We Collect",
      },
      content: {
        vi: [
          "- Thông tin cá nhân: Khi quý khách đặt hàng, để lại thông tin tư vấn hoặc đăng ký nhận bản tin, chúng tôi có thể thu thập các thông tin bao gồm: Họ và tên, số điện thoại liên lạc, địa chỉ email, địa chỉ giao hàng và yêu cầu ghi chú đơn hàng.",
          "- Thông tin kỹ thuật & trình duyệt: Chúng tôi có thể tự động thu thập một số thông tin không định danh như địa chỉ IP, loại trình duyệt, hệ điều hành, thời gian truy cập và các trang được xem nhằm tối ưu hóa tốc độ tải trang và trải nghiệm người dùng.",
        ],
        en: [
          "- Personal Information: When placing an order, requesting advice, or subscribing to our newsletter, we may collect: Full name, phone number, email address, shipping destination, and order notes.",
          "- Technical & Browsing Data: We may automatically record non-personally identifiable technical information such as IP address, browser type, operating system, visit duration, and page interactions to optimize page performance and user experience.",
        ],
      },
    },
    {
      title: {
        vi: "2. Mục đích sử dụng thông tin",
        en: "2. How We Use Your Information",
      },
      content: {
        vi: [
          "Thông tin thu thập được chỉ sử dụng cho các mục đích thiết thực:",
          "- Xử lý đơn hàng, đóng gói và phối hợp cùng đơn vị vận chuyển để giao trà đến tận nơi cho quý khách.",
          "- Gửi thông báo cập nhật lộ trình giao hàng, xác nhận thanh toán hoặc chăm sóc sau bán hàng.",
          "- Giải đáp thắc mắc, hướng dẫn cách pha chế và tiếp nhận các yêu cầu khiếu nại đổi trả.",
          "- Gửi các thông tin cập nhật về dòng sản phẩm trà vụ mới hoặc các ưu đãi đặc quyền (chỉ khi có sự đồng ý của quý khách).",
        ],
        en: [
          "Collected information is utilized strictly for practical and legitimate operations:",
          "- Processing orders, packaging, and coordinating with logistics partners for delivery.",
          "- Sending shipping updates, order confirmations, and post-purchase customer care.",
          "- Addressing inquiries, providing brewing guidance, and managing exchange/return tickets.",
          "- Sharing updates on new harvest tea collections or exclusive promotions (only with your prior consent).",
        ],
      },
    },
    {
      title: {
        vi: "3. Chính sách Cookie",
        en: "3. Cookie Policy",
      },
      content: {
        vi: [
          "Website moncha.vn sử dụng Cookie để ghi nhớ tùy chọn ngôn ngữ (Tiếng Việt/English), giỏ hàng tạm thời và đo lường hiệu suất truy cập ẩn danh. Quý khách hoàn toàn có thể tùy chỉnh hoặc tắt tính năng Cookie trên trình duyệt của mình bất cứ lúc nào.",
        ],
        en: [
          "The moncha.vn website uses cookies to remember your language preferences (Vietnamese/English), cart state, and analyze anonymous web traffic metrics. You may choose to disable cookies in your browser settings at any time without restriction.",
        ],
      },
    },
    {
      title: {
        vi: "4. Bảo mật dữ liệu",
        en: "4. Data Security Standards",
      },
      content: {
        vi: [
          "Chúng tôi áp dụng các biện pháp bảo mật kỹ thuật số hiện đại bao gồm giao thức mã hóa HTTPS/SSL, hạn chế quyền truy cập nội bộ và kiểm soát lưu trữ nghiêm ngặt nhằm ngăn chặn các hành vi xâm nhập, rò rỉ hoặc sử dụng trái phép thông tin cá nhân của bạn.",
        ],
        en: [
          "We implement modern digital security safeguards including HTTPS/SSL encryption protocols, strict access-level controls, and secure storage to prevent unauthorized access, disclosure, or misuse of personal data.",
        ],
      },
    },
    {
      title: {
        vi: "5. Chia sẻ thông tin với bên thứ ba",
        en: "5. Third-Party Disclosures",
      },
      content: {
        vi: [
          "MONCHA tuyệt đối không bán, cho thuê hoặc thương mại hóa dữ liệu cá nhân của quý khách. Thông tin chỉ được cung cấp cho các bên đối tác đáng tin cậy phục vụ trực tiếp cho việc hoàn tất dịch vụ (ví dụ: bưu tá vận chuyển, cổng thanh toán ngân hàng) hoặc khi có yêu cầu hợp pháp từ cơ quan thực thi pháp luật.",
        ],
        en: [
          "MONCHA does not sell, rent, or trade your personal data. Data is shared solely with trusted operational partners required to complete your fulfillment (e.g., shipping carriers, payment gateways) or when mandated by legitimate legal authorities.",
        ],
      },
    },
    {
      title: {
        vi: "6. Quyền của khách hàng & Liên hệ",
        en: "6. Your Rights & Contact",
      },
      content: {
        vi: [
          "Nếu bạn có bất kỳ câu hỏi hoặc lo ngại nào về Chính sách bảo mật của chúng tôi, vui lòng liên hệ với chúng tôi tại:",
          "• Email: info@moncha.vn",
          "• Hotline: 0968 099 119",
          "• Địa chỉ: 96 Đường số 6, Phường Bình Trưng Tây, TP. Thủ Đức, TP. Hồ Chí Minh",
        ],
        en: [
          "If you have any questions or concerns regarding our Privacy Policy, please contact us:",
          "• Email: info@moncha.vn",
          "• Phone: (+84)968 099 119",
          "• Address: 96 Street No. 6, Binh Trung Ward, Thu Duc City, Ho Chi Minh City, Vietnam",
        ],
      },
    },
  ],
};

export const TERMS_POLICY: PolicyData = {
  title: {
    vi: "Điều khoản Sử dụng Dịch vụ",
    en: "Terms of Service",
  },
  subtitle: {
    vi: "Các điều kiện và quy định ràng buộc khi trải nghiệm và mua sắm tại MONCHA",
    en: "Terms and conditions governing your browsing and purchases at MONCHA",
  },
  lastUpdated: {
    vi: "Cập nhật lần cuối: Tháng 03/2026",
    en: "Last updated: March 2026",
  },
  intro: {
    vi: "Chào mừng quý khách đến với website chính thức của thương hiệu MONCHA (thuộc Công ty Cổ phần Dịch vụ FNB Việt Nam). Bằng việc truy cập và sử dụng dịch vụ trên website moncha.vn, quý khách đồng ý tuân thủ các điều khoản và điều kiện được nêu dưới đây.",
    en: "Welcome to the official website of MONCHA (operated by Vietnam FNB Services JSC). By accessing and utilizing services on moncha.vn, you agree to comply with the terms and conditions outlined below.",
  },
  sections: [
    {
      title: {
        vi: "1. Chấp nhận Điều khoản",
        en: "1. Acceptance of Terms",
      },
      content: {
        vi: [
          "Bằng việc truy cập, duyệt xem hoặc đặt mua sản phẩm trên website moncha.vn, quý khách xác nhận đã đọc, hiểu và đồng ý chịu ràng buộc bởi các Điều khoản dịch vụ này cùng Chính sách bảo mật của chúng tôi. Nếu quý khách không đồng ý với bất kỳ nội dung nào, vui lòng dừng sử dụng dịch vụ.",
        ],
        en: [
          "By accessing, browsing, or placing orders on moncha.vn, you acknowledge that you have read, understood, and agreed to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any terms, please discontinue using our site.",
        ],
      },
    },
    {
      title: {
        vi: "2. Quyền sở hữu trí tuệ",
        en: "2. Intellectual Property Rights",
      },
      content: {
        vi: [
          "Toàn bộ nội dung hiển thị trên website bao gồm nhưng không giới hạn: logo MONCHA, slogan, hình ảnh sản phẩm trà, video tư liệu, bài viết và giao diện thiết kế đều thuộc quyền sở hữu độc quyền của MONCHA và Công ty Cổ phần Dịch vụ FNB Việt Nam, được bảo hộ bởi luật sở hữu trí tuệ Việt Nam.",
          "Mọi hành vi sao chép, trích dẫn, tái phân phối hoặc sử dụng cho mục đích thương mại mà không có văn bản chấp thuận trước từ MONCHA đều là vi phạm pháp luật.",
        ],
        en: [
          "All content presented on the website, including but not limited to the MONCHA trademark, logos, slogans, product imagery, videos, editorial content, and interface design, are the exclusive intellectual property of MONCHA and Vietnam FNB Services JSC, protected under Vietnamese IP law.",
          "Any reproduction, distribution, or commercial exploitation without prior written consent from MONCHA constitutes an infringement of intellectual property.",
        ],
      },
    },
    {
      title: {
        vi: "3. Thông tin sản phẩm & Đặt hàng",
        en: "3. Product Information & Ordering",
      },
      content: {
        vi: [
          "- Chúng tôi nỗ lực cung cấp mô tả hương vị, nguồn gốc xuất xứ và quy cách đóng gói trà chuẩn xác nhất. Tuy nhiên, màu sắc thực tế của lá trà hay chén gốm thủ công có thể có sự sai lệch nhỏ do điều kiện ánh sáng và màn hình hiển thị.",
          "- Giá niêm yết trên website là giá bán chính thức bằng Việt Nam Đồng (VND). MONCHA có quyền điều chỉnh giá bán hoặc áp dụng các chương trình ưu đãi theo từng thời điểm mà không cần thông báo trước.",
          "- Chúng tôi bảo lưu quyền từ chối hoặc hủy đơn hàng trong trường hợp bất khả kháng như thông tin giá hiển thị bị lỗi kỹ thuật, hoặc lượng hàng tồn kho thực tế không đủ cung cấp.",
        ],
        en: [
          "- We strive to provide the most precise descriptions regarding taste notes, origins, and packaging. However, slight variations in tea color or handmade ceramic ware may occur due to photography lighting and monitor settings.",
          "- Prices listed on the website are in Vietnam Dong (VND). MONCHA reserves the right to modify prices or adjust promotional programs at its discretion without prior notice.",
          "- We reserve the right to decline or cancel orders in force majeure events, system pricing inaccuracies, or unexpected stock shortages.",
        ],
      },
    },
    {
      title: {
        vi: "4. Giới hạn trách nhiệm pháp lý",
        en: "4. Limitation of Liability",
      },
      content: {
        vi: [
          "MONCHA và Công ty Cổ phần Dịch vụ FNB Việt Nam không chịu trách nhiệm đối với các thiệt hại gián tiếp phát sinh từ việc sử dụng trang web, bao gồm nhưng không giới hạn ở sự gián đoạn đường truyền internet, virus máy tính từ bên thứ ba hoặc việc người dùng không bảo mật thông tin đặt hàng cá nhân.",
        ],
        en: [
          "MONCHA and Vietnam FNB Services JSC shall not be held liable for indirect or consequential damages arising from website usage, including internet connectivity disruptions, third-party malicious software, or customer negligence in securing order details.",
        ],
      },
    },
    {
      title: {
        vi: "5. Luật áp dụng và Giải quyết tranh chấp",
        en: "5. Governing Law & Dispute Resolution",
      },
      content: {
        vi: [
          "Các Điều khoản Sử dụng này được điều chỉnh và giải thích theo luật pháp của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.",
          "Mọi tranh chấp phát sinh sẽ được ưu tiên giải quyết thông qua thương lượng hòa giải thiện chí. Trong trường hợp không đạt được thỏa thuận, tranh chấp sẽ được đưa ra giải quyết tại Tòa án có thẩm quyền tại Thành phố Hồ Chí Minh.",
        ],
        en: [
          "These Terms of Service are governed by and construed in accordance with the laws of the Socialist Republic of Vietnam.",
          "Any dispute arising shall first be addressed through friendly negotiation. If unresolved, disputes will be adjudicated by the competent courts in Ho Chi Minh City, Vietnam.",
        ],
      },
    },
    {
      title: {
        vi: "6. Thông tin liên hệ chính thức",
        en: "6. Official Contact Information",
      },
      content: {
        vi: [
          "CÔNG TY CỔ PHẦN DỊCH VỤ FNB VIỆT NAM",
          "• Địa chỉ: 96 Đường số 6, Phường Bình Trưng Tây, TP. Thủ Đức, TP. Hồ Chí Minh",
          "• Mã số thuế: 0317244534",
          "• Hotline CSKH: 0968 099 119",
          "• Email: info@moncha.vn",
          "• Giờ làm việc: Thứ Hai – Thứ Bảy: 08:00 – 17:30",
        ],
        en: [
          "VIETNAM FNB SERVICES JOINT STOCK COMPANY",
          "• Address: 96 Street No. 6, Binh Trung Ward, Thu Duc City, Ho Chi Minh City, Vietnam",
          "• Tax Code: 0317244534",
          "• Customer Hotline: (+84)968 099 119",
          "• Email: info@moncha.vn",
          "• Working Hours: Mon – Sat: 08:00 – 17:30",
        ],
      },
    },
  ],
};
