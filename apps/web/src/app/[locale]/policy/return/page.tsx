import type { Metadata } from "next";
import { RETURN_POLICY } from "@/data/policies";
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
      ? "Return & Refund Policy | MONCHA — Premium Tealeaf"
      : "Chính sách đổi trả & Hoàn tiền | MONCHA — Premium Tealeaf",
    description: RETURN_POLICY.subtitle[lang],
    openGraph: {
      title: RETURN_POLICY.title[lang],
      description: RETURN_POLICY.subtitle[lang],
      type: "website",
    },
  };
}

export default async function ReturnPolicyPage({ params }: PageProps) {
  const { locale } = await params;
  const lang = (locale === "en" ? "en" : "vi") as Language;

  return (
    <PolicyLayout
      policy={RETURN_POLICY}
      locale={lang}
      currentPath={`/${lang}/policy/return`}
    />
  );
}
