import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { articles } from "./src/content/blog";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tanstackStart({
      server: { entry: "server" },
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: true,
        crawlLinks: false,
        failOnError: true,
      },
      // Dynamic routes are not discovered automatically: list every article.
      pages: articles.map((article) => ({ path: `/blog/${article.slug}` })),
      sitemap: { host: "https://aestrox.com" },
    }),
    tailwindcss(),
    react(),
  ],
  optimizeDeps: {
    // Discover the homepage dependencies together with React, before the first
    // render. Late optimization can mix old/new React chunks in an open tab.
    include: [
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-slot",
      "class-variance-authority",
      "clsx",
      "lucide-react",
      "tailwind-merge",
    ],
  },
});
