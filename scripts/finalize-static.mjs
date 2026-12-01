import { readFile, writeFile, access, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
const root = path.resolve("dist/client");
const origin = "https://aestrox.com";
await access(path.join(root, "index.html"));
await access(path.join(root, "llms.txt"));

// Every prerendered page is a folder with an index.html. Discover them instead
// of keeping a list, so new product pages and blog articles join the sitemap.
async function findPages(dir, route = "/") {
  const pages = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name === "index.html") pages.push(route);
    if (entry.isDirectory() && entry.name !== "assets" && !entry.name.startsWith("_")) {
      pages.push(...(await findPages(path.join(dir, entry.name), route + entry.name + "/")));
    }
  }
  return pages;
}
const fileFor = (route) => path.join(root, route.slice(1), "index.html");
const routes = (await findPages(root)).sort();

// Netlify serves each page at /path/ and redirects /path there. List a page only
// when it is indexable and its canonical link is its own final URL.
const buildDate = new Date().toISOString().slice(0, 10);
const entries = [];
for (const route of routes) {
  if (route === "/404/") continue;
  const html = await readFile(fileFor(route), "utf8");
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) continue;
  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1];
  if (canonical !== origin + route) continue;
  const modified = html.match(/property="article:modified_time" content="([^"]+)"/i)?.[1];
  entries.push({ route, lastmod: modified ?? buildDate });
}
for (const required of ["/", "/products/pos/", "/products/pos/pricing/", "/blog/"]) {
  if (!entries.some((entry) => entry.route === required)) {
    throw new Error(`The sitemap is missing ${required}; check its canonical link.`);
  }
}
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  entries
    .map(
      (entry) =>
        `  <url><loc>${origin}${entry.route}</loc><lastmod>${entry.lastmod}</lastmod></url>`,
    )
    .join("\n") +
  "\n</urlset>\n";
await writeFile(path.join(root, "sitemap.xml"), sitemap);
// Search engines and AI assistants are all welcome. The named agents share the
// default rules; naming them documents the intent. Only the chat API and the
// form blueprint stay out.
const crawlers = [
  "*",
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "YandexBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "Twitterbot",
  "facebookexternalhit",
  "LinkedInBot",
];
await writeFile(
  path.join(root, "robots.txt"),
  crawlers.map((agent) => "User-agent: " + agent).join("\n") +
    "\nAllow: /\nDisallow: /api/\nDisallow: /__forms.html\n\nSitemap: https://aestrox.com/sitemap.xml\n",
);
// Hash the actual prerendered hydration scripts. Do not require unsafe-inline
// script execution just to serve a static React site. The common hash set also
// covers client-side navigation between routes.
const scriptHashes = new Set();
for (const route of routes) {
  const file = fileFor(route);
  const originalHtml = await readFile(file, "utf8");
  // HTML parsers turn literal NUL characters into replacement characters.
  // Escape serialized route IDs before hashing so hydration receives the same
  // values as the server, and hash the line endings the browser actually sees.
  const html = originalHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (script) =>
    script.replace(/\u0000/g, "\\u0000").replace(/\r\n?/g, "\n"),
  );
  if (html !== originalHtml) await writeFile(file, html);
  for (const match of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (match[1])
      scriptHashes.add("'sha256-" + createHash("sha256").update(match[1]).digest("base64") + "'");
  }
}
// A static host may serve this at ANY unknown URL. The /404 route's serialized
// React state cannot hydrate a different pathname. Keep the fallback a complete
// static page with real navigation links, not a mismatched app bootstrap.
const notFound = await readFile(path.join(root, "404/index.html"), "utf8");
const head = notFound
  .match(/<head>([\s\S]*?)<\/head>/)?.[1]
  ?.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, "");
const main = notFound.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
if (!head || !main) throw new Error("The static 404 template is incomplete.");
await writeFile(
  path.join(root, "404.html"),
  `<!doctype html><html lang="en"><head>${head}</head><body>${main}</body></html>`,
);
const csp =
  "default-src 'self'; base-uri 'self'; connect-src 'self'; font-src 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; object-src 'none'; script-src 'self' " +
  [...scriptHashes].join(" ") +
  "; style-src 'self' 'unsafe-inline'; upgrade-insecure-requests";
await writeFile(path.join(root, "_headers"), "/*\n  Content-Security-Policy: " + csp + "\n");
console.log(
  `Static routes (${routes.length}), 404, sitemap (${entries.length} URLs) and hash-based CSP prepared.`,
);
