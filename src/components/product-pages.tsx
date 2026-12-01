import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Check,
  ChevronDown,
  CreditCard,
  FileSpreadsheet,
  Mail,
  Minus,
  Monitor,
  Phone,
  Printer,
  Smartphone,
} from "lucide-react";
import { useDemo } from "./site-shell";
import { ContactForm } from "./contact-form";
import { PhoneShot, Shot } from "./product-shot";
import { CheckList, FeatureRow, OrderingStage, ShotStage } from "./showcase";
import {
  site,
  faqs,
  posFeatureAreas,
  planComparison,
  plans,
  posFeatures,
  products,
  formatPrice,
  regionFor,
  annualPerMonth,
  annualSaving,
  type BillingPeriod,
  type Currency,
  type Plan,
} from "@/data/site";
import { Regional } from "@/lib/region";
import { companyStructuredData, pageUrl, posStructuredData } from "@/data/seo";

const structuredDataByPath: Record<string, object> = {
  "/": companyStructuredData,
  "/products/pos": posStructuredData,
  "/products/pos/pricing": posStructuredData,
};

type HeadOptions = {
  /** JSON-LD for this page; defaults to the shared data for known paths. */
  structuredData?: object;
  /** "article" for blog posts. */
  ogType?: "website" | "article";
  meta?: { property?: string; name?: string; content: string }[];
};

export function pageHead(
  title: string,
  description: string,
  path = "/",
  options: HeadOptions = {},
) {
  const fullTitle = title.startsWith("Aestrox") ? title : `${title} | Aestrox`;
  const url = pageUrl(path);
  const structuredData = options.structuredData ?? structuredDataByPath[path];
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: "en_IN" },
      { property: "og:type", content: options.ogType ?? "website" },
      ...(options.meta ?? []),
      { property: "og:image", content: site.origin + "/social-preview.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Aestrox business software and POS workspace" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: site.origin + "/social-preview.png" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: structuredData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          },
        ]
      : [],
  };
}

