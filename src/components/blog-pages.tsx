import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { articles, type Article } from "@/content/blog";
import { Markdown } from "@/lib/markdown";
import { site } from "@/data/site";
import { pageUrl } from "@/data/seo";
import { BottomCTA, PageIntro } from "./product-pages";
import { ShotStage } from "./showcase";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
export const formatDate = (iso: string) => dateFormat.format(new Date(iso + "T00:00:00Z"));

/** Reading time at about 220 words a minute. */
export const readingMinutes = (article: Article) =>
  Math.max(1, Math.round(article.body.split(/\s+/).length / 220));

const newestFirst = [...articles].sort((a, b) => b.published.localeCompare(a.published));

function ArticleMeta({ article }: { article: Article }) {
  return (
    <p className="article-meta">
      <span>{article.category}</span>
      <time dateTime={article.updated}>{formatDate(article.updated)}</time>
      <span>{readingMinutes(article)} min read</span>
    </p>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="blog-card">
      <ArticleMeta article={article} />
      <h2>
        <Link to="/blog/$slug" params={{ slug: article.slug }}>
          {article.title}
        </Link>
      </h2>
      <p>{article.description}</p>
      <span className="text-link" aria-hidden="true">
        Read the guide
      </span>
    </article>
  );
}

export function BlogIndexPage() {
  return (
    <main id="main">
      <PageIntro
        label="Aestrox blog"
        title="Guides for running a better restaurant."
        copy="Practical advice on billing, kitchens, GST receipts, printers and daily numbers for café and restaurant owners."
      />
      <section className="section blog-section" aria-label="Articles">
        <div className="container blog-grid">
          {newestFirst.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
      <BottomCTA />
    </main>
  );
}

export function ArticlePage({ article }: { article: Article }) {
  const related = newestFirst.filter((other) => other.slug !== article.slug).slice(0, 2);
  return (
    <main id="main">
      <article className="article">
        <header className="container article-head">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span>{article.category}</span>
          </nav>
          <h1>{article.title}</h1>
          <p className="article-lede">{article.description}</p>
          <p className="article-byline">
            By the Aestrox team · Published{" "}
            <time dateTime={article.published}>{formatDate(article.published)}</time> ·{" "}
            {readingMinutes(article)} min read
          </p>
        </header>
        <div className="container article-figure">
          <ShotStage name={article.image} />
        </div>
        <div className="container article-body">
          <Markdown text={article.body} variant="article" />
        </div>
        {article.faqs.length ? (
          <section className="container article-faq" aria-labelledby="article-faq-title">
            <h2 id="article-faq-title">Questions owners ask</h2>
            <div className="faq-list">
              {article.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}
        <aside className="container article-product" aria-label="Aestrox POS">
          <div>
            <h2>Run your restaurant on Aestrox POS</h2>
            <p>
              Billing, GST receipts, KOT, tables and daily reports on the web and Android. Free for{" "}
              {site.trialDays} days.
            </p>
          </div>
          <div className="article-product-actions">
            <Link className="button button-primary" to="/products/pos/pricing">
              See plans and pricing
            </Link>
            <Link className="button button-quiet" to="/products/pos">
              Explore Aestrox POS
            </Link>
          </div>
        </aside>
        {related.length ? (
          <section className="section blog-related" aria-labelledby="related-title">
            <div className="container">
              <h2 id="related-title">Keep reading</h2>
              <div className="blog-grid">
                {related.map((other) => (
                  <ArticleCard key={other.slug} article={other} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>
      <BottomCTA />
    </main>
  );
}

/** JSON-LD for an article: the post, its breadcrumb and its questions. */
export function articleStructuredData(article: Article) {
  const url = pageUrl(`/blog/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        datePublished: article.published,
        dateModified: article.updated,
        inLanguage: "en-IN",
        mainEntityOfPage: url,
        image: `${site.origin}/product/${article.image}.webp`,
        articleSection: article.category,
        author: { "@type": "Organization", name: "Aestrox", url: site.origin },
        publisher: { "@id": `${site.origin}/#organization` },
        about: { "@id": `${site.origin}/products/pos/#software` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Aestrox", item: pageUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: pageUrl("/blog") },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

export const blogStructuredData = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${site.origin}/blog/#blog`,
  name: "Aestrox blog",
  url: pageUrl("/blog"),
  publisher: { "@id": `${site.origin}/#organization` },
  blogPost: newestFirst.map((article) => ({
    "@type": "BlogPosting",
    headline: article.title,
    url: pageUrl(`/blog/${article.slug}`),
    datePublished: article.published,
  })),
};
