"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONTENT, COMPANY_INFO } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { getR2ImageUrl } from "@/lib/r2";
import { Mountain, Leaf, MapPin, Receipt, Mail, Phone } from "lucide-react";

export default function AboutPage() {
  const { language } = useLanguage();
  const content = SITE_CONTENT;

  const farmGallery = [
    {
      src: "/images/farm/1.jpg",
      title: language === "vi" ? "Đồi chè sương sớm" : "Misty Tea Terraces",
    },
    {
      src: "/images/farm/3.jpg",
      title: language === "vi" ? "Kỹ thuật phủ râm" : "Canopy Shading",
    },
    {
      src: "/images/farm/5.jpg",
      title: language === "vi" ? "Búp trà tươi xanh" : "Fresh Spring Shoots",
    },
    {
      src: "/images/farm/7.jpg",
      title: language === "vi" ? "Nông dân lành nghề" : "Dedicated Growers",
    },
    {
      src: "/images/farm/9.jpg",
      title: language === "vi" ? "Lựa chọn búp trà" : "Selective Harvest",
    },
    {
      src: "/images/farm/11.jpg",
      title: language === "vi" ? "Hài hòa thiên nhiên" : "Natural Balance",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO BANNER */}
      <section className="relative flex min-h-[65svh] items-center justify-center overflow-hidden bg-moncha-matcha text-white">
        <div className="absolute inset-0">
          <Image
            src={getR2ImageUrl("/images/farm/2.jpg")}
            alt="Japanese Tea Terraces"
            fill
            priority
            className="object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-moncha-matcha/80 via-moncha-matcha/60 to-moncha-matcha/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center pt-28 pb-16">
          <Reveal>
            <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-[0.45em] text-moncha-cream">
              {content.story.badge[language]}
            </span>
          </Reveal>
          <Reveal delay={150}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight text-white">
              {language === "vi"
                ? "Câu Chuyện Về MONCHA"
                : "The Story of MONCHA"}
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-story font-light leading-relaxed text-moncha-cream/90">
              {language === "vi"
                ? "Nơi sự thuần khiết đỉnh cao gặp gỡ tinh hoa nghệ thuật trà đạo Nhật Bản."
                : "Where pristine alpine purity meets the quiet depths of Japanese tea ceremony."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. THE DUAL SOUL: MONTBLANC & CHA */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-5xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
              {language === "vi" ? "Ý NIỆM TÊN GỌI" : "ORIGIN OF OUR NAME"}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-moncha-matcha/80">
              <strong className="font-bold text-[#254A21]">Mon</strong>tblanc ×
              Japanese <strong className="font-bold text-[#254A21]">Cha</strong>
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-moncha-tea/40" />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal
              delay={100}
              className="rounded-md border border-moncha-tea/20 bg-moncha-bg p-8 shadow-sm"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-moncha-matcha text-moncha-cream mb-6">
                <Mountain className="size-6" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-moncha-matcha">
                MONTBLANC
              </h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-moncha-tea">
                {language === "vi"
                  ? "Đỉnh Núi Cao Nhất Châu Âu"
                  : "The Highest Peak in Europe"}
              </p>
              <p className="mt-4 text-sm font-story leading-relaxed text-moncha-matcha/80">
                {language === "vi"
                  ? "Montblanc đại diện cho sự thuần khiết, sạch sẽ, tĩnh lặng và vĩnh cửu. Đó là kim chỉ nam cho tiêu chuẩn sản phẩm của MONCHA: không pha tạp, không hóa chất, giữ trọn vẹn sự tinh khôi của đất trời."
                  : "Montblanc embodies eternal purity, untouched silence, and enduring clarity. It establishes our non-negotiable benchmark: unadulterated botanical integrity untouched by synthetic shortcuts."}
              </p>
            </Reveal>

            <Reveal
              delay={200}
              className="rounded-md border border-moncha-tea/20 bg-moncha-bg p-8 shadow-sm"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-moncha-tea text-white mb-6">
                <Leaf className="size-6" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-moncha-matcha">
                CHA (茶)
              </h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-moncha-tea">
                {language === "vi"
                  ? "Tinh Hoa Trà Nhật Bản"
                  : "Soul of Japanese Tea Culture"}
              </p>
              <p className="mt-4 text-sm font-story leading-relaxed text-moncha-matcha/80">
                {language === "vi"
                  ? "“Cha” là phát âm từ trà trong tiếng Nhật. Là biểu trưng của nghệ thuật sống chậm, sự hòa ái, tĩnh lặng và tôn trọng thiên nhiên. Mỗi tách trà là một hành trình trở về với chính mình."
                  : "“Cha” is the sacred Japanese word for tea. It symbolizes mindful presence, harmony (wa), reverence (kei), purity (sei), and peace (jaku), transforming daily sips into serene self-connection."}
              </p>
            </Reveal>
          </div>

          <Reveal
            delay={300}
            className="mt-12 rounded-md bg-moncha-cream/30 p-8 text-center border border-moncha-cream"
          >
            <p className="mx-auto max-w-2xl font-story text-base sm:text-lg italic text-moncha-matcha leading-relaxed">
              {content.story.originQuote[language]}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. FARM & ARTISAN CRAFTSMANSHIP */}
      <section className="bg-moncha-matcha px-5 py-20 md:px-8 md:py-28 text-white">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-moncha-cream">
              {content.craft.badge[language]}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-white">
              {content.craft.title[language]}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm text-white/80 font-story">
              {content.craft.description[language]}
            </p>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-moncha-cream/40" />
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {content.craft.steps.map((st, i) => (
              <Reveal
                key={st.step}
                delay={i * 120}
                className="flex flex-col rounded-md border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
              >
                <span className="font-serif text-3xl font-bold text-moncha-cream mb-4">
                  {st.step}
                </span>
                <h3 className="text-sm font-bold uppercase tracking-wider text-moncha-cream leading-snug">
                  {st.title[language]}
                </h3>
                <p className="mt-3 text-xs font-story text-white/80 leading-relaxed">
                  {st.text[language]}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FARM PHOTO GALLERY */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
              {language === "vi"
                ? "HÌNH ẢNH NÔNG TRẠI"
                : "GLIMPSES OF THE ESTATE"}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-moncha-matcha">
              {language === "vi"
                ? "Hành Trình Xanh Từ Đất Trời Nhật Bản"
                : "A Green Journey from Japanese Soils"}
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-moncha-tea/40" />
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
            {farmGallery.map((img, i) => (
              <Reveal
                key={i}
                delay={i * 80}
                className="group relative aspect-square overflow-hidden rounded-md shadow-sm"
              >
                <Image
                  src={getR2ImageUrl(img.src)}
                  alt={img.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {img.title}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE VALUES */}
      <section className="bg-moncha-bg px-5 py-20 md:px-8 md:py-24 border-y border-moncha-matcha/10">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
              {language === "vi" ? "GIÁ TRỊ CỐT LÕI" : "CORE VALUES"}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-moncha-matcha">
              {content.pillars.title[language]}
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-moncha-tea/40" />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {content.pillars.items.map((it, idx) => (
              <Reveal
                key={it.id}
                delay={idx * 150}
                className="rounded-md bg-white p-8 border border-moncha-matcha/10 text-center shadow-sm"
              >
                <div className="mx-auto flex size-14 items-center justify-center rounded-full border-2 border-moncha-tea font-serif text-xl font-bold text-moncha-matcha mb-5">
                  {it.number}
                </div>
                <h3 className="text-base font-bold tracking-[0.2em] text-moncha-matcha">
                  {it.title[language]}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-moncha-tea">
                  {it.sub[language]}
                </p>
                <p className="mt-4 text-xs sm:text-sm font-story leading-relaxed text-moncha-matcha/75">
                  {it.description[language]}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CORPORATE TRANSPARENCY & INFORMATION */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
              {language === "vi" ? "HỒ SƠ DOANH NGHIỆP" : "CORPORATE PROFILE"}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-moncha-matcha">
              {COMPANY_INFO.brandName}
            </h2>
            <p className="mt-2 text-sm text-moncha-tea font-semibold">
              {COMPANY_INFO.name[language]}
            </p>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-moncha-tea/40" />
          </Reveal>

          <Reveal
            delay={150}
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <div className="rounded-md border border-moncha-matcha/15 bg-moncha-bg p-5 flex items-start gap-4">
              <MapPin className="size-5 text-moncha-tea shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-moncha-matcha">
                  {language === "vi" ? "Trụ sở văn phòng" : "Registered Office"}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-moncha-matcha/80 leading-relaxed">
                  {COMPANY_INFO.address[language]}
                </p>
              </div>
            </div>

            <div className="rounded-md border border-moncha-matcha/15 bg-moncha-bg p-5 flex items-start gap-4">
              <Receipt className="size-5 text-moncha-tea shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-moncha-matcha">
                  {language === "vi"
                    ? "Mã số doanh nghiệp"
                    : "Tax Identification"}
                </p>
                <p className="mt-1 text-sm font-semibold text-moncha-matcha">
                  MST: {COMPANY_INFO.mst}
                </p>
                <p className="mt-0.5 text-xs text-moncha-matcha/60">
                  {language === "vi"
                    ? "Đăng ký bởi Sở Kế hoạch & Đầu tư TP.HCM"
                    : "Registered with HCMC Dept of Planning & Investment"}
                </p>
              </div>
            </div>

            <div className="rounded-md border border-moncha-matcha/15 bg-moncha-bg p-5 flex items-start gap-4">
              <Mail className="size-5 text-moncha-tea shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-moncha-matcha">
                  {language === "vi" ? "Hộp thư điện tử" : "Official Email"}
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-1 inline-block text-sm font-medium text-moncha-matcha hover:text-moncha-tea"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="rounded-md border border-moncha-matcha/15 bg-moncha-bg p-5 flex items-start gap-4">
              <Phone className="size-5 text-moncha-tea shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-moncha-matcha">
                  Hotline Hỗ Trợ
                </p>
                <a
                  href={`tel:${COMPANY_INFO.hotline.replace(/\s+/g, "")}`}
                  className="mt-1 inline-block text-sm font-semibold text-moncha-matcha hover:text-moncha-tea"
                >
                  {COMPANY_INFO.hotline}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
