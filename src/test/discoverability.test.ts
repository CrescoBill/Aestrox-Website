import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { faqs, formatPrice, formatRupees, plans, site } from "@/data/site";
import { articles } from "@/content/blog";
import { companyStructuredData, pageUrl, posStructuredData } from "@/data/seo";

const llms = readFileSync(join(process.cwd(), "public", "llms.txt"), "utf8");

describe("llms.txt", () => {
  it("states the same public facts as the site", () => {
    for (const fact of [
      site.androidStoreUrl,
      site.posUrl,
      site.email,
      site.supportEmail,
      site.phoneDisplay,
      site.irelandPhoneDisplay,
      `${site.trialDays}-day free trial`,
      ...site.socials.map((social) => social.url),
      ...plans.map((plan) => plan.name),
      ...plans.flatMap((plan) =>
        (["INR", "USD"] as const).flatMap((currency) => [
          `${formatPrice(plan.prices[currency].monthly, currency)} a month`,
          `${formatPrice(plan.prices[currency].annual, currency)} a year`,
          `was ${formatPrice(plan.prices[currency].annualList, currency)}`,
        ]),
      ),
      ...articles.map((article) => `https://aestrox.com/blog/${article.slug}/`),
    ]) {
      expect(llms).toContain(fact);
    }
  });

  it("links only to final page URLs", () => {
    for (const [, url] of llms.matchAll(/\]\((https:\/\/aestrox\.com[^)]*)\)/g)) {
      expect(url?.endsWith("/")).toBe(true);
    }
  });
});

describe("Structured data", () => {
  it("uses the trailing-slash page URLs Netlify serves", () => {
    expect(pageUrl("/")).toBe("https://aestrox.com/");
    expect(pageUrl("/products/pos")).toBe("https://aestrox.com/products/pos/");
  });

  it("describes the Android app and every FAQ", () => {
    const graph = companyStructuredData["@graph"] as Record<string, unknown>[];
    const app = graph.find((node) => node["@type"] === "SoftwareApplication");
    const faq = graph.find((node) => node["@type"] === "FAQPage") as {
      mainEntity: unknown[];
    };
    expect(app?.["installUrl"]).toBe(site.androidStoreUrl);
    expect(faq.mainEntity).toHaveLength(faqs.length);
    expect(JSON.stringify(posStructuredData)).toContain(site.androidStoreUrl);
  });

  it("publishes the real plan prices and no invented ratings", () => {
    const json = JSON.stringify([companyStructuredData, posStructuredData]);
    expect(json).not.toMatch(/aggregateRating|reviewCount/);
    for (const plan of plans) {
      for (const currency of ["INR", "USD"] as const) {
        expect(json).toContain(
          `"price":"${plan.prices[currency].monthly}","priceCurrency":"${currency}"`,
        );
        expect(json).toContain(
          `"price":"${plan.prices[currency].annual}","priceCurrency":"${currency}"`,
        );
      }
    }
  });
});

describe("Plan prices", () => {
  it("formats rupees with Indian grouping", () => {
    expect(formatRupees(11999)).toBe("₹11,999");
    expect(formatRupees(499)).toBe("₹499");
    expect(formatPrice(469, "USD")).toBe("$469");
  });

  it("charges more outside India than a straight conversion", () => {
    // About ₹92 to the dollar on 1 December 2026.
    for (const plan of plans) {
      for (const key of ["monthly", "annual", "annualList"] as const) {
        expect(plan.prices.USD[key] * 92).toBeGreaterThan(plan.prices.INR[key]);
      }
      expect(plan.prices.USD.annual).toBeLessThan(plan.prices.USD.annualList);
      expect(plan.prices.INR.annual).toBeLessThan(plan.prices.INR.annualList);
    }
  });
});