export function PageIntro({
  label,
  title,
  copy,
}: {
  label: string;
  title: string;
  copy: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="kicker">{label}</p>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section className="section faq-section" id="questions" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div>
          <h2 id="faq-title">Frequently asked questions</h2>
          <p>Have something else in mind?</p>
          <Link className="text-link" to="/contact">
            We’re here to help
          </Link>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question}
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              {faq.answerInternational ? (
                <Regional
                  block
                  india={<p>{faq.answer}</p>}
                  international={<p>{faq.answerInternational}</p>}
                />
              ) : (
                <p>{faq.answer}</p>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BottomCTA() {
  const demo = useDemo();
  return (
    <section className="bottom-cta" aria-labelledby="cta-title">
      <div className="container cta-inner">
        <div>
          <h2 id="cta-title">Try Aestrox POS free for {site.trialDays} days.</h2>
          <p>Get set up with help from our team.</p>
        </div>
        <div className="cta-actions">
          <button className="button button-primary" onClick={() => demo({ kind: "trial" })}>
            Start your free trial
          </button>
          <a className="cta-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}

export function AndroidSection() {
  const demo = useDemo();
  return (
    <section className="android-section" id="android" aria-labelledby="android-title">
      <div className="container android-grid">
        <div className="android-copy">
          <p className="kicker">Aestrox for Android</p>
          <h2 id="android-title">Aestrox, where you work.</h2>
          <p>
            Take orders at the table or the counter on Android phones and tablets. Print receipts
            from the device to a compatible receipt printer.
          </p>
          {site.androidStoreUrl ? (
            <a
              className="button button-white"
              href={site.androidStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Smartphone size={19} aria-hidden="true" /> Get the app
            </a>
          ) : (
            <button className="button button-white" onClick={() => demo({ kind: "android" })}>
              <Smartphone size={19} aria-hidden="true" /> Get the app
            </button>
          )}
        </div>
        <div className="android-phones">
          <PhoneShot name="phone-cart" className="handset-back" />
          <PhoneShot name="phone-order" className="handset-front" />
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  const demo = useDemo();
  const [period, setPeriod] = useState<BillingPeriod>("Annual");
  return (
    <section className="section pricing-section" aria-labelledby="pricing-title">
      <div className="container">
        <div className="pricing-head">
          <h2 id="pricing-title">Simple pricing. Pick what your floor needs.</h2>
          <p>
            Lite runs a fast counter. Standard adds tables, the kitchen and your whole team. Both
            start with a {site.trialDays}-day free trial of everything.
          </p>
          <div className="billing-toggle" role="group" aria-label="Billing period">
            {(["Monthly", "Annual"] as const).map((value) => (
              <button key={value} aria-pressed={period === value} onClick={() => setPeriod(value)}>
                {value === "Annual" ? "Yearly" : value}
                {value === "Annual" ? (
                  <span className="toggle-save">
                    Save{" "}
                    <Regional
                      india={`${annualSaving(plans[0], "INR")}%`}
                      international={`${annualSaving(plans[0], "USD")}%`}
                    />
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        <div className="plan-grid">
          {plans.map((plan) => {
            const featured = plan.name === "Standard";
            return (
              <article
                className={`plan-card${featured ? " plan-card-featured" : ""}`}
                key={plan.name}
              >
                <div className="plan-top">
                  <h3>{plan.name}</h3>
                  {featured ? <span className="plan-badge">Best for restaurants</span> : null}
                </div>
                <p className="plan-description">{plan.summary}</p>
                <p className="plan-best-for">{plan.bestFor}</p>
                <Regional
                  block
                  india={<PlanPrice plan={plan} period={period} currency="INR" />}
                  international={<PlanPrice plan={plan} period={period} currency="USD" />}
                />
                <button
                  className={`button ${featured ? "button-primary" : "button-quiet"}`}
                  onClick={() => demo({ kind: "trial", billingPeriod: period, plan: plan.name })}
                >
                  Start free trial
                </button>
                <p className="plan-trial">{site.trialDays} days free. Setup help included.</p>
              </article>
            );
          })}
        </div>

        <div className="plan-compare" role="region" aria-labelledby="compare-title" tabIndex={0}>
          <h3 id="compare-title">Compare plans</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Lite</th>
                <th scope="col">Standard</th>
              </tr>
            </thead>
            {planComparison.map((group) => (
              <tbody key={group.group}>
                <tr className="compare-group">
                  <th colSpan={3} scope="colgroup">
                    {group.group}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    <PlanCell included={row.lite} plan="Lite" />
                    <PlanCell included={row.standard} plan="Standard" />
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <p className="pricing-footnote">
          <Regional
            india="Prices in Indian rupees, including GST."
            international="Prices in US dollars, including tax."
          />{" "}
          Every new business can try all of Standard free for {site.trialDays} days.
        </p>
      </div>
    </section>
  );
}

function PlanPrice({
  plan,
  period,
  currency,
}: {
  plan: Plan;
  period: BillingPeriod;
  currency: Currency;
}) {
  const prices = plan.prices[currency];
  const price = (amount: number) => formatPrice(amount, currency);
  if (period === "Annual") {
    return (
      <div className="plan-price" aria-live="polite">
        <p className="price-line">
          <span className="sr-only">Was </span>
          <s className="price-was">{price(prices.annualList)}</s>
          <span className="sr-only">, now </span>
          <strong className="price-now">{price(prices.annual)}</strong>
          <span className="price-unit">/year, {regionFor(currency).taxNote}</span>
        </p>
        <p className="price-note">
          <span className="price-save">Save {price(prices.annualList - prices.annual)}</span>
          Just {price(annualPerMonth(plan, currency))} a month, billed yearly
        </p>
      </div>
    );
  }
  return (
    <div className="plan-price" aria-live="polite">
      <p className="price-line">
        <strong className="price-now">{price(prices.monthly)}</strong>
        <span className="price-unit">/month, {regionFor(currency).taxNote}</span>
      </p>
      <p className="price-note">
        Billed monthly. Pay yearly and save {annualSaving(plan, currency)}%.
      </p>
    </div>
  );
}

function PlanCell({ included, plan }: { included: boolean; plan: string }) {
  return (
    <td>
      {included ? (
        <Check className="compare-yes" size={18} aria-label={`Included in ${plan}`} />
      ) : (
        <Minus className="compare-no" size={18} aria-label={`Not included in ${plan}`} />
      )}
    </td>
  );
}

export function BillingPage() {
  const demo = useDemo();
  return (
    <main id="main">
      <section className="product-hero">
        <div className="container">
          <div className="product-hero-copy">
            <p className="kicker">Aestrox POS</p>
            <h1>Point of sale for cafés and restaurants.</h1>
            <p className="lede">
              Manage your counter, your kitchen and your team in one place. Use it in the browser or
              on Android.
            </p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => demo({ kind: "trial" })}>
                Start your free trial
              </button>
              <Link className="button button-quiet" to="/products/pos/features">
                See all features
              </Link>
            </div>
          </div>
          <OrderingStage priority />
        </div>
      </section>

      <section className="section" aria-labelledby="essentials-title">
        <div className="container">
          <div className="section-head">
            <h2 id="essentials-title">Run your counter from one workspace.</h2>
            <p>
              Set up your menu, take an order, send it to the kitchen, record the payment and keep a
              clear record of the day.
            </p>
          </div>
          <div className="capabilities">
            {[
              [
                "Orders & billing",
                "Add items, make the changes your guest asks for and complete the bill when you’re ready.",
              ],
              [
                "Kitchen tickets",
                "Orders reach the kitchen screen as tickets that move from new to ready.",
              ],
              ["Tables", "See every table at a glance and add to a bill as guests order more."],
              [
                "Your menu",
                "Organise categories, prices, sizes and add-ons in a way that fits what you serve.",
              ],
              [
                "A record of the day",
                "Find any sale, reprint a receipt or review the day’s sales on your dashboard.",
              ],
              [
                "Your team & locations",
                "Give people the access their role needs and move between the businesses you manage.",
              ],
            ].map(([title, copy]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tinted-section" aria-labelledby="pos-detail-title">
        <div className="container">
          <h2 className="sr-only" id="pos-detail-title">
            Aestrox POS in detail
          </h2>
          <div className="feature-rows">
            <FeatureRow
              label="Kitchen"
              title="The kitchen sees every order."
              visual={<ShotStage name="kitchen" tone="paper" />}
            >
              <p>
                Send an order to the kitchen and your team sees it straight away, with sizes,
                add-ons and notes. Cancellations are marked clearly.
              </p>
            </FeatureRow>
            <FeatureRow
              reverse
              label="Tables"
              title="Every table, one glance."
              visual={<ShotStage name="tables" tone="paper" />}
            >
              <p>
                Free tables, seated guests, how long they have been there and the bill so far. Tap a
                table to add to its order.
              </p>
            </FeatureRow>
            <FeatureRow
              label="Records"
              title="A receipt for every sale."
              visual={<ShotStage name="transactions" secondary="receipt" tone="paper" />}
            >
              <p>
                Settle bills by cash, card or UPI. Every sale gets a numbered receipt with CGST and
                SGST that you can find, reprint or reverse later.
              </p>
            </FeatureRow>
          </div>
        </div>
      </section>

      <AndroidSection />
      <PricingSection />
      <FAQSection />
      <BottomCTA />
    </main>
  );
}

/** Real captures shown beside each feature area (text lives in src/data/site.ts). */
const featureVisuals: Record<(typeof posFeatureAreas)[number]["label"], ReactNode> = {
  Ordering: <ShotStage name="menu" secondary="cart" />,
  "Sizes & add-ons": <ShotStage name="customiser" />,
  Kitchen: <ShotStage name="kitchen" tone="paper" />,
  Tables: <ShotStage name="tables" tone="paper" />,
  "Payments & receipts": <ShotStage name="transactions" secondary="receipt" tone="paper" />,
  Reports: <ShotStage name="dashboard" />,
  Menu: <ShotStage name="menu-manage" tone="paper" />,
  Team: <ShotStage name="team" tone="paper" />,
};

export function FeaturesPage() {
  return (
    <main id="main">
      <PageIntro
        label="Inside Aestrox POS"
        title="Familiar work. One workspace."
        copy="A closer look at the tools your team uses throughout the day, from the first order to the close of business."
      />
      <section className="section features-list" aria-label="Aestrox POS features">
        <div className="container feature-rows">
          {posFeatureAreas.map((area, index) => (
            <FeatureRow
              key={area.label}
              reverse={index % 2 === 1}
              label={area.label}
              title={area.title}
              visual={featureVisuals[area.label]}
            >
              <p>{area.copy}</p>
              <CheckList items={area.points} />
            </FeatureRow>
          ))}
        </div>
      </section>
      <BottomCTA />
    </main>
  );
}

export function HardwarePage() {
  const demo = useDemo();
  return (
    <main id="main">
      <PageIntro
        label="Devices & printing"
        title="Start with the right setup."
        copy="Run Aestrox POS on the computers, tablets and Android phones you already use, and print receipts on the printer that suits your counter."
      />
      <section className="section">
        <div className="container hardware-layout">
          <div className="receipt-stage">
            <Shot name="receipt" className="receipt-shot" sizes="(min-width: 760px) 320px, 80vw" />
          </div>
          <div className="hardware-copy">
            <h2>The bill is part of the experience.</h2>
            <p>
              A readable receipt with your business details and a clear tax breakdown. Choose the
              layout that suits your printer.
            </p>
            <CheckList
              items={[
                "58 mm and 80 mm receipt layouts",
                "A4 for a standard office printer",
                "Browser printing through your device’s print dialog",
                "Direct printing from the Android app to USB, Bluetooth and network printers",
              ]}
            />
            <button className="button button-primary" onClick={() => demo()}>
              Help me set up my printer
            </button>
          </div>
        </div>
      </section>
      <section className="section tinted-section" aria-labelledby="devices-title">
        <div className="container">
          <div className="section-head">
            <h2 id="devices-title">Works with the devices you have.</h2>
          </div>
          <div className="device-grid">
            {(
              [
                [
                  Monitor,
                  "Web",
                  "Use Aestrox in a modern browser on a computer or tablet, and print through your device's print dialog.",
                ],
                [
                  Smartphone,
                  "Android",
                  "Use the Android app on phones and tablets, with direct printing to thermal receipt printers.",
                ],
                [
                  Printer,
                  "Your printer",
                  "Connect USB, Bluetooth and network thermal printers. Tell us your model and our team will help you set it up.",
                ],
              ] as const
            ).map(([Icon, title, copy]) => (
              <article key={title}>
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FAQSection />
      <BottomCTA />
    </main>
  );
}

export function PricingPage() {
  return (
    <main id="main">
      <PageIntro
        label="Aestrox POS pricing"
        title="Plans that fit your floor."
        copy={
          <>
            From{" "}
            <Regional
              india={formatPrice(plans[0].prices.INR.monthly, "INR")}
              international={formatPrice(plans[0].prices.USD.monthly, "USD")}
            />{" "}
            a month, or save{" "}
            <Regional
              india={`${annualSaving(plans[0], "INR")}%`}
              international={`${annualSaving(plans[0], "USD")}%`}
            />{" "}
            when you pay yearly. Start with a {site.trialDays}-day free trial.
          </>
        }
      />
      <PricingSection />
      <FAQSection />
      <BottomCTA />
    </main>
  );
}

export function AboutPage() {
  return (
    <main id="main">
      <PageIntro
        label="About Aestrox"
        title="For the people behind the business."
        copy="Aestrox is a software company with a simple focus: the everyday work that makes a business run."
      />
      <section className="section">
        <div className="container about-statement">
          <h2>Practical tools, built for everyday use.</h2>
          <div>
            <p>
              Aestrox builds software for the people who run businesses. Our focus is on clear
              interfaces, reliable day-to-day use and support when you need it.
            </p>
            <p>
              We’re starting with Aestrox POS for cafés and restaurants. It’s the first part of a
              broader direction: connected tools for business operations, teams and the way people
              work.
            </p>
          </div>
        </div>
      </section>
      <section className="section tinted-section" aria-labelledby="products-title">
        <div className="container">
          <div className="section-head">
            <h2 id="products-title">Our products</h2>
          </div>
          <div className="product-list">
            {products.map((product) => (
              <Link key={product.id} to={product.href} className="product-card">
                <div className="product-card-copy">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <span className="text-link">Explore {product.name}</span>
                </div>
                <div className="product-card-shot">
                  <Shot name={product.image} decorative sizes="(min-width: 760px) 420px, 88vw" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="where-title">
        <div className="container where-grid">
          <h2 id="where-title">Where we work</h2>
          <ul className="place-list">
            <li>
              <strong>Mangalore, India</strong>
              <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
            </li>
            {site.dubaiPhone ? (
              <li>
                <strong>Dubai, UAE</strong>
                <a href={`tel:${site.dubaiPhone}`}>{site.dubaiPhoneDisplay}</a>
              </li>
            ) : null}
            <li>
              <strong>Dublin, Ireland</strong>
              <a href={`tel:${site.irelandPhone}`}>{site.irelandPhoneDisplay}</a>
            </li>
          </ul>
        </div>
      </section>
      <BottomCTA />
    </main>
  );
}

export function ContactPage() {
  return (
    <main id="main">
      <section className="section contact-section">
        <div className="container contact-layout">
          <div>
            <p className="kicker">Contact Aestrox</p>
            <h1>Talk to our team.</h1>
            <p>
              Have a question, want a closer look, or ready to get your team set up? Let’s talk.
            </p>
            <div className="contact-methods">
              <a href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" />
                <span>
                  <small>General enquiries</small>
                  {site.email}
                </span>
              </a>
              <a href={`tel:${site.phone}`}>
                <Phone aria-hidden="true" />
                <span>
                  <small>India sales</small>
                  {site.phoneDisplay}
                </span>
              </a>
              {site.dubaiPhone ? (
                <a href={`tel:${site.dubaiPhone}`}>
                  <Phone aria-hidden="true" />
                  <span>
                    <small>Dubai</small>
                    {site.dubaiPhoneDisplay}
                  </span>
                </a>
              ) : null}
              <a href={`tel:${site.irelandPhone}`}>
                <Phone aria-hidden="true" />
                <span>
                  <small>Ireland</small>
                  {site.irelandPhoneDisplay}
                </span>
              </a>
            </div>
            <div className="contact-support">
              <strong>Already using Aestrox?</strong>
              <p>
                For product help, email{" "}
                <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
              </p>
            </div>
          </div>
          <div className="contact-form-card">
            <h2>Send an enquiry</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}

export function IntegrationsPage() {
  const demo = useDemo();
  return (
    <main id="main">
      <PageIntro
        label="Integrations"
        title="Works with the way you already run."
        copy="Aestrox POS connects to your printers, your payment methods and the spreadsheets your accountant uses."
      />
      <section className="section">
        <div className="container">
          <div className="device-grid device-grid-4">
            {(
              [
                [
                  Printer,
                  "Receipt and kitchen printers",
                  "USB, Bluetooth and network thermal printers from the Android app, and any printer from the browser. 58 mm, 80 mm and A4 layouts.",
                ],
                [
                  CreditCard,
                  "Cash, card and UPI",
                  "Settle each bill by cash, card or UPI. Every payment is saved on its receipt and in your payment mix.",
                ],
                [
                  FileSpreadsheet,
                  "Excel in and out",
                  "Import your menu from Excel, PDF or a photo, and export your sales to Excel for your accountant.",
                ],
                [
                  Smartphone,
                  "Web and Android",
                  "The same workspace in the browser and in the Android app, shared by your whole team.",
                ],
              ] as const
            ).map(([Icon, title, copy]) => (
              <article key={title}>
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="narrow-copy integrations-cta">
            <h2>Using something else?</h2>
            <p>Tell us the tools you use today and our team will plan your setup with you.</p>
            <button className="button button-primary" onClick={() => demo()}>
              Plan my setup
            </button>
          </div>
        </div>
      </section>
      <BottomCTA />
    </main>
  );
}
