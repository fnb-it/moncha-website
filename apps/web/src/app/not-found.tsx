"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home } from "lucide-react";
import "./globals.css";

export default function RootNotFound() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/vi");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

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
            Đường dẫn bạn đang tìm kiếm không tồn tại hoặc đã được chuyển hướng
            về trang chủ.
          </p>

          <div className="mt-6 rounded-md border border-moncha-matcha/15 bg-white p-4 shadow-sm">
            <p className="text-xs sm:text-sm font-medium text-moncha-matcha/90">
              Tự động chuyển về trang chủ sau{" "}
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-moncha-matcha text-xs font-bold text-white mx-1">
                {countdown}
              </span>{" "}
              giây
            </p>
          </div>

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
