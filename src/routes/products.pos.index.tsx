import { createFileRoute } from "@tanstack/react-router";
import { BillingPage, pageHead } from "@/components/product-pages";
export const Route = createFileRoute("/products/pos/")({
  head: () =>
    pageHead(
      "Aestrox POS | Restaurant & Café POS Billing Software",
      "Restaurant and café POS billing software with GST receipts, KOT, kitchen display and tables. Web and Android, from ₹499 a month with a 14-day free trial.",
      "/products/pos",
    ),
  component: BillingPage,
});
