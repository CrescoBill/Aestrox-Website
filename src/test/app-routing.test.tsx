import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each([
    ["/products/pos", "/products/pos/"],
    ["/products/pos/features", "/products/pos/features"],
    ["/products/pos/pricing", "/products/pos/pricing"],
    ["/products/pos/hardware", "/products/pos/hardware"],
    ["/products/pos/integrations", "/products/pos/integrations"],
    ["/blog", "/blog/"],
    ["/blog/what-is-kot-kitchen-order-ticket", "/blog/$slug"],
  ])("matches the product and blog page %s", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });
  it.each(["/about", "/contact", "/privacy", "/terms", "/cookies", "/thanks", "/404"])(
    "matches the dedicated %s page",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    },
  );
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
