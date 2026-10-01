"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONTENT, COMPANY_INFO } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { getR2ImageUrl } from "@/lib/r2";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Clock,
  Calendar,
  Coffee,
  Check,
  Send,
  Sparkles,
} from "lucide-react";

export default function OfficePage() {
  const { language } = useLanguage();
  const router = useRouter();

  // Office is temporarily hidden: redirect immediately to home
  useEffect(() => {
    router.replace(`/${language}`);
  }, [language, router]);

  return null;
}

// Stored for future use: Complete Office & Tea Studio Page Content
function OfficePageContent() {
  const { language } = useLanguage();
  const content = SITE_CONTENT;

  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    guests: "1",
    note: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
  };

  const galleryImages = [
    {
      src: "/images/farm/6.jpg",
      caption:
        language === "vi"
          ? "Bàn trà gỗ sáng tự nhiên"
          : "Natural Light Wood Tea Table",
    },
    {
      src: "/images/farm/8.jpg",
      caption:
        language === "vi"
          ? "Ánh sáng sớm & chén trà mộc"
          : "Morning Light & Earthy Chawan",
    },
    {
      src: "/images/farm/10.jpg",
      caption:
        language === "vi"
          ? "Dụng cụ đánh trà thủ công"
          : "Artisan Chasen & Ceramic Ware",
    },
    {
      src: "/images/farm/12.jpg",
      caption:
        language === "vi" ? "Góc đọc sách & thư giãn" : "Quiet Reading Corner",
    },
    {
      src: "/images/farm/14.jpg",
      caption:
        language === "vi"
          ? "Vải linen & gốm men tro"
          : "Raw Linen & Ash Glazed Pottery",
    },
    {
      src: "/images/herbal-teas.jpg",
      caption:
        language === "vi"
          ? "Không gian thử trà thảo mộc"
          : "Botanical Tea Tasting Bench",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO HEADER */}
      <section className="relative flex min-h-[65svh] items-center justify-center overflow-hidden bg-moncha-matcha text-white">
        <div className="absolute inset-0">
          <Image
            src={getR2ImageUrl("/images/farm/6.jpg")}
            alt="MONCHA Tea Studio"
            fill
            priority
            className="object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-moncha-matcha/80 via-moncha-matcha/60 to-moncha-matcha/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center pt-28 pb-16">
          <Reveal>
            <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-[0.45em] text-moncha-cream">
              {content.office.badge[language]}
            </span>
          </Reveal>
          <Reveal delay={150}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight text-white">
              {language === "vi"
                ? "Không Gian MONCHA Studio"
                : "The MONCHA Tea Studio"}
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-story font-light leading-relaxed text-moncha-cream/90">
              {content.office.title[language]}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. DESIGN PHILOSOPHY & HIGHLIGHTS */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 items-center">
            <div>
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
                  {language === "vi"
                    ? "TRIẾT LÝ THIẾT KẾ"
                    : "DESIGN PHILOSOPHY"}
                </span>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-snug text-moncha-matcha">
                  {language === "vi"
                    ? "Tinh Thần Wabi-Sabi Tối Giản & Tự Nhiên"
                    : "Wabi-Sabi Warmth & Tactile Restraint"}
                </h2>
                <div className="mt-4 h-0.5 w-16 bg-moncha-tea/40" />
              </Reveal>

              <Reveal delay={150}>
                <p className="mt-6 text-sm sm:text-base font-story leading-relaxed text-moncha-matcha/80">
                  {content.office.description[language]}
                </p>
              </Reveal>

              <Reveal delay={250}>
                <div className="mt-8 space-y-4">
                  {content.office.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-md border border-moncha-tea/15 bg-moncha-bg p-5 shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles className="size-4 text-moncha-tea shrink-0" />
                        <h3 className="text-sm font-bold uppercase tracking-wider text-moncha-matcha">
                          {item.title[language]}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm font-story text-moncha-matcha/75 leading-relaxed">
                        {item.desc[language]}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-md overflow-hidden shadow-md">
                  <Image
                    src={getR2ImageUrl("/images/farm/8.jpg")}
                    alt="Ceramic Bowl"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-md overflow-hidden shadow-md">
                  <Image
                    src={getR2ImageUrl("/images/farm/10.jpg")}
                    alt="Tea accessories"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-square rounded-md overflow-hidden shadow-md">
                  <Image
                    src={getR2ImageUrl("/images/farm/12.jpg")}
                    alt="Warm Wood Bench"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/5] rounded-md overflow-hidden shadow-md">
                  <Image
                    src={getR2ImageUrl("/images/farm/14.jpg")}
                    alt="Linen Texture"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. STUDIO GALLERY */}
      <section className="bg-moncha-bg px-5 py-20 md:px-8 md:py-24 border-y border-moncha-matcha/10">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
              {language === "vi" ? "BỘ SƯU TẬP KHÔNG GIAN" : "STUDIO GALLERY"}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-moncha-matcha">
              {language === "vi"
                ? "Từng Góc Nhỏ Đều Thấm Đượm Bình Yên"
                : "Every Corner Exudes Serenity"}
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-moncha-tea/40" />
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
            {galleryImages.map((g, i) => (
              <Reveal
                key={i}
                delay={i * 80}
                className="group relative aspect-square overflow-hidden rounded-md shadow-sm"
              >
                <Image
                  src={getR2ImageUrl(g.src)}
                  alt={g.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {g.caption}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VISITING INFO & BOOKING FORM */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-5xl grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
                {language === "vi"
                  ? "THÔNG TIN GHÉ THĂM"
                  : "VISITING INFORMATION"}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-moncha-matcha">
                {language === "vi"
                  ? "Đón Tiếp Bạn Tại MONCHA"
                  : "Welcoming You to MONCHA"}
              </h2>
              <div className="mt-4 h-0.5 w-16 bg-moncha-tea/40" />
            </Reveal>

            <Reveal
              delay={150}
              className="mt-8 space-y-6 text-sm text-moncha-matcha/80"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-10 items-center justify-center rounded-full bg-moncha-bg text-moncha-tea shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <h3 className="font-bold text-moncha-matcha text-xs uppercase tracking-wider">
                    {language === "vi"
                      ? "Địa chỉ studio & văn phòng"
                      : "Studio Location"}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed">
                    {COMPANY_INFO.address[language]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 items-center justify-center rounded-full bg-moncha-bg text-moncha-tea shrink-0">
                  <Clock className="size-5" />
                </div>
                <div>
                  <h3 className="font-bold text-moncha-matcha text-xs uppercase tracking-wider">
                    {language === "vi"
                      ? "Thời gian mở cửa đón khách"
                      : "Opening Hours"}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm">
                    {COMPANY_INFO.openingHours[language]}
                  </p>
                  <p className="mt-0.5 text-xs text-moncha-matcha/60">
                    {language === "vi"
                      ? "(Chủ Nhật & ngày lễ: Vui lòng liên hệ đặt trước)"
                      : "(Sunday & Public Holidays: By appointment only)"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-10 items-center justify-center rounded-full bg-moncha-bg text-moncha-tea shrink-0">
                  <Coffee className="size-5" />
                </div>
                <div>
                  <h3 className="font-bold text-moncha-matcha text-xs uppercase tracking-wider">
                    {language === "vi"
                      ? "Trải nghiệm trà đạo miễn phí"
                      : "Complimentary Tasting"}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed">
                    {language === "vi"
                      ? "Khách ghé thăm được thưởng thức 1 tuần trà matcha đánh tươi và tư vấn cách pha chế tại gia."
                      : "Visitors are treated to a fresh whisked ceremonial bowl and personal brewing guidance."}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={200}
            className="rounded-md border border-moncha-matcha/15 bg-moncha-bg p-8 shadow-sm"
          >
            <h3 className="font-serif text-2xl font-semibold text-moncha-matcha">
              {language === "vi"
                ? "Đặt Lịch Trải Nghiệm Trà"
                : "Reserve a Tea Tasting Session"}
            </h3>
            <p className="mt-1 text-xs font-story text-moncha-matcha/70">
              {language === "vi"
                ? "Để đảm bảo trải nghiệm tĩnh lặng và chu đáo nhất, chúng tôi ưu tiên phục vụ theo lịch hẹn trước."
                : "To preserve an intimate, unhurried atmosphere, we warmly recommend booking in advance."}
            </p>

            {bookingSubmitted ? (
              <div className="mt-8 rounded-sm bg-white p-6 text-center border border-moncha-tea/30 shadow-sm animate-in fade-in">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-moncha-tea/20 text-moncha-tea mb-3">
                  <Check className="size-6" />
                </div>
                <h4 className="font-serif text-lg font-bold text-moncha-matcha">
                  {language === "vi"
                    ? "Đặt Lịch Thành Công!"
                    : "Reservation Received!"}
                </h4>
                <p className="mt-2 text-xs font-story text-moncha-matcha/80 leading-relaxed">
                  {language === "vi"
                    ? `Cảm ơn bạn ${formData.name}. Đội ngũ MONCHA sẽ liên hệ qua điện thoại để xác nhận lịch hẹn trong ít phút.`
                    : `Thank you ${formData.name}. The MONCHA host team will contact you shortly to confirm.`}
                </p>
                <button
                  type="button"
                  onClick={() => setBookingSubmitted(false)}
                  className="mt-5 text-xs font-semibold uppercase tracking-wider text-moncha-tea hover:underline"
                >
                  {language === "vi" ? "Đặt lịch khác" : "Book another session"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1">
                    {language === "vi"
                      ? "Họ và tên của bạn *"
                      : "Your Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder={
                      language === "vi"
                        ? "Ví dụ: Nguyễn Minh Anh"
                        : "e.g., Jane Doe"
                    }
                    className="w-full rounded-sm border border-moncha-matcha/20 bg-white px-4 py-2.5 text-moncha-matcha focus:border-moncha-tea focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1">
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
                      className="w-full rounded-sm border border-moncha-matcha/20 bg-white px-4 py-2.5 text-moncha-matcha focus:border-moncha-tea focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="email@example.com"
                      className="w-full rounded-sm border border-moncha-matcha/20 bg-white px-4 py-2.5 text-moncha-matcha focus:border-moncha-tea focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1">
                      {language === "vi"
                        ? "Ngày dự kiến ghé thăm"
                        : "Preferred Date"}
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        className="w-full rounded-sm border border-moncha-matcha/20 bg-white px-4 py-2.5 text-moncha-matcha focus:border-moncha-tea focus:outline-none"
                      />
                      <Calendar className="pointer-events-none absolute right-3 top-2.5 size-4 text-moncha-matcha/40" />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1">
                      {language === "vi"
                        ? "Số lượng khách"
                        : "Number of Guests"}
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) =>
                        setFormData({ ...formData, guests: e.target.value })
                      }
                      className="w-full rounded-sm border border-moncha-matcha/20 bg-white px-4 py-2.5 text-moncha-matcha focus:border-moncha-tea focus:outline-none"
                    >
                      <option value="1">
                        1 {language === "vi" ? "người" : "person"}
                      </option>
                      <option value="2">
                        2 {language === "vi" ? "người" : "people"}
                      </option>
                      <option value="3-5">
                        3 - 5 {language === "vi" ? "người" : "people"}
                      </option>
                      <option value="group">
                        5+{" "}
                        {language === "vi"
                          ? "người (Đoàn đối tác)"
                          : "people (Partner Group)"}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold uppercase tracking-wider text-moncha-matcha mb-1">
                    {language === "vi"
                      ? "Ghi chú thêm (dòng trà muốn thử, mục đích...)"
                      : "Additional Notes (tea preferences, purpose...)"}
                  </label>
                  <textarea
                    rows={2}
                    value={formData.note}
                    onChange={(e) =>
                      setFormData({ ...formData, note: e.target.value })
                    }
                    placeholder={
                      language === "vi"
                        ? "Mong muốn tìm hiểu dòng matcha sỉ cho quán cà phê..."
                        : "Interested in wholesale matcha tasting..."
                    }
                    className="w-full rounded-sm border border-moncha-matcha/20 bg-white px-4 py-2.5 text-moncha-matcha focus:border-moncha-tea focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-moncha-matcha py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-all duration-300 hover:bg-moncha-tea"
                >
                  <Send className="size-3.5" />
                  <span>
                    {language === "vi"
                      ? "Xác Nhận Đặt Lịch Ghé Thăm"
                      : "Confirm Reservation"}
                  </span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
