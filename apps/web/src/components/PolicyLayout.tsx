import React from "react";
import Link from "next/link";
import { PolicyData } from "@/data/policies";
import { Language } from "@/types";
import { COMPANY_INFO } from "@/data/content";
import {
  ArrowLeft,
  Clock,
  ShieldCheck,
  Mail,
  Phone,
  ChevronRight,
} from "lucide-react";

interface PolicyLayoutProps {
  policy: PolicyData;
  locale: Language;
  currentPath: string;
}

export const PolicyLayout: React.FC<PolicyLayoutProps> = ({
  policy,
  locale,
  currentPath,
}) => {
  const isEn = locale === "en";

  const navItems = [
    {
      label: {
        vi: "Chính sách đổi trả",
        en: "Return Policy",
      },
      href: `/${locale}/policy/return`,
    },
    {
      label: {
        vi: "Chính sách bảo mật",
        en: "Privacy Policy",
      },
      href: `/${locale}/policy/privacy`,
    },
    {
      label: {
        vi: "Điều khoản dịch vụ",
        en: "Terms of Service",
      },
      href: `/${locale}/policy/terms`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] pt-28 pb-20">
      {/* Top Banner & Breadcrumb */}
      <div className="border-b border-moncha-tea/15 bg-white/60 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-moncha-matcha/60 font-medium">
            <Link
              href={`/${locale}`}
              className="hover:text-moncha-matcha transition-colors"
            >
              {isEn ? "Home" : "Trang chủ"}
            </Link>
            <ChevronRight className="size-3" />
            <span>{isEn ? "Policies & Terms" : "Chính sách & Điều khoản"}</span>
            <ChevronRight className="size-3" />
            <span className="text-moncha-matcha font-semibold">
              {policy.title[locale]}
            </span>
          </nav>

          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-moncha-tea/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-moncha-matcha">
              <ShieldCheck className="size-3.5 text-moncha-tea" />
              {isEn ? "Official Policy" : "Chính sách chính thức"}
            </span>
            <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-moncha-matcha sm:text-4xl md:text-5xl">
              {policy.title[locale]}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-moncha-matcha/75 sm:text-base">
              {policy.subtitle[locale]}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-moncha-matcha/50">
              <Clock className="size-3.5" />
              <span>{policy.lastUpdated[locale]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-5xl px-5 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Navigation Sidebar (Desktop) */}
          <aside className="lg:col-span-4">
            <div className="sticky top-32 space-y-6">
              <div className="rounded-2xl border border-moncha-tea/15 bg-white p-5 shadow-sm">
                <h3 className="text-xs font-bold uppercase tracking-widest text-moncha-matcha/60">
                  {isEn ? "Related Policies" : "Danh mục chính sách"}
                </h3>
                <nav className="mt-4 space-y-1">
                  {navItems.map((item) => {
                    const isActive = currentPath.endsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                          isActive
                            ? "bg-moncha-matcha text-white font-semibold shadow-sm"
                            : "text-moncha-matcha/80 hover:bg-moncha-tea/10 hover:text-moncha-matcha"
                        }`}
                      >
                        <span>{item.label[locale]}</span>
                        <ChevronRight
                          className={`size-4 ${
                            isActive ? "text-white" : "text-moncha-matcha/40"
                          }`}
                        />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Direct Support Box */}
              <div className="rounded-2xl border border-moncha-tea/20 bg-gradient-to-br from-moncha-matcha to-[#1b2b1a] p-6 text-white shadow-md">
                <h4 className="font-serif text-lg font-bold text-moncha-cream">
                  {isEn ? "Need assistance?" : "Cần hỗ trợ trực tiếp?"}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#e4f0d5]/80">
                  {isEn
                    ? "Our customer care team is available to assist you with any questions regarding orders, quality, or policies."
                    : "Đội ngũ chăm sóc khách hàng của MONCHA luôn sẵn sàng giải đáp mọi thắc mắc về đơn hàng, chất lượng và chính sách."}
                </p>

                <div className="mt-5 space-y-3 text-xs">
                  <a
                    href={`tel:${COMPANY_INFO.hotline.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 rounded-lg bg-white/10 px-3.5 py-2.5 font-medium text-white transition hover:bg-white/20"
                  >
                    <Phone className="size-4 text-moncha-tea" />
                    <span>Hotline: {COMPANY_INFO.hotline}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-3 rounded-lg bg-white/10 px-3.5 py-2.5 font-medium text-white transition hover:bg-white/20"
                  >
                    <Mail className="size-4 text-moncha-tea" />
                    <span>Email: {COMPANY_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Policy Articles */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-moncha-tea/15 bg-white p-6 sm:p-10 shadow-sm">
              {/* Introduction Note */}
              <div className="mb-10 rounded-2xl bg-moncha-tea/10 p-5 text-sm leading-relaxed text-moncha-matcha border-l-4 border-moncha-tea">
                {policy.intro[locale]}
              </div>

              {/* Sections */}
              <div className="space-y-10 divide-y divide-moncha-tea/15">
                {policy.sections.map((section, idx) => (
                  <section key={idx} className={idx === 0 ? "" : "pt-8"}>
                    <h2 className="font-serif text-xl font-bold text-moncha-matcha sm:text-2xl">
                      {section.title[locale]}
                    </h2>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-moncha-matcha/85 sm:text-base">
                      {section.content[locale].map((paragraph, pIdx) => {
                        const isBullet =
                          paragraph.startsWith("-") ||
                          paragraph.startsWith("•");
                        return (
                          <p
                            key={pIdx}
                            className={
                              isBullet ? "pl-4 text-moncha-matcha/80" : ""
                            }
                          >
                            {paragraph}
                          </p>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>

              {/* Back to Home Link */}
              <div className="mt-12 pt-8 border-t border-moncha-tea/15 flex items-center justify-between">
                <Link
                  href={`/${locale}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-moncha-matcha hover:text-moncha-tea transition-colors"
                >
                  <ArrowLeft className="size-4" />
                  {isEn ? "Back to Homepage" : "Quay lại Trang chủ"}
                </Link>

                <p className="text-xs text-moncha-matcha/50">
                  © 2026 MONCHA. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
