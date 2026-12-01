/** Public brand/product configuration. Never put credentials in this module. */
export const site = {
  name: "Aestrox",
  origin: "https://aestrox.com",
  posUrl: "https://pos.aestrox.com",
  email: "hello@aestrox.com",
  supportEmail: "contact@aestrox.com",
  phone: "+918921868300",
  phoneDisplay: "+91 89218 68300",
  irelandPhone: "+353894243991",
  irelandPhoneDisplay: "+353 89 424 3991",
  // Add the Dubai number here; the footer and contact page show it once set.
  dubaiPhone: "",
  dubaiPhoneDisplay: "",
  trialDays: 14,
  locations: ["Mangalore, India", "Dubai, UAE", "Dublin, Ireland"],
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/aestrox.pos/" },
    { label: "Facebook", url: "https://www.facebook.com/aestrox.pos/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/aestrox/" },
  ],
  // Shared destination for every Android app CTA and the website assistant.
  androidStoreUrl: "https://play.google.com/store/apps/details?id=com.aestrox.pos",
} as const;

/**
 * Add future products here (each with its own pages under /products/<id>/).
 * Navigation, the product sub-navigation, the footer, the company page and the
 * Pricing menu all read this registry, so pricing always belongs to a product.
 */
export const products = [
  {
    id: "pos",
    name: "Aestrox POS",
    shortName: "Point of sale",
    href: "/products/pos" as const,
    pricingHref: "/products/pos/pricing" as const,
    audience: "for cafés and restaurants",
    /** A real capture from public/product, shown on the company page. */
    image: "menu" as const,
    description:
      "Orders, kitchen tickets, tables, receipts and daily reports for cafés and restaurants, on the web and Android.",
    pages: [
      { label: "Overview", to: "/products/pos" },
      { label: "Features", to: "/products/pos/features" },
      { label: "Pricing", to: "/products/pos/pricing" },
      { label: "Devices & printing", to: "/products/pos/hardware" },
      { label: "Integrations", to: "/products/pos/integrations" },
    ] as const,
  },
] as const;

export type Product = (typeof products)[number];

/** What every Aestrox POS workspace includes today. Keep in step with the product. */
export const posFeatures = [
  "Takeaway, dine-in and table orders",
  "Sizes, add-ons and kitchen notes",
  "Kitchen tickets and kitchen screen",
  "Receipts with CGST and SGST",
  "Transactions, reprints and reversals",
  "Sales dashboard",
  "Menu, prices and availability",
  "Team roles and multiple locations",
  "Web and Android",
];

/** The features page and the AI assistant both read these. Keep them true to the product. */
export const posFeatureAreas = [
  {
    label: "Ordering",
    title: "Build an order at the pace of service.",
    copy: "Tap items to add them, change quantities and keep the bill moving. Save an order to finish later or go straight to checkout.",
    points: [
      "Takeaway, dine-in and table orders",
      "Token or guest name on each order",
      "Search by name or initials",
      "Keyboard shortcuts at the counter",
    ],
  },
  {
    label: "Sizes & add-ons",
    title: "Make every order theirs.",
    copy: "Sizes, spice levels and extras are one tap each, with prices and tax worked out for you.",
    points: [
      "Sizes with their own prices",
      "Required and optional choices",
      "Add-ons and kitchen notes",
    ],
  },
  {
    label: "Kitchen",
    title: "Orders reach the kitchen as tickets.",
    copy: "Your kitchen screen shows new, preparing and ready tickets. Print a ticket whenever the kitchen needs paper.",
    points: [
      "Tickets when an order is sent",
      "New, preparing, ready to serve",
      "Cancellations marked in red",
    ],
  },
  {
    label: "Tables",
    title: "Run the floor from the counter.",
    copy: "Group tables by area, see who is seated and for how long, and open the bill for any table.",
    points: [
      "Indoor and outdoor areas",
      "Free and occupied at a glance",
      "Bill so far on each table",
    ],
  },
  {
    label: "Payments & receipts",
    title: "Keep the details within reach.",
    copy: "Settle every bill by cash, card or UPI. Each payment is saved with its numbered receipt, so the day closes with clear records.",
    points: [
      "Cash, card and UPI",
      "Numbered receipts with CGST and SGST",
      "Find, reprint or reverse a sale",
      "58 mm, 80 mm and A4 layouts",
    ],
  },
  {
    label: "Reports",
    title: "Keep an eye on the day.",
    copy: "Your dashboard brings together sales, orders and your average bill, compared with yesterday.",
    points: ["Sales by hour", "Busiest hour of the day", "Payment and order type mix"],
  },
  {
    label: "Menu",
    title: "Keep what you serve up to date.",
    copy: "Manage categories, prices and GST rates. Switch an item off when it runs out and back on when it returns.",
    points: [
      "Categories, sizes and add-ons",
      "GST rate per item",
      "Drag to reorder",
      "Photos or icons",
    ],
  },
  {
    label: "Team",
    title: "The right access for the right people.",
    copy: "Invite your team, choose their role and connect them to the locations they work in.",
    points: [
      "Owner, cashier, waiter and kitchen roles",
      "Access by location",
      "Pause access without losing history",
    ],
  },
] as const;

