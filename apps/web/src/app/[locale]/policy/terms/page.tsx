import type { Metadata } from "next";
import { TERMS_POLICY } from "@/data/policies";
import { PolicyLayout } from "@/components/PolicyLayout";
import { Language } from "@/types";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const lang = (locale === "en" ? "en" : "vi") as Language;
  const isEn = lang === "en";

  return {
    title: isEn
      ? "Terms of Service | MONCHA — Premium Tealeaf"
      : "Điều khoản Sử dụng Dịch vụ | MONCHA — Premium Tealeaf",
    description: TERMS_POLICY.subtitle[lang],
    openGraph: {
      title: TERMS_POLICY.title[lang],
      description: TERMS_POLICY.subtitle[lang],
      type: "website",
    },
  };
}

export default async function TermsPolicyPage({ params }: PageProps) {
  const { locale } = await params;
  const lang = (locale === "en" ? "en" : "vi") as Language;

  return (
    <PolicyLayout
      policy={TERMS_POLICY}
      locale={lang}
      currentPath={`/${lang}/policy/terms`}
    />
  );
}
