import type { Metadata } from "next";
import { PRIVACY_POLICY } from "@/data/policies";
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
      ? "Privacy Policy | MONCHA — Premium Tealeaf"
      : "Chính sách Bảo mật Thông tin | MONCHA — Premium Tealeaf",
    description: PRIVACY_POLICY.subtitle[lang],
    openGraph: {
      title: PRIVACY_POLICY.title[lang],
      description: PRIVACY_POLICY.subtitle[lang],
      type: "website",
    },
  };
}

export default async function PrivacyPolicyPage({ params }: PageProps) {
  const { locale } = await params;
  const lang = (locale === "en" ? "en" : "vi") as Language;

  return (
    <PolicyLayout
      policy={PRIVACY_POLICY}
      locale={lang}
      currentPath={`/${lang}/policy/privacy`}
    />
  );
}
