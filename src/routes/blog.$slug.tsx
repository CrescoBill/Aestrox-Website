import { createFileRoute, notFound } from "@tanstack/react-router";
import { pageHead } from "@/components/product-pages";
import { ArticlePage, articleStructuredData } from "@/components/blog-pages";
import { articleBySlug } from "@/content/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = articleBySlug(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData: article }) =>
    article
      ? pageHead(article.title, article.description, `/blog/${article.slug}`, {
          ogType: "article",
          structuredData: articleStructuredData(article),
          meta: [
            { property: "article:published_time", content: article.published },
            { property: "article:modified_time", content: article.updated },
            { property: "article:section", content: article.category },
          ],
        })
      : {},
  component: function BlogArticle() {
    return <ArticlePage article={Route.useLoaderData()} />;
  },
});
