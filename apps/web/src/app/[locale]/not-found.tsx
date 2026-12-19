"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const { language } = useLanguage();

  const isVi = language === "vi";

  return (
    <div className="flex min-h-[75vh] w-full flex-col items-center justify-center px-5 py-24 text-center">
      <div className="mx-auto max-w-lg">
        {/* Badge */}
        <span className="inline-block rounded-full bg-moncha-matcha/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-moncha-matcha">
          {isVi ? "Lỗi 404" : "404 Error"}
        </span>

        {/* Big 404 Header */}
        <h1 className="mt-4 font-serif text-7xl font-bold tracking-tight text-moncha-matcha sm:text-8xl">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-2 font-serif text-2xl font-semibold text-moncha-matcha sm:text-3xl">
          {isVi ? "Không Tìm Thấy Trang" : "Page Not Found"}
        </h2>

        {/* Description */}
        <p className="mt-4 text-sm font-story leading-relaxed text-moncha-matcha/75 sm:text-base">
          {isVi
            ? "Đường dẫn bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ."
            : "The page you are looking for does not exist or has been removed."}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/${language}`}
            className="inline-flex items-center gap-2 rounded-sm bg-moncha-matcha px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-moncha-tea hover:shadow-lg"
          >
            <Home className="size-4" />
            <span>{isVi ? "Về trang chủ ngay" : "Back to Home Now"}</span>
          </Link>

          <Link
            href={`/${language}/products`}
            className="inline-flex items-center gap-2 rounded-sm border border-moncha-matcha/30 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-moncha-matcha transition-colors hover:border-moncha-matcha hover:text-moncha-tea"
          >
            <ArrowLeft className="size-4" />
            <span>{isVi ? "Xem sản phẩm" : "Explore Products"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
