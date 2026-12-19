"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONTENT, COMPANY_INFO } from "@/data/content";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types";
import { Reveal } from "@/components/Reveal";
import { ProductModal } from "@/components/ProductModal";
import { OrganizationSchema } from "@/components/OrganizationSchema";
import { getR2ImageUrl } from "@/lib/r2";
import {
  ChevronDown,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function HomePage() {
  const { language } = useLanguage();
  const content = SITE_CONTENT;
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      <OrganizationSchema />
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-moncha-matcha">
        <div className="absolute inset-0">
          <Image
            src={getR2ImageUrl("/images/farm/1.jpg")}
            alt="Japanese Green Tea Farm"
            fill
            priority
            className="object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-moncha-matcha/80 via-moncha-matcha/20 to-moncha-matcha/95" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white pt-24 pb-16">
          {/* <Reveal delay={100}>
            <span className="inline-block mb-6 rounded-full border border-moncha-cream/30 bg-moncha-cream/10 px-4 py-1.5 text-[0.65rem] sm:text-xs font-semibold uppercase tracking-[0.35em] text-moncha-cream backdrop-blur-sm">
              {content.hero.badge[language]}
            </span>
          </Reveal> */}

          <Reveal delay={200}>
            <h1 className="font-serif text-5xl sm:text-8xl md:text-9xl font-semibold leading-none tracking-ultra-wide text-white drop-shadow-sm">
              MONCHA
            </h1>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-6 text-lg sm:text-2xl font-light tracking-[0.18em] text-moncha-cream font-story">
              {content.hero.subtitle[language]}
            </p>
          </Reveal>

          <Reveal delay={400}>
            <p className="mx-auto mt-6 max-w-xl text-balance text-sm sm:text-base font-light leading-relaxed text-white/80">
              {content.hero.description[language]}
            </p>
          </Reveal>

          <Reveal delay={500}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={`/${language}/products`}
                className="group inline-flex items-center gap-2 rounded-sm bg-moncha-tea px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-lg transition-all duration-300 hover:bg-moncha-tea/90 hover:shadow-moncha-tea/30"
              >
                <span>{content.hero.ctaProducts[language]}</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href={`/${language}/about`}
                className="inline-flex items-center rounded-sm border border-white/40 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:bg-white hover:text-moncha-matcha"
              >
                {content.hero.ctaStory[language]}
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/70">
          <span className="text-[0.6rem] uppercase tracking-[0.35em]">
            {content.hero.scrollDown[language]}
          </span>
          <ChevronDown className="size-4 animate-bounce text-moncha-cream" />
        </div>
      </section>

      {/* 2. THREE PILLARS */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            {/* Left column */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
              <Reveal>
                <div className="font-sans font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-neutral-900 leading-none">
                  100%
                </div>
                <div className="mt-2 font-sans font-extrabold text-lg sm:text-xl md:text-2xl tracking-[0.15em] text-neutral-900 uppercase leading-snug">
                  ORGANIC
                  <br className="hidden sm:inline" /> TEALEAF
                </div>
              </Reveal>
            </div>

            {/* Right column */}
            <div className="md:col-span-8 flex flex-col text-left">
              <Reveal delay={150}>
                <h2 className="text-xl sm:text-xl md:text-xl font-bold tracking-[0.25em] text-neutral-900 uppercase ">
                  {language === "vi"
                    ? "Chào mừng bạn đến với Moncha"
                    : "Welcome to Moncha"}
                </h2>
              </Reveal>

              <Reveal delay={250}>
                <div className="mt-5 space-y-3 text-sm sm:text-base font-story leading-relaxed text-neutral-700 tracking-wide">
                  <p>
                    {language === "vi"
                      ? "Tại MONCHA, chúng tôi là tự hào là đơn vị chuyên cung cấp Matcha nguyên chất, trà thảo mộc và trà xanh cao cấp, nhập khẩu trực tiếp từ Nhật Bản. Mỗi sản phẩm đều được chọn lọc từ những lá trà tươi chất lượng cao, đảm bảo nguyên chất 100%, không hương liệu, không chất bảo quản."
                      : "At MONCHA, we take pride in bringing you 100% pure matcha powder imported directly from Japan — a land celebrated for its refined tea ceremonies and deep harmony between humanity and nature."}
                  </p>
                  <p>
                    {language === "vi"
                      ? "Khám phá bộ sưu tập Matcha Pure Powder, Matcha Latte và các loại trà thảo mộc, hoa khô tự nhiên, mang đến hương vị tinh khiết và lợi ích tuyệt vời cho sức khỏe. Hãy để MONCHA đồng hành cùng bạn trên hành trình hướng đến sức khỏe, cân bằng và vẻ đẹp tự nhiên từ bên trong."
                      : "Our products is crafted from premium leaves, nurtured and harvested on generational farms by master tea artisans dedicated to excellence."}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WELCOME BANNER */}
      <section className="bg-moncha-cream/35 px-5 py-10 md:px-8 md:py-12 border-y border-moncha-cream">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-moncha-tea">
              {content.pillars.subtitle[language]}
            </span>
            <h2 className="hidden md:flex mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-wider text-moncha-matcha flex-col md:flex-row items-center justify-center gap-1 md:gap-4">
              <span>Healthy</span>
              <span className="text-moncha-tea/60 font-light select-none">
                -
              </span>
              <span>Energy</span>
              <span className="text-moncha-tea/60 font-light select-none">
                -
              </span>
              <span>Sustainable</span>
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-moncha-tea/40" />
          </Reveal>

          <div className="mt-8 md:mt-12 grid grid-cols-1 gap-12 sm:grid-cols-3">
            {content.pillars.items.map((pillar, idx) => (
              <Reveal
                key={pillar.id}
                delay={idx * 150}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative size-44 sm:size-48 md:size-52 overflow-hidden rounded-full ring-2 ring-moncha-matcha/10 shadow-lg transition-transform duration-700 group-hover:scale-105 group-hover:ring-moncha-tea/40">
                  <Image
                    src={getR2ImageUrl(pillar.image)}
                    alt={pillar.title[language]}
                    fill
                    sizes="220px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-moncha-matcha/10 transition-opacity group-hover:opacity-0" />
                </div>
                <span className="mt-4 font-serif text-xl font-medium tracking-[0.2em] text-moncha-tea">
                  {pillar.sub[language]}
                </span>
                <h3 className="mt-1 text-lg font-bold tracking-[0.2em] text-moncha-matcha">
                  {pillar.title[language]}
                </h3>
                <p className="mt-3 max-w-xs text-xs sm:text-sm font-story leading-relaxed text-moncha-matcha/75">
                  {pillar.description[language]}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND STORY TEASER */}
      <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-md shadow-2xl">
            <Image
              src={getR2ImageUrl("/images/farm/4.jpg")}
              alt="Shaded Tea Plantation Japan"
              fill
              sizes="(max-width: 1024px) 100vw, 550px"
              className="object-cover object-top transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-moncha-matcha/40 to-transparent" />

            {/* Responsive Tag: Top-Right on mobile, Bottom on desktop */}
            <div className="absolute top-4 right-4 max-w-[200px] p-2.5 sm:top-auto sm:right-6 sm:bottom-6 sm:left-6 sm:max-w-none sm:p-4 rounded-sm bg-white/90 backdrop-blur-md border border-white/20 text-right sm:text-left">
              <p className="text-[0.65rem] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-moncha-tea font-bold leading-tight">
                {language === "vi"
                  ? "ĐỒN ĐIỀN TRÀ NHẬT BẢN"
                  : "JAPANESE HERITAGE FARM"}
              </p>
              <p className="mt-0.5 sm:mt-1 text-[0.65rem] sm:text-xs text-moncha-matcha/80 leading-snug">
                {language === "vi"
                  ? "Kỹ thuật che râm thủ công giữ trọn tinh chất diệp lục & EGCG"
                  : "Traditional Tana shading preserving chlorophyll & pure L-theanine"}
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
                {content.story.badge[language]}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-snug text-moncha-matcha">
                {content.story.heading[language]}
              </h2>
              <div className="mt-4 h-0.5 w-16 bg-moncha-tea/40" />
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-8 rounded-sm border-l-4 border-moncha-tea bg-moncha-bg p-5 text-sm sm:text-base italic leading-relaxed text-moncha-matcha font-story">
                {content.story.originQuote[language]}
              </div>
            </Reveal>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-moncha-matcha/80 font-story">
              {content.story.paragraphs[language].slice(0, 2).map((p, i) => (
                <Reveal key={i} delay={200 + i * 100}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={400} className="mt-8">
              <Link
                href={`/${language}/about`}
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-moncha-matcha transition-colors hover:text-moncha-tea"
              >
                <span>
                  {language === "vi"
                    ? "Tìm hiểu câu chuyện chi tiết"
                    : "Discover Full Brand Story"}
                </span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS SHOWCASE */}
      <section className="bg-moncha-bg px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
                {language === "vi"
                  ? "BỘ SƯU TẬP NỔI BẬT"
                  : "FEATURED COLLECTION"}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-moncha-matcha">
                {language === "vi"
                  ? "Tinh Hoa Trà Xanh & Thảo Mộc và nhiều nữa"
                  : "Signature Japanese Tealeaf"}
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <Link
                href={`/${language}/products`}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-moncha-matcha hover:text-moncha-tea transition-colors"
              >
                <span>
                  {language === "vi"
                    ? "Xem toàn bộ sản phẩm"
                    : "View all products"}
                </span>
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((p, idx) => (
              <Reveal
                key={p.id}
                delay={idx * 100}
                className="group flex flex-col overflow-hidden rounded-md border border-moncha-matcha/10 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div
                  className="relative aspect-square overflow-hidden bg-moncha-bg p-4 cursor-pointer"
                  onClick={() => setSelectedProduct(p)}
                >
                  <Image
                    src={getR2ImageUrl(p.image)}
                    alt={p.name[language]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    className="absolute left-3 top-3 z-10 rounded-sm px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider shadow-sm"
                    style={{
                      backgroundColor: p.accentColor,
                      color: p.accentTextColor || "#FFFFFF",
                    }}
                  >
                    {p.weight}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span
                    className="text-[0.65rem] font-bold uppercase tracking-wider mb-1 line-clamp-1"
                    style={{ color: p.accentColor }}
                  >
                    {p.subtitle[language]}
                  </span>

                  <h3
                    onClick={() => setSelectedProduct(p)}
                    className="font-serif text-lg font-semibold text-moncha-matcha group-hover:text-moncha-tea transition-colors cursor-pointer"
                  >
                    {p.name[language]}
                  </h3>

                  <p className="mt-2 flex-1 text-xs font-story text-moncha-matcha/75 line-clamp-2">
                    {p.description[language]}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-moncha-matcha/10 pt-3 text-xs">
                    <button
                      onClick={() => setSelectedProduct(p)}
                      className="font-medium text-moncha-matcha hover:underline underline-offset-4"
                    >
                      {language === "vi" ? "Chi tiết" : "Details"}
                    </button>

                    <a
                      href={p.shopeeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-moncha-tea hover:text-moncha-matcha transition-colors"
                    >
                      <ShoppingBag className="size-3.5" />
                      <span>Shopee</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW TO ENJOY MATCHA */}
      <section className="bg-moncha-matcha px-5 py-24 md:px-8 md:py-32 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 items-center">
            <Reveal className="relative aspect-[5/4] overflow-hidden rounded-md shadow-2xl">
              <Image
                src={getR2ImageUrl("/index/how-to.png")}
                alt="Whisking Matcha Bowl"
                fill
                sizes="(max-width: 1024px) 100vw, 550px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-moncha-matcha/20" />
            </Reveal>

            <div>
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-[0.4em] text-moncha-cream">
                  {content.ritual.badge[language]}
                </span>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-white">
                  {content.ritual.title[language]}
                </h2>
                <div className="mt-4 h-0.5 w-16 bg-moncha-cream/40" />
              </Reveal>

              <div className="mt-8 space-y-6">
                {content.ritual.steps.map((st, i) => (
                  <Reveal
                    key={st.num}
                    delay={i * 120}
                    className="flex gap-4 items-start"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-moncha-cream/30 font-serif text-base font-bold text-moncha-cream">
                      {st.num}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-moncha-cream">
                        {st.name[language]}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm font-story text-white/80 leading-relaxed">
                        {st.desc[language]}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal
                delay={400}
                className="mt-8 rounded-sm bg-white/10 p-4 border border-white/15 text-xs text-moncha-cream"
              >
                {content.ritual.tip[language]}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TEA SPACE & STUDIO TEASER */}
      {/* <section className="bg-white px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl grid grid-cols-1 gap-14 lg:grid-cols-2 items-center">
          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
                {content.office.badge[language]}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-moncha-matcha">
                {content.office.title[language]}
              </h2>
              <div className="mt-4 h-0.5 w-16 bg-moncha-tea/40" />
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 text-sm sm:text-base font-story leading-relaxed text-moncha-matcha/80">
                {content.office.description[language]}
              </p>
            </Reveal>

            <Reveal delay={250} className="mt-8">
              <ul className="space-y-3 text-xs sm:text-sm text-moncha-matcha/85">
                {content.office.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-moncha-tea shrink-0" />
                    <span>{h.title[language]}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={350} className="mt-10">
              <Link
                href={`/${language}/office`}
                className="inline-flex items-center gap-2 rounded-sm bg-moncha-matcha px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-moncha-tea"
              >
                <span>
                  {language === "vi"
                    ? "Khám phá không gian studio"
                    : "Explore Tea Studio"}
                </span>
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={200} className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-md overflow-hidden shadow-md">
                <Image
                  src={getR2ImageUrl("/images/farm/6.jpg")}
                  alt="Minimalist Tea Room"
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/5] rounded-md overflow-hidden shadow-md">
                <Image
                  src={getR2ImageUrl("/images/farm/8.jpg")}
                  alt="Tea Cup and Natural Light"
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="relative aspect-[4/5] rounded-md overflow-hidden shadow-md">
                <Image
                  src={getR2ImageUrl("/images/farm/10.jpg")}
                  alt="Handcrafted Ceramics"
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-md overflow-hidden shadow-md">
                <Image
                  src={getR2ImageUrl("/images/farm/12.jpg")}
                  alt="Greenery and Wood"
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section> */}

      {/* 8. WHOLESALE & CONTACT CTA BANNER */}
      <section className="bg-moncha-cream/40 px-5 py-20 md:px-8 border-t border-moncha-cream">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-moncha-tea">
              {content.contact.wholesaleBadge[language]}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-moncha-matcha">
              {language === "vi"
                ? "Đồng Hành Cùng MONCHA Để Tạo Nên Những Trải Nghiệm Hương Vị Tự Nhiên"
                : "Partner with MONCHA to Create Natural Flavor Experiences"}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm font-story leading-relaxed text-moncha-matcha/80">
              {content.contact.wholesaleDesc[language]}
            </p>
            <div className="flex justify-center">
              <div className="mt-4 h-0.5 w-16 bg-moncha-tea/40"></div>
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm font-story leading-relaxed text-moncha-matcha/80">
              {content.contact.wholesaleMission[language]}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href={`/${language}/contact`}
                className="rounded-sm bg-moncha-matcha px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-moncha-tea transition-colors shadow-md"
              >
                {language === "vi"
                  ? "Đăng ký nhận báo giá sỉ"
                  : "Request Wholesale Catalog"}
              </Link>
              <a
                href={COMPANY_INFO.shopee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-moncha-matcha/30 bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-moncha-matcha hover:border-moncha-matcha transition-colors"
              >
                <ShoppingBag className="size-4 text-moncha-tea" />
                <span>
                  {language === "vi"
                    ? "Mua lẻ trên Shopee"
                    : "Retail on Shopee"}
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
