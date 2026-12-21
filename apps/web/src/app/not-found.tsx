"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import "./globals.css";

export default function RootNotFound() {
  return (
    <html lang="vi">
      <body className="flex min-h-screen flex-col items-center justify-center bg-moncha-bg text-moncha-matcha px-5 py-24 text-center">
        <div className="mx-auto max-w-lg">
          <span className="inline-block rounded-full bg-moncha-matcha/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-moncha-matcha">
            Lỗi 404 / 404 Error
          </span>

          <h1 className="mt-4 font-serif text-7xl font-bold tracking-tight text-moncha-matcha sm:text-8xl">
            404
          </h1>

          <h2 className="mt-2 font-serif text-2xl font-semibold text-moncha-matcha sm:text-3xl">
            Không Tìm Thấy Trang / Page Not Found
          </h2>

          <p className="mt-4 text-sm font-story leading-relaxed text-moncha-matcha/75 sm:text-base">
            Đường dẫn bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/vi"
              className="inline-flex items-center gap-2 rounded-sm bg-moncha-matcha px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-moncha-tea hover:shadow-lg"
            >
              <Home className="size-4" />
              <span>Về trang chủ ngay</span>
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
