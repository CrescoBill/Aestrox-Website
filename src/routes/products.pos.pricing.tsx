import { createFileRoute } from "@tanstack/react-router";
import { PricingPage, pageHead } from "@/components/product-pages";
export const Route = createFileRoute("/products/pos/pricing")({
  head: () =>
    pageHead(
      "Aestrox POS pricing | Restaurant billing software from ₹499 a month",
      "Simple pricing for Aestrox POS. Lite from ₹499 a month, Standard from ₹999 a month, or save 33% with yearly billing. 14-day free trial.",
      "/products/pos/pricing",
    ),
  component: PricingPage,
});