export type EnquiryKind = "trial" | "demo" | "pricing" | "android" | "contact";
export type BillingPeriod = "Monthly" | "Annual";
export type PlanName = "Lite" | "Standard";
export type Enquiry = { kind: EnquiryKind; billingPeriod?: BillingPeriod; plan?: PlanName };

/**
 * Pricing regions. Visitors in India see INR; everyone else sees USD. The USD
 * prices are set for the international market, not converted from INR (about
 * ₹92 to the dollar on 1 December 2026). Add country tiers here later.
 */
export type Currency = "INR" | "USD";
export type PriceRegion = "india" | "international";
/** All published prices include tax: GST in India, applicable taxes elsewhere. */
export const priceRegions = {
  india: {
    currency: "INR",
    label: "India",
    taxNote: "incl. GST",
    taxSentence: "Prices include GST.",
  },
  international: {
    currency: "USD",
    label: "Outside India",
    taxNote: "incl. tax",
    taxSentence: "Prices include tax.",
  },
} as const satisfies Record<
  PriceRegion,
  { currency: Currency; label: string; taxNote: string; taxSentence: string }
>;
export const regionFor = (currency: Currency) =>
  currency === "INR" ? priceRegions.india : priceRegions.international;

/** Whole currency units with local grouping: ₹11,999 or $469. */
export function formatPrice(amount: number, currency: Currency) {
  return currency === "INR"
    ? "₹" + amount.toLocaleString("en-IN")
    : "$" + amount.toLocaleString("en-US");
}

/** Kept for INR-only copy such as llms.txt checks. */
export const formatRupees = (amount: number) => formatPrice(amount, "INR");

type PlanPrices = { monthly: number; annual: number; annualList: number };

/**
 * Aestrox POS plans and their published prices in whole currency units.
 * `annualList` is the full yearly price shown struck through beside `annual`.
 */
export const plans = [
  {
    name: "Lite",
    summary: "Fast billing for the counter.",
    bestFor: "Cafés, bakeries, takeaways and quick-service counters",
    prices: {
      INR: { monthly: 499, annual: 3999, annualList: 5999 },
      USD: { monthly: 19, annual: 149, annualList: 229 },
    },
  },
  {
    name: "Standard",
    summary: "Your counter, your tables, your kitchen and your whole team.",
    bestFor: "Restaurants with dine-in tables and a kitchen",
    prices: {
      INR: { monthly: 999, annual: 7999, annualList: 11999 },
      USD: { monthly: 39, annual: 299, annualList: 469 },
    },
  },
] as const satisfies readonly {
  name: PlanName;
  summary: string;
  bestFor: string;
  prices: Record<Currency, PlanPrices>;
}[];

export type Plan = (typeof plans)[number];

/** Effective monthly cost of the annual plan, rounded to the whole unit. */
export const annualPerMonth = (plan: Plan, currency: Currency) =>
  Math.round(plan.prices[currency].annual / 12);
/** Percentage saved on the annual plan against its full yearly price. */
export const annualSaving = (plan: Plan, currency: Currency) =>
  Math.round((1 - plan.prices[currency].annual / plan.prices[currency].annualList) * 100);

const [lite, standard] = plans;

