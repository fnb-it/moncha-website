import type { MetadataRoute } from "next";

const BASE = "https://moncha.vn";

// Public pages, without the locale prefix. /office is left out: it redirects home.
const PAGES = [
  "",
  "/about",
  "/products",
  "/contact",
  "/policy/privacy",
  "/policy/return",
  "/policy/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) =>
    (["vi", "en"] as const).map((locale) => ({
      url: `${BASE}/${locale}${page}`,
      changeFrequency: page.startsWith("/policy") ? ("yearly" as const) : ("monthly" as const),
      priority: page === "" ? 1 : page.startsWith("/policy") ? 0.3 : 0.8,
      alternates: {
        languages: {
          vi: `${BASE}/vi${page}`,
          en: `${BASE}/en${page}`,
        },
      },
    }))
  );
}
