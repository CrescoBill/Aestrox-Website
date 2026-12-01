import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/components/product-pages";
import { BlogIndexPage, blogStructuredData } from "@/components/blog-pages";
export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead(
      "Restaurant and café guides: billing, KOT, GST and printers",
      "Practical guides for restaurant and café owners in India: choosing a POS, KOT and kitchen displays, GST receipts, receipt printers and daily sales.",
      "/blog",
      { structuredData: blogStructuredData },
    ),
  component: BlogIndexPage,
});