/** The pricing FAQ answer in one currency. */
function pricingAnswer(currency: Currency) {
  const price = (plan: Plan, key: keyof PlanPrices) =>
    formatPrice(plan.prices[currency][key], currency);
  return `Lite is ${price(lite, "monthly")} a month and Standard is ${price(standard, "monthly")} a month. Pay yearly and Lite is ${price(lite, "annual")} a year (was ${price(lite, "annualList")}) and Standard is ${price(standard, "annual")} a year (was ${price(standard, "annualList")}). ${regionFor(currency).taxSentence} Lite covers billing, GST receipts, discounts, the menu and reports. Standard adds tables, kitchen tickets (KOT), the kitchen display and waiter and kitchen accounts. Every plan starts with a ${site.trialDays}-day free trial.`;
}

export type Faq = {
  question: string;
  /** Shown to visitors in India and used in structured data. */
  answer: string;
  /** Shown instead of `answer` to visitors outside India, when prices differ. */
  answerInternational?: string;
};

export const faqs: readonly Faq[] = [
  {
    question: "What is Aestrox?",
    answer:
      "Aestrox builds software for the everyday work of running a business. Our first product, Aestrox POS, brings ordering, billing and business oversight into one workspace for cafés and restaurants.",
  },
  {
    question: "Can I see it with my own business in mind?",
    answer:
      "Yes. Request a demo and tell us a little about your business. We can walk through your menu, service style and existing setup before you decide.",
  },
  {
    question: "What devices can I use?",
    answer:
      "Aestrox POS works in the browser on computers and tablets, and as an Android app on phones and tablets. Our team helps you pick the right device and printer for your counter.",
  },
  {
    question: "How much does Aestrox POS cost?",
    answer: pricingAnswer("INR"),
    answerInternational: pricingAnswer("USD"),
  },
  {
    question: "How do I start the free trial?",
    answer: `Select Start your free trial and share your business details. Our team will contact you to set up your ${site.trialDays}-day trial and help you get your menu and team ready.`,
  },
  {
    question: "Can I use my existing printer?",
    answer:
      "In most cases, yes. The Android app prints straight to USB, Bluetooth and network thermal receipt printers, and the browser prints to any printer your computer uses, in 58 mm, 80 mm or A4. Send us your printer model and we will help you connect it.",
  },
  {
    question: "Which payment methods can I accept?",
    answer:
      "Cash, card and UPI. Choose the method at checkout and it is saved on the receipt, in your transactions and in the payment mix on your sales dashboard.",
  },
  {
    question: "Can my team work across more than one location?",
    answer:
      "Yes. Team access is linked to organisations and locations, and members can switch between the businesses they have permission to access. We can help you plan your setup during onboarding.",
  },
  {
    question: "How do I get help after getting started?",
    answer: `Contact ${site.supportEmail} for product support. For a new setup, a demo or a pricing question, use ${site.email} or call our India sales number ${site.phoneDisplay}.`,
  },
];

/** Feature comparison for the pricing table. Keep it true to the product. */
export const planComparison: readonly {
  group: string;
  rows: readonly { feature: string; lite: boolean; standard: boolean }[];
}[] = [
  {
    group: "Billing",
    rows: [
      { feature: "Takeaway, delivery and dine-in by token", lite: true, standard: true },
      { feature: "Sizes, add-ons and order notes", lite: true, standard: true },
      { feature: "Save bills and settle them later", lite: true, standard: true },
      { feature: "Cash, card and UPI recorded at checkout", lite: true, standard: true },
      { feature: "Discounts and coupon codes", lite: true, standard: true },
      { feature: "GST receipts, reprints and reversals", lite: true, standard: true },
    ],
  },
  {
    group: "Tables and kitchen",
    rows: [
      { feature: "Table map with floor areas", lite: false, standard: true },
      { feature: "Kitchen tickets (KOT) with notes", lite: false, standard: true },
      { feature: "Live kitchen display", lite: false, standard: true },
    ],
  },
  {
    group: "Menu and reports",
    rows: [
      { feature: "Menu with categories, photos and GST rates", lite: true, standard: true },
      { feature: "Import your menu from Excel, PDF or a photo", lite: true, standard: true },
      { feature: "Sales dashboard and day-end summary", lite: true, standard: true },
      { feature: "Excel export for your accountant", lite: true, standard: true },
    ],
  },
  {
    group: "Team and devices",
    rows: [
      { feature: "Owner and cashier accounts", lite: true, standard: true },
      { feature: "Waiter and kitchen accounts", lite: false, standard: true },
      { feature: "Bluetooth, USB and network receipt printers", lite: true, standard: true },
      { feature: "Web and Android apps", lite: true, standard: true },
    ],
  },
];
