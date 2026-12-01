import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { faqs, plans, site } from "@/data/site";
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

  it("does not invent prices or ratings", () => {
    const json = JSON.stringify([companyStructuredData, posStructuredData]);
    expect(json).not.toMatch(/aggregateRating|"price"|reviewCount/);
  });
});
