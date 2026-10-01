"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Product } from "../types";
import { useLanguage } from "../context/LanguageContext";
import { getR2ImageUrl } from "../lib/r2";
import {
  X,
  ShoppingBag,
  Sparkles,
  Coffee,
  Compass,
  Leaf,
  Clock,
} from "lucide-react";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
}) => {
  const { language } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (product) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const imageUrl = getR2ImageUrl(product.image);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md bg-white p-6 sm:p-8 md:p-10 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-5 top-5 z-10 rounded-full p-2 text-moncha-matcha/60 transition-colors hover:bg-black/5 hover:text-moncha-matcha"
        >
          <X className="size-6" />
        </button>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-center">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-md bg-moncha-bg border border-moncha-tea/15 flex items-center justify-center p-4">
            <Image
              src={imageUrl}
              alt={product.name[language]}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            <span
              className="absolute left-4 top-4 z-10 rounded-sm px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider shadow-sm"
              style={{
                backgroundColor: product.accentColor,
                color: product.accentTextColor || "#FFFFFF",
              }}
            >
              {product.weight}
            </span>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-1.5"
              style={{ color: product.accentColor }}
            >
              {product.subtitle[language]}
            </span>

            <h2
              id="modal-product-title"
              className="font-serif text-2xl sm:text-3xl font-semibold leading-tight text-moncha-matcha"
            >
              {product.name[language]}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-moncha-matcha/80 font-story">
              {product.description[language]}
            </p>

            {/* Origin & Specs */}
            <div className="mt-5 space-y-2.5 border-y border-moncha-matcha/10 py-4 text-xs">
              <div className="flex items-center gap-2 text-moncha-matcha/80">
                <Compass className="size-3.5 text-moncha-tea shrink-0" />
                <span className="font-semibold text-moncha-matcha">
                  {language === "vi" ? "Nguồn gốc:" : "Origin:"}
                </span>
                <span>{product.origin[language]}</span>
              </div>

              {product.ingredients && (
                <div className="flex items-start gap-2 text-moncha-matcha/80">
                  <Leaf className="size-3.5 text-moncha-tea shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-moncha-matcha">
                      {language === "vi" ? "Thành phần:" : "Ingredients:"}
                    </span>{" "}
                    <span>{product.ingredients[language]}</span>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2 text-moncha-matcha/80">
                <Coffee className="size-3.5 text-moncha-tea shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-moncha-matcha">
                    {language === "vi" ? "Cách dùng:" : "Brewing / Usage:"}
                  </span>{" "}
                  <span>{product.brewing[language]}</span>
                </div>
              </div>

              {product.shelfLife && (
                <div className="flex items-start gap-2 text-moncha-matcha/80">
                  <Clock className="size-3.5 text-moncha-tea shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-moncha-matcha">
                      {language === "vi"
                        ? "Hạn dùng & Bảo quản:"
                        : "Shelf Life & Storage:"}
                    </span>{" "}
                    <span>{product.shelfLife[language]}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Features list */}
            <div className="mt-4">
              <span className="text-[0.7rem] font-bold uppercase tracking-wider text-moncha-matcha/60">
                {language === "vi"
                  ? "Công dụng & Đặc tính nổi bật"
                  : "Key Benefits & Highlights"}
              </span>
              <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-moncha-matcha/80">
                {product.features[language].map((f, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <Sparkles className="size-3 text-moncha-tea shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Shopee Button */}
            <div className="mt-6 pt-2">
              <a
                href={product.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-moncha-matcha px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-md transition-all duration-300 hover:bg-moncha-tea"
              >
                <ShoppingBag className="size-4" />
                <span>
                  {language === "vi"
                    ? "Mua ngay trên Shopee"
                    : "Shop on Shopee"}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
