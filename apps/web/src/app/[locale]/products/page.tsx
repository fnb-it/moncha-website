"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { PRODUCTS } from "@/data/products";
import { ProductCategory, Product } from "@/types";
import { Reveal } from "@/components/Reveal";
import { ProductModal } from "@/components/ProductModal";
import { getR2ImageUrl } from "@/lib/r2";
import { ShoppingBag, Eye, ShieldCheck, Sparkles, Filter } from "lucide-react";

export default function ProductsPage() {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories: {
    id: ProductCategory;
    label: { vi: string; en: string };
  }[] = [
    { id: "all", label: { vi: "Tất cả sản phẩm", en: "All Products" } },
    { id: "matcha-pure", label: { vi: "Bột Matcha Pure", en: "Matcha Pure" } },
    { id: "matcha-latte", label: { vi: "Matcha Latte", en: "Matcha Latte" } },
    { id: "herbal-tea", label: { vi: "Trà Thảo Mộc", en: "Herbal Teas" } },
    { id: "dried-fruit", label: { vi: "Trái Cây Sấy", en: "Dried Fruits" } },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO HEADER */}
      <section className="bg-moncha-matcha px-5 pb-16 pt-32 text-center text-white md:px-8 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.45em] text-moncha-cream">
              {language === "vi" ? "DANH MỤC SẢN PHẨM" : "OUR COLLECTION"}
            </span>
          </Reveal>
          <Reveal delay={150}>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight">
              {language === "vi"
                ? "Bộ Sưu Tập MONCHA"
                : "The MONCHA Collection"}
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-sm sm:text-base font-story leading-relaxed text-[#e4f0d5]/85">
              {language === "vi"
                ? "Từ bột Matcha nguyên chất nhập khẩu Nhật Bản đến các dòng trà hoa thảo mộc sấy mộc thanh lành. Mỗi sản phẩm được gói ghém cẩn trọng cho khoảnh khắc thưởng trà an yên."
                : "From artisan ceremonial Japanese matcha to delicate cold-dried floral herbal infusions. Mindfully packed to bring ritualistic serenity to your everyday life."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. CATEGORY FILTERS & PRODUCTS GRID */}
      <section className="bg-moncha-bg px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-moncha-matcha/60 mr-2 uppercase tracking-wider">
              <Filter className="size-3.5" />
              {language === "vi" ? "Phân loại:" : "Filter:"}
            </span>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 ${
                    isSelected
                      ? "bg-moncha-matcha text-white shadow-md"
                      : "border border-moncha-matcha/20 bg-white text-moncha-matcha/80 hover:border-moncha-matcha hover:text-moncha-matcha"
                  }`}
                >
                  {cat.label[language]}
                </button>
              );
            })}
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((p, idx) => (
              <Reveal
                key={p.id}
                delay={idx * 80}
                className="group flex flex-col overflow-hidden rounded-md border border-moncha-matcha/10 bg-white shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <div
                  className="relative aspect-square overflow-hidden bg-moncha-bg p-5 cursor-pointer"
                  onClick={() => setSelectedProduct(p)}
                >
                  <Image
                    src={getR2ImageUrl(p.image)}
                    alt={p.name[language]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    className="absolute left-4 top-4 z-10 rounded-sm px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider shadow-sm"
                    style={{
                      backgroundColor: p.accentColor,
                      color: p.accentTextColor || "#FFFFFF",
                    }}
                  >
                    {p.weight}
                  </span>

                  <div className="absolute inset-0 bg-moncha-matcha/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-moncha-matcha shadow-lg backdrop-blur-sm">
                      <Eye className="size-3.5" />
                      <span>
                        {language === "vi" ? "Xem chi tiết" : "Quick View"}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span
                    className="text-[0.65rem] font-bold uppercase tracking-wider mb-1 line-clamp-1"
                    style={{ color: p.accentColor }}
                  >
                    {p.subtitle[language]}
                  </span>

                  <h3
                    onClick={() => setSelectedProduct(p)}
                    className="font-serif text-xl font-semibold text-moncha-matcha group-hover:text-moncha-tea transition-colors cursor-pointer"
                  >
                    {p.name[language]}
                  </h3>

                  <p className="mt-3 text-xs font-story leading-relaxed text-moncha-matcha/75 line-clamp-3">
                    {p.description[language]}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {p.features[language].slice(0, 2).map((feat, i) => (
                      <span
                        key={i}
                        className="rounded-sm bg-moncha-bg px-2 py-0.5 text-[0.65rem] text-moncha-matcha/80 border border-moncha-matcha/10"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-moncha-matcha/10 pt-4 text-xs">
                    <button
                      onClick={() => setSelectedProduct(p)}
                      className="font-semibold text-moncha-matcha hover:text-moncha-tea transition-colors underline-offset-4 hover:underline"
                    >
                      {language === "vi"
                        ? "Xem hướng dẫn pha"
                        : "Brewing guide"}
                    </button>

                    <a
                      href={p.shopeeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-moncha-tea hover:text-moncha-matcha transition-colors"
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

      {/* 3. QUALITY ASSURANCE BAR */}
      <section className="bg-white px-5 py-14 border-t border-moncha-matcha/10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 gap-6 sm:grid-cols-3 text-center">
          <div className="flex flex-col items-center p-4">
            <ShieldCheck className="size-8 text-moncha-tea mb-3" />
            <h4 className="text-xs font-bold uppercase tracking-widest text-moncha-matcha">
              {language === "vi"
                ? "100% Nguyên liệu tự nhiên"
                : "100% Natural ingredients"}
            </h4>
            <p className="mt-1 text-xs font-story text-moncha-matcha/70">
              {language === "vi"
                ? "Matcha được nhập khẩu từ Nhật và các loại trà từ các vườn trồng hữu cơ"
                : "Matcha imported from Japan and teas from organic plantations"}
            </p>
          </div>

          <div className="flex flex-col items-center p-4">
            <Sparkles className="size-8 text-moncha-tea mb-3" />
            <h4 className="text-xs font-bold uppercase tracking-widest text-moncha-matcha">
              {language === "vi"
                ? "Không Phẩm Màu & Hóa Chất"
                : "Zero Synthetic Additives"}
            </h4>
            <p className="mt-1 text-xs font-story text-moncha-matcha/70">
              {language === "vi"
                ? "Sắc xanh ngọc bích và hương thơm tự nhiên thuần khiết"
                : "Natural chlorophyll hue and unadulterated sweet aroma"}
            </p>
          </div>

          <div className="flex flex-col items-center p-4">
            <ShoppingBag className="size-8 text-moncha-tea mb-3" />
            <h4 className="text-xs font-bold uppercase tracking-widest text-moncha-matcha">
              {language === "vi"
                ? "Giao Hàng Toàn Quốc"
                : "Nationwide Fast Shipping"}
            </h4>
            <p className="mt-1 text-xs font-story text-moncha-matcha/70">
              {language === "vi"
                ? "Đặt hàng dễ dàng qua Shopee Mall chính hãng"
                : "Convenient purchasing via our official verified Shopee store"}
            </p>
          </div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
