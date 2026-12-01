import logo from "@/assets/aestrox-logo-clean.png";
import { faqs, formatRupees, plans, posFeatures, site } from "./site";

/**
 * Public URL for a route. Netlify serves prerendered pages at `/path/`, and
 * `/path` redirects there, so canonicals and the sitemap use the trailing slash.
 */
export function pageUrl(path: string) {
  return site.origin + (path === "/" || path.endsWith("/") ? path : path + "/");
}

const organizationId = `${site.origin}/#organization`;
const posAppId = `${site.origin}/products/pos/#software`;

// Public, verifiable company facts only. Do not add fictional ratings, prices,
// offices or a SearchAction for a search feature that does not exist.
const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: site.origin,
  logo: new URL(logo, site.origin).href,
  description:
    "Aestrox builds business software. Its first product, Aestrox POS, is point of sale and billing software for cafés and restaurants, on the web and Android.",
  email: site.email,
  telephone: site.phone,
  sameAs: site.socials.map((social) => social.url),
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phone,
      email: site.email,
      areaServed: "IN",
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.irelandPhone,
      email: site.email,
      areaServed: "IE",
    },
    { "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail },
  ],
};

const website = {
  "@type": "WebSite",
  "@id": `${site.origin}/#website`,
  name: site.name,
  url: site.origin,
  inLanguage: "en",
  publisher: { "@id": organizationId },
};

// Published plan prices from site.ts. No aggregateRating: ratings must come from
// real reviews (the Play Store shows its own).
const offerRegions = [
  { currency: "INR", eligibleRegion: { "@type": "Country", name: "IN" } },
  { currency: "USD", eligibleRegion: undefined },
] as const;
const posOffers = plans.flatMap((plan) =>
  offerRegions.flatMap(({ currency, eligibleRegion }) =>
    (
      [
        ["monthly", "P1M", "month"],
        ["annual", "P1Y", "year"],
      ] as const
    ).map(([key, billingDuration, unitText]) => ({
      "@type": "Offer",
      name: `Aestrox POS ${plan.name}, ${key === "annual" ? "yearly" : "monthly"} (${currency})`,
      price: String(plan.prices[currency][key]),
      priceCurrency: currency,
      url: pageUrl("/products/pos/pricing"),
      ...(eligibleRegion ? { eligibleRegion } : {}),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(plan.prices[currency][key]),
        priceCurrency: currency,
        billingDuration,
        unitText,
        valueAddedTaxIncluded: true,
      },
    })),
  ),
);

const posApplication = {
  "@type": "SoftwareApplication",
  "@id": posAppId,
  name: "Aestrox POS",
  url: pageUrl("/products/pos"),
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Restaurant and café point of sale (POS) and billing software",
  operatingSystem: "Web browser, Android",
  description: `Restaurant and café POS billing software with GST receipts (CGST and SGST), kitchen tickets (KOT), a kitchen display, table management, menu management, discounts, team roles and a sales dashboard. Runs in the browser and on Android, from ${formatRupees(plans[0].prices.INR.monthly)} a month with a ${site.trialDays}-day free trial.`,
  featureList: posFeatures.join(", "),
  installUrl: site.androidStoreUrl,
  downloadUrl: site.androidStoreUrl,
  screenshot: `${site.origin}/product/menu.webp`,
  image: `${site.origin}/social-preview.png`,
  publisher: { "@id": organizationId },
  sameAs: [site.androidStoreUrl],
  offers: posOffers,
};

const faqPage = {
  "@type": "FAQPage",
  "@id": `${site.origin}/#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export const companyStructuredData = {
  "@context": "https://schema.org",
  "@graph": [organization, website, posApplication, faqPage],
};

export const posStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    posApplication,
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Aestrox", item: pageUrl("/") },
        { "@type": "ListItem", position: 2, name: "Aestrox POS", item: pageUrl("/products/pos") },
      ],
    },
  ],
};
