import { createFileRoute } from "@tanstack/react-router";
import { IntegrationsPage, pageHead } from "@/components/product-pages";
export const Route = createFileRoute("/products/pos/integrations")({
  head: () =>
    pageHead(
      "Aestrox POS integrations: printers, payments and exports",
      "Connect Aestrox POS to your receipt printers, take cash, card and UPI, import your menu and export sales to Excel for your accountant.",
      "/products/pos/integrations",
    ),
  component: IntegrationsPage,
});
