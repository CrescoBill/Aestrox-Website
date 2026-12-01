import { createFileRoute } from "@tanstack/react-router";
import { FeaturesPage, pageHead } from "@/components/product-pages";
export const Route = createFileRoute("/products/pos/features")({
  head: () =>
    pageHead(
      "Restaurant POS features: KOT, tables, GST billing and reports",
      "Every Aestrox POS feature: fast ordering, sizes and add-ons, KOT and kitchen display, tables, GST receipts, reports, menu and team roles.",
      "/products/pos/features",
    ),
  component: FeaturesPage,
});
