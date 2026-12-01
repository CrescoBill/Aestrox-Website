import { createFileRoute } from "@tanstack/react-router";
import { HardwarePage, pageHead } from "@/components/product-pages";
export const Route = createFileRoute("/products/pos/hardware")({
  head: () =>
    pageHead(
      "POS devices and receipt printers for restaurants",
      "Run Aestrox POS on computers, tablets and Android phones, and print 58 mm, 80 mm or A4 receipts on USB, Bluetooth and network printers.",
      "/products/pos/hardware",
    ),
  component: HardwarePage,
});
