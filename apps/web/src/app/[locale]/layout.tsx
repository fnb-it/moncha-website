import type { Metadata } from "next";
import Script from "next/script";
import "../globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Language } from "@/types";

export const metadata: Metadata = {
  title: "MONCHA — Premium Tealeaf | Nghệ Thuật Trà Xanh Nhật Bản",
  description:
    "100% Bột trà xanh matcha và trà thảo mộc nguyên chất nhập khẩu trực tiếp từ Nhật Bản. Đỉnh cao văn hóa trà và phong cách sống an nhiên.",
  icons: {
    icon: "/index/moncha-logo-48x.png",
    shortcut: "/index/moncha-logo-48x.png",
    apple: "/index/moncha-logo-48x.png",
  },
  openGraph: {
    title: "MONCHA — Premium Tealeaf",
    description:
      "Nghệ thuật trà xanh Nhật Bản nguyên chất nhập khẩu trực tiếp.",
    type: "website",
    locale: "vi_VN",
    images: ["/images/products/matcha-pure.jpg"],
  },
};

// Only the locales below exist; any other first segment (e.g. /robots.txt, /abc.html) is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ locale: "vi" }, { locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale = (resolvedParams.locale === "en" ? "en" : "vi") as Language;

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Nunito:ital,wght@0,300;0,400;0,600;0,700;1,300&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-moncha-bg text-moncha-matcha selection:bg-moncha-tea selection:text-white">
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FX9N0B8690"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-FX9N0B8690');
          `}
        </Script>

        <LanguageProvider initialLocale={locale}>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
