"use client";

import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONTENT, COMPANY_INFO } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import {
  fetchClientIp,
  checkRateLimit,
  recordSubmission,
} from "@/lib/clientRateLimit";
import {
  MapPin,
  Phone,
  Mail,
  ShoppingBag,
  Send,
  CheckCircle2,
  ShieldCheck,
  Building2,
  ExternalLink,
  Loader2,
  AlertCircle,
} from "lucide-react";

export default function ContactPage() {
  const { language } = useLanguage();
  const content = SITE_CONTENT;

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [remainingToday, setRemainingToday] = useState(10);
  const [honeypot, setHoneypot] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    inquiryType: "wholesale",
    message: "",
  });

  // Check rate limit on initial render
  useEffect(() => {
    const status = checkRateLimit();
    setRemainingToday(status.remainingToday);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // 1. Honeypot anti-spam check (headless bots autofill this hidden field)
    if (honeypot) {
      // Silently drop and pretend it succeeded
      setFormSubmitted(true);
      return;
    }

    // 2. Check 7/day and cooldown rate limit
    const limitStatus = checkRateLimit();
    if (!limitStatus.allowed) {
      if (limitStatus.reason === "COOLDOWN") {
        setErrorMessage(
          language === "vi"
            ? `Vui lòng đợi ${
                limitStatus.secondsUntilCooldown || 7
              } giây trước khi gửi tiếp.`
            : `Please wait ${
                limitStatus.secondsUntilCooldown || 7
              } seconds before sending again.`
        );
      } else {
        setErrorMessage(
          language === "vi"
            ? "Bạn đã gửi hơn tin nhắn tối đa cho phép trong hôm nay. Vui lòng thử lại vào ngày mai hoặc liên hệ trực tiếp qua hotline 0968 099 119."
            : "You have reached the daily limit of messages today. Please try again tomorrow or contact our hotline directly."
        );
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const clientIp = await fetchClientIp();

      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      const templateParams = {
        from_name: formData.fullName,
        from_email: formData.email,
        phone: formData.phone,
        inquiry_type: formData.inquiryType,
        message: formData.message,
        client_ip: clientIp,
        submission_time: new Date().toLocaleString("vi-VN"),
      };

      if (serviceId && templateId && publicKey) {
        // Live transmission to EmailJS
        await emailjs.send(serviceId, templateId, templateParams, publicKey);
      } else {
        // Fallback simulation mode (if user hasn't added .env yet)
        console.warn(
          "[MONCHA EmailJS] Keys not configured in .env yet. Simulating send with params:",
          templateParams
        );
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      // Record successful send into localStorage rate limiter
      recordSubmission(clientIp);
      const updatedStatus = checkRateLimit();
      setRemainingToday(updatedStatus.remainingToday);

      setFormSubmitted(true);
    } catch (err: unknown) {
      console.error("EmailJS submission error:", err);
      setErrorMessage(
        language === "vi"
          ? "Có lỗi xảy ra khi gửi tin nhắn. Vui lòng kiểm tra lại kết nối hoặc gọi hotline 0968 099 119 để được hỗ trợ nhanh nhất."
          : "An error occurred while sending your message. Please check your connection or contact our hotline."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO HEADER */}
      <section className="bg-moncha-matcha px-5 pb-16 pt-32 text-center text-white md:px-8 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.45em] text-moncha-cream">
              {content.contact.badge[language]}
            </span>
          </Reveal>
          <Reveal delay={150}>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight">
              {content.contact.title[language]}
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-sm sm:text-base font-story leading-relaxed text-[#e4f0d5]/85">
              {content.contact.description[language]}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. TWO-COLUMN CONTACT & FORM SECTION */}
      <section className="bg-moncha-bg px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-6xl grid grid-cols-1 gap-14 lg:grid-cols-2">
          {/* Left Column: Direct Info & Wholesale Partnership */}
          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
                {language === "vi"
                  ? "THÔNG TIN TRỰC TIẾP"
                  : "DIRECT TOUCHPOINTS"}
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-moncha-matcha">
                {COMPANY_INFO.brandName}
              </h2>
              <p className="mt-1 text-xs font-semibold text-moncha-tea uppercase tracking-wider">
                {COMPANY_INFO.name[language]}
              </p>
              <div className="mt-4 h-0.5 w-16 bg-moncha-tea/40" />
            </Reveal>

            {/* Contact list cards */}
            <Reveal delay={150} className="mt-8 space-y-4 text-xs sm:text-sm">
              <div className="rounded-md border border-moncha-matcha/10 bg-white p-5 shadow-sm flex items-start gap-4">
                <MapPin className="size-5 text-moncha-tea shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-moncha-matcha text-xs">
                    {language === "vi"
                      ? "Địa chỉ văn phòng"
                      : "Corporate Address"}
                  </h4>
                  <p className="mt-1 text-moncha-matcha/80 leading-relaxed font-story">
                    {COMPANY_INFO.address[language]}
                  </p>
                </div>
              </div>

              <div className="rounded-md border border-moncha-matcha/10 bg-white p-5 shadow-sm flex items-start gap-4">
                <Phone className="size-5 text-moncha-tea shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-moncha-matcha text-xs">
                    {language === "vi"
                      ? "Hotline tư vấn & đặt hàng"
                      : "Customer Support & Hotline"}
                  </h4>
                  <a
                    href={`tel:${COMPANY_INFO.hotline.replace(/\s+/g, "")}`}
                    className="mt-1 inline-block text-base font-semibold text-moncha-matcha hover:text-moncha-tea"
                  >
                    {COMPANY_INFO.hotline}
                  </a>
                  <p className="mt-0.5 text-[0.7rem] text-moncha-matcha/60">
                    {COMPANY_INFO.openingHours[language]}
                  </p>
                </div>
              </div>

              <div className="rounded-md border border-moncha-matcha/10 bg-white p-5 shadow-sm flex items-start gap-4">
                <Mail className="size-5 text-moncha-tea shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-moncha-matcha text-xs">
                    {language === "vi" ? "Hộp thư điện tử" : "Inquiry Email"}
                  </h4>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-1 inline-block text-sm font-medium text-moncha-matcha hover:text-moncha-tea"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="rounded-md border border-moncha-matcha/10 bg-white p-5 shadow-sm flex items-start gap-4">
                <ShoppingBag className="size-5 text-moncha-tea shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-moncha-matcha text-xs">
                    {language === "vi"
                      ? "Kênh mua lẻ trực tuyến"
                      : "Retail Shopping Channel"}
                  </h4>
                  <a
                    href={COMPANY_INFO.shopee}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-moncha-tea hover:underline"
                  >
                    shopee.vn/monchatealeaf
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Wholesale highlights box */}
            <Reveal
              delay={250}
              className="mt-8 rounded-md bg-moncha-cream/30 p-6 border border-moncha-cream"
            >
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="size-4 text-moncha-matcha shrink-0" />
                <h4 className="font-serif text-lg font-semibold text-moncha-matcha">
                  {content.contact.wholesaleBadge[language]}
                </h4>
              </div>
              <p className="text-xs font-story leading-relaxed text-moncha-matcha/80">
                {content.contact.wholesaleDesc[language]}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[0.65rem] font-semibold uppercase text-moncha-matcha/70">
                <span className="rounded bg-white/80 px-2 py-1 border border-moncha-matcha/10">
                  ✓ Hóa đơn VAT
                </span>
                <span className="rounded bg-white/80 px-2 py-1 border border-moncha-matcha/10">
                  ✓ Kiểm nghiệm VSATTP
                </span>
                <span className="rounded bg-white/80 px-2 py-1 border border-moncha-matcha/10">
                  ✓ Mẫu thử nguyên liệu
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Contact & Partnership Form */}
          <Reveal
            delay={200}
            className="rounded-md border border-moncha-matcha/15 bg-white p-8 md:p-10 shadow-sm"
          >
            <h3 className="font-serif text-2xl font-semibold text-moncha-matcha">
              {language === "vi"
                ? "Gửi Lời Nhắn Đến MONCHA"
                : "Send Us a Message"}
            </h3>
            <p className="mt-1 text-xs font-story text-moncha-matcha/70">
              {language === "vi"
                ? "Vui lòng điền thông tin bên dưới, chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc."
                : "Fill out the form below and our team will get back to you within 24 business hours."}
            </p>

            {formSubmitted ? (
              <div className="mt-10 rounded-sm bg-moncha-bg p-8 text-center border border-moncha-tea/30 shadow-sm animate-in fade-in">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-moncha-tea/20 text-moncha-tea mb-4">
                  <CheckCircle2 className="size-8" />
                </div>
                <h4 className="font-serif text-xl font-bold text-moncha-matcha">
                  {language === "vi"
                    ? "Gửi Tin Nhắn Thành Công!"
                    : "Message Sent Successfully!"}
                </h4>
                <p className="mt-3 text-xs sm:text-sm font-story text-moncha-matcha/80 leading-relaxed">
                  {language === "vi"
                    ? `Cảm ơn bạn ${formData.fullName}. Đội ngũ chăm sóc khách hàng của MONCHA sẽ sớm liên hệ qua số điện thoại hoặc email bạn đã cung cấp.`
                    : `Thank you, ${formData.fullName}. Our team has received your message and will reach out shortly.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      inquiryType: "wholesale",
                      message: "",
                    });
                  }}
                  className="mt-6 text-xs font-semibold uppercase tracking-wider text-moncha-tea hover:underline"
                >
                  {language === "vi"
                    ? "Gửi một tin nhắn khác"
                    : "Send another inquiry"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5 text-xs">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1.5">
                    {language === "vi"
                      ? "Họ và tên của bạn *"
                      : "Your Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder={
                      language === "vi"
                        ? "Ví dụ: Trần Văn Nam"
                        : "e.g., Alex Johnson"
                    }
                    className="w-full rounded-sm border border-moncha-matcha/20 bg-moncha-bg/50 px-4 py-3 text-moncha-matcha focus:border-moncha-tea focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1.5">
                      {language === "vi" ? "Số điện thoại *" : "Phone Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="09xx xxx xxx"
                      className="w-full rounded-sm border border-moncha-matcha/20 bg-moncha-bg/50 px-4 py-3 text-moncha-matcha focus:border-moncha-tea focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="email@example.com"
                      className="w-full rounded-sm border border-moncha-matcha/20 bg-moncha-bg/50 px-4 py-3 text-moncha-matcha focus:border-moncha-tea focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1.5">
                    {language === "vi" ? "Mục đích liên hệ" : "Inquiry Purpose"}
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) =>
                      setFormData({ ...formData, inquiryType: e.target.value })
                    }
                    className="w-full rounded-sm border border-moncha-matcha/20 bg-moncha-bg/50 px-4 py-3 text-moncha-matcha focus:border-moncha-tea focus:bg-white focus:outline-none"
                  >
                    <option value="Hợp tác bán sỉ">
                      {language === "vi"
                        ? "Hợp tác Bán sỉ & Cung cấp cho Quán Cafe / F&B"
                        : "Wholesale / Cafe & F&B Supplier"}
                    </option>
                    <option value="Tư vấn mua lẻ">
                      {language === "vi"
                        ? "Tư vấn Mua lẻ & Cách dùng sản phẩm"
                        : "Retail Customer Advice"}
                    </option>
                    {/* <option value="visit">
                      {language === "vi"
                        ? "Hẹn ghé thăm Không gian / Trải nghiệm trà đạo"
                        : "Visit Studio / Tea Tasting Appointment"}
                    </option> */}
                    <option value="Tư vấn">
                      {language === "vi"
                        ? "Vấn đề hợp tác khác"
                        : "Other Partnership"}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1.5">
                    {language === "vi"
                      ? "Nội dung tin nhắn *"
                      : "Message Details *"}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder={
                      language === "vi"
                        ? "Vui lòng mô tả nhu cầu của bạn (ví dụ: cần báo giá 10kg matcha pure cho chuỗi cafe tại TP.HCM)..."
                        : "Please describe your request (e.g. wholesale quote for 10kg matcha powder)..."
                    }
                    className="w-full rounded-sm border border-moncha-matcha/20 bg-moncha-bg/50 px-4 py-3 text-moncha-matcha focus:border-moncha-tea focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Anti-spam honeypot field (hidden from human users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company_website">Website</label>
                  <input
                    type="text"
                    id="company_website"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Error / Rate Limit Alert Box */}
                {errorMessage && (
                  <div className="flex items-start gap-2.5 rounded-sm border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 animate-in fade-in">
                    <AlertCircle className="size-4 shrink-0 mt-0.5 text-red-600" />
                    <p className="leading-relaxed font-story">{errorMessage}</p>
                  </div>
                )}

                <div className="flex items-center justify-between text-[0.7rem] text-moncha-matcha/70">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-moncha-tea shrink-0" />
                    <span>
                      {language === "vi"
                        ? "Thông tin được bảo mật theo chính sách MONCHA."
                        : "Information protected under MONCHA privacy policy."}
                    </span>
                  </div>
                  {/* <span className="text-[0.65rem] text-moncha-matcha/60 font-medium">
                    {language === "vi"
                      ? `Lượt gửi hôm nay: ${10 - remainingToday}/10`
                      : `Today: ${10 - remainingToday}/10 sent`}
                  </span> */}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-moncha-matcha py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-all duration-300 hover:bg-moncha-tea disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-3.5 animate-spin" />
                      <span>
                        {language === "vi" ? "Đang Gửi..." : "Sending..."}
                      </span>
                    </>
                  ) : (
                    <>
                      <Send className="size-3.5" />
                      <span>
                        {language === "vi"
                          ? "Gửi Tin Nhắn Ngay"
                          : "Send Inquiry Now"}
                      </span>
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* 3. LOCATION & MAP SECTION */}
      <section className="bg-white px-5 py-20 md:px-8 border-t border-moncha-matcha/10">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
              {language === "vi" ? "VỊ TRÍ VĂN PHÒNG" : "LOCATION"}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-moncha-matcha">
              {language === "vi"
                ? "Chỉ Dẫn Đường Đi Đến MONCHA"
                : "How to Find Us"}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-moncha-matcha/75">
              {COMPANY_INFO.address[language]}
            </p>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-moncha-tea/40" />
          </Reveal>

          <Reveal
            delay={150}
            className="mt-12 overflow-hidden rounded-md border border-moncha-matcha/15 bg-white shadow-md"
          >
            <div className="relative aspect-[16/9] md:aspect-[21/9] min-h-[380px] md:min-h-[460px] w-full overflow-hidden bg-moncha-bg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18644.00580142127!2d106.74932751438455!3d10.77915437912693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175267603e02ca5%3A0x7449d8108bf5e897!2zQ8OUTkcgVFkgQ-G7lCBQSOG6pk4gROG7ikNIIFbhu6QgRk5CIFZJ4buGVCBOQU0!5e0!3m2!1svi!2s!4v1790569601096!5m2!1svi!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title={
                  language === "vi"
                    ? "Bản đồ vị trí văn phòng CÔNG TY CỔ PHẦN DỊCH VỤ FNB VIỆT NAM - MONCHA"
                    : "MONCHA Headquarters Google Map"
                }
                className="absolute inset-0 size-full"
              />
            </div>

            {/* Map Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-moncha-matcha/10 bg-moncha-bg/50 px-6 py-4 text-xs">
              <div className="flex items-center gap-2 text-moncha-matcha/80 text-center sm:text-left">
                <MapPin className="size-4 text-moncha-tea shrink-0" />
                <span className="font-story">
                  {COMPANY_INFO.address[language]}
                </span>
              </div>

              <a
                href="https://maps.google.com/?q=CÔNG+TY+CỔ+PHẦN+DỊCH+VỤ+FNB+VIỆT+NAM+96+Đường+số+6+Bình+Trưng+Hồ+Chí+Minh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-moncha-tea hover:text-moncha-matcha transition-colors shrink-0"
              >
                <span>
                  {language === "vi"
                    ? "Mở chỉ đường Google Maps"
                    : "Get Directions on Google Maps"}
                </span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
