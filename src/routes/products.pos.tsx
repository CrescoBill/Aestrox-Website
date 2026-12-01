import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ProductNav } from "@/components/product-nav";
import { products } from "@/data/site";

const pos = products.find((product) => product.id === "pos")!;

/** Every Aestrox POS page shares the product's own sub-navigation. */
export const Route = createFileRoute("/products/pos")({
  component: () => (
    <>
      <ProductNav product={pos} />
      <Outlet />
    </>
  ),
});
