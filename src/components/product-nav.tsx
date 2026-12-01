import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/site";

/** The product's own pages (overview, features, pricing...), shown under the site header. */
export function ProductNav({ product }: { product: Product }) {
  return (
    <nav className="product-nav" aria-label={`${product.name} pages`}>
      <div className="container product-nav-inner">
        <Link to={product.href} className="product-nav-name">
          {product.name}
        </Link>
        <div className="product-nav-links">
          {product.pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              activeOptions={{ exact: true, includeHash: false }}
              activeProps={{ className: "is-active", "aria-current": "page" }}
            >
              {page.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
