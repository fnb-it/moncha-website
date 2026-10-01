"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";
import { NAV_ITEMS, COMPANY_INFO } from "../data/content";
import { Menu, X, ShoppingBag } from "lucide-react";
import Image from "next/image";

export const Header: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLocalizedHref = (id: string) => {
    return id === "home" ? `/${language}` : `/${language}/${id}`;
  };

  const isActive = (id: string) => {
    const target = getLocalizedHref(id);
    if (id === "home") {
      return pathname === `/${language}` || pathname === `/${language}/`;
    }
    return pathname.startsWith(target);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        mobileMenuOpen || isScrolled
          ? "bg-moncha-matcha shadow-md py-3 text-white"
          : "bg-gradient-to-b from-moncha-matcha/80 via-moncha-matcha/40 to-transparent py-5 text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Brand Logo */}
        <Link
          href={`/${language}`}
          className="group flex items-center focus:outline-none"
          aria-label="MONCHA - Trang chủ"
        >
          <Image
            src="/index/logo-moncha-tealeaf-white.png"
            alt="MONCHA - Premium Tealeaf"
            width={160}
            height={48}
            priority
            className="h-9 md:h-11 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.id);
            return (
              <Link
                key={item.id}
                href={getLocalizedHref(item.id)}
                className={`group relative text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 py-1 ${
                  active
                    ? "text-moncha-cream font-semibold"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label[language]}
                <span
                  className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-moncha-cream transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Shopee CTA + Language Toggle */}
        <div className="flex items-center gap-4">
          <a
            href={COMPANY_INFO.shopee}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-[0.7rem] font-medium tracking-wider text-white transition-colors duration-300 hover:bg-white hover:text-moncha-matcha hover:border-white"
          >
            <ShoppingBag className="size-3.5" />
            <span>Shopee</span>
          </a>

          {/* Language Toggle: VN | EN */}
          <div className="flex items-center rounded-full bg-black/20 px-2.5 py-1 text-xs font-medium tracking-widest text-white backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setLanguage("vi")}
              aria-pressed={language === "vi"}
              className={`transition-opacity px-1 ${
                language === "vi"
                  ? "text-moncha-cream font-bold opacity-100"
                  : "opacity-50 hover:opacity-80"
              }`}
            >
              VN
            </button>
            <span className="opacity-30 mx-1">|</span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`transition-opacity px-1 ${
                language === "en"
                  ? "text-moncha-cream font-bold opacity-100"
                  : "opacity-50 hover:opacity-80"
              }`}
            >
              EN
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-white lg:hidden focus:outline-none"
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="size-6" />
            ) : (
              <Menu className="size-6" />
            )}
          </button>
        </div>
      </div>

      {/* Backdrop overlay when Mobile Drawer is open */}
      <div
        className={`fixed inset-0 top-0 z-30 bg-black/50 transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer (Solid full white background, fixed & stable at any scroll position) */}
      <div
        className={`fixed inset-x-0 top-[60px] z-40 lg:hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="bg-white border-b border-moncha-matcha/10 px-6 py-8 shadow-2xl flex flex-col gap-5 text-center">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.id);
            return (
              <Link
                key={item.id}
                href={getLocalizedHref(item.id)}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm uppercase tracking-[0.25em] transition-colors py-2 rounded-lg ${
                  active
                    ? "text-moncha-tea font-bold bg-moncha-tea/10"
                    : "text-moncha-matcha hover:text-moncha-tea hover:bg-black/5"
                }`}
              >
                {item.label[language]}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-moncha-matcha/10 flex justify-center">
            <a
              href={COMPANY_INFO.shopee}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-moncha-tea px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md hover:bg-moncha-tea/90"
            >
              <ShoppingBag className="size-4" />
              <span>Gian hàng Shopee</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
