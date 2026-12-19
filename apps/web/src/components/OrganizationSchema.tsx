const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://moncha.vn/#organization",
  name: "MONCHA",
  url: "https://moncha.vn/",
  logo: "https://moncha.vn/index/logo-moncha-tealeaf.png",
  email: "info@moncha.vn",
  telephone: "+84968099119",
  sameAs: [
    "https://www.facebook.com/moncha.premiumtealeaf",
    "https://www.instagram.com/monchatealeaf",
    "https://shopee.vn/monchatealeaf",
  ],
  parentOrganization: {
    "@type": "LocalBusiness",
    "@id": "https://www.vietspecialtycoffee.vn/#fnb-vietnam",
    name: "CÔNG TY CỔ PHẦN DỊCH VỤ FNB VIỆT NAM",
    url: "https://www.vietspecialtycoffee.vn/",
  },
};

// JSON-LD for search engines: the brand and its parent company.
export function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
    />
  );
}
