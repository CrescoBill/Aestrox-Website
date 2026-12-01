# Aestrox visibility plan: search, AI answers and social

Updated 1 December 2026. Goal: people searching for a restaurant or café POS on
Google, Bing or an AI assistant (ChatGPT, Gemini, Perplexity, Claude, Copilot)
find Aestrox POS, including the Android app on Google Play. The same system
carries every future Aestrox product (Retail POS, CRM, marketing tools).

"Best POS" and "best restaurant POS India" are dominated by established brands
and by listicles on review sites. A new product gets into those answers in three
ways, and this plan works on all three:

1. **Be listed where the answers come from.** Review directories, comparison
   articles, Reddit/Quora threads and YouTube are what Google's top results and AI
   assistants quote for "best X" questions.
2. **Own the specific questions.** "Billing software for a bakery", "KOT
   software", "GST billing for restaurants", "POS that prints to a Bluetooth
   printer" have less competition and more buying intent.
3. **Be one consistent, verifiable entity.** The same name, description, links
   and facts everywhere, so search engines and AI models are confident Aestrox
   is a real company with a real product.

Rankings build over months.

## Done in the website

**Round 1 (deployed 1 December 2026)**

- Canonical URLs, `og:url` and the sitemap use the final `/page/` addresses.
- robots.txt welcomes search and AI crawlers by name (GPTBot, OAI-SearchBot,
  ClaudeBot, PerplexityBot, Google-Extended, Bingbot and others).
- `/llms.txt`: a plain summary of Aestrox POS for AI assistants.
- Structured data for the company, the website, the app (with the Google Play
  install link) and the FAQs.

**Round 2 (1 December 2026)**

- **Product-first structure.** Every product page lives under its product:
  `/products/pos/`, `/products/pos/features/`, `/products/pos/pricing/`,
  `/products/pos/hardware/`, `/products/pos/integrations/`, with a product
  sub-navigation.
  - The old `/features`, `/pricing`, `/hardware`, `/integrations` and `/billing`
    addresses redirect permanently (301), so existing links and search results
    keep working.
  - The header's Pricing link goes to the product's pricing. When a second
    product is added to `products` in `src/data/site.ts`, it becomes a menu of
    each product's pricing, and the footer gets a column for that product.
- **Regional prices.** Visitors in India see INR; everyone else sees USD, set
  for the international market rather than converted (about ₹92 to the dollar on
  1 December 2026): Lite $19 a month or $149 a year (was $229), Standard $39 a
  month or $299 a year (was $469). Country tiers can be added later in
  `src/data/site.ts`. Titles and meta descriptions keep INR for Indian search.
- **Published prices.**
  - Lite: ₹499 a month, or ₹3,999 a year (was ₹5,999).
  - Standard: ₹999 a month, or ₹7,999 a year (was ₹11,999).
  - Yearly billing is the default view, showing the struck-through price, the
    amount saved and the monthly equivalent.
  - The prices are also in the structured data as offers, so Google and AI
    assistants can quote them.
- **Blog at `/blog/`** with three answer-first guides. Each has real product
  captures, FAQs, BlogPosting, breadcrumb and FAQ structured data, links to the
  product pages, and its own `lastmod` in the sitemap.
  - How to choose a POS for your restaurant or café (targets "best restaurant
    POS", "how to choose POS")
  - What is a KOT? (targets "KOT full form", "kitchen order ticket")
  - 58 mm vs 80 mm receipt printers (targets "thermal printer for restaurant")
- **Positive product copy.** Payment, printer, integrations and FAQ wording now
  says what Aestrox does. The chat assistant follows the same rule, knows the
  prices, and its replies show links, bold text and lists.
- **Self-maintaining sitemap.** It discovers every prerendered page, so new
  product pages and articles are listed automatically.

## Your account steps

1. **Google Search Console.**
   - Submit `https://aestrox.com/sitemap.xml` again after this deploy.
   - Inspect `/products/pos/pricing/` and `/blog/` and request indexing.
   - Watch the "Page indexing" report for the old addresses moving to the new ones.
2. **Bing Webmaster Tools** (already set up).
   - Resubmit the sitemap.
   - Use URL Submission for the new pricing page and the three articles.
   - Turn on IndexNow if Bing offers it for your site. Bing feeds ChatGPT search
     and Copilot.
3. **Google Business Profile.**
   - Category "Software company", website `https://aestrox.com/`.
   - Weekly posts (a feature, a guide, a customer).
   - Ask every trial customer for a review.
4. **Google Play listing.**
   - Title, for example "Aestrox POS: Restaurant Billing".
   - Short description with restaurant POS, billing, GST, KOT and café.
   - Website `https://aestrox.com/` and real screenshots with captions.
   - Ask happy customers to rate the app.

## Next SEO work on the website (I can build these)

1. **Use-case landing pages** under the product, each answer-first with FAQs.
   These are the pages that rank for high-intent searches:
   - `/products/pos/restaurants/`: restaurant POS with tables, KOT and kitchen
     display
   - `/products/pos/cafes/`: café billing software
   - `/products/pos/bakeries/`: bakery and sweet shop billing
   - `/products/pos/quick-service/`: takeaway and token billing
   - `/products/pos/gst-billing/`: GST billing software for restaurants
   - `/products/pos/kitchen-display/`: KOT software and kitchen display system
   - `/products/pos/android/`: Android POS app (links to Google Play)
2. **Two guides a month.** Next topics:
   - How to set up billing for a new café in a day
   - Cash, card and UPI at the counter: closing the day without mismatches
   - Reading your daily sales: the five numbers an owner should check
   - Half and full portions, add-ons and combos: pricing your menu in a POS
   - Restaurant table management: turning tables faster
   - Kitchen display vs printed KOT: which suits your kitchen
3. **Related guides on product pages.** Link features, hardware and pricing to
   the matching articles. Internal links help both readers and rankings.
4. **IndexNow on every deploy.** A small key file plus a ping after each
   production deploy, so Bing (and through it ChatGPT and Copilot) sees changes
   within hours.
5. **Per-page social images.** A generated preview image per product page and
   article for better click-through when shared on WhatsApp, LinkedIn and X.
6. **Comparison pages.** "Aestrox POS vs [competitor]" and "[competitor]
   alternatives", factual and dated. AI assistants quote these heavily.
7. **Video.** Embed short demo videos on product pages with VideoObject data
   once the YouTube channel has them.
8. **Customer stories.** Real outlets, with permission: a quote, a photo and the
   numbers that changed. Add review data only for genuine reviews.
9. **Retail POS launch.** Add it to `products` with its own pages, pricing,
   `llms.txt` section and launch guide. Navigation, footer and Pricing pick it up
   automatically.

## Backlinks and mentions (off-site)

**Software directories.** Both Google and AI assistants use them for "best POS"
answers.

- India: SoftwareSuggest, Techjockey, Capterra India, GoodFirms
- Global: G2, Capterra, GetApp, SaaSworthy, AlternativeTo, Product Hunt
  (a launch day)
- Company profiles: Crunchbase, LinkedIn (complete), Wellfound

**Local listings.** Justdial, IndiaMART and Sulekha, with the same name, phone
and address as your Google Business Profile.

**Earned mentions.**

- Startup media (YourStory and Inc42 submissions) and food-business blogs.
- Printer and hardware sellers listing "works with Aestrox POS".
- Restaurant associations and local F&B communities.
- Guest articles based on the guides.
- Honest company answers on Reddit (r/IndianRestaurants, r/smallbusiness,
  r/IndiaBusiness) and Quora. AI assistants quote these heavily.

Do not post fake reviews or buy links. Both risk penalties.

## AI assistants (GEO / AEO)

- One description everywhere (site, Play, GBP, directories, LinkedIn):
  "Aestrox POS is restaurant and café POS billing software with GST receipts, KOT
  and a kitchen display, on the web and Android, from ₹499 a month."
- Third-party mentions matter more than your own pages.
- Keep `public/llms.txt`, the FAQs and prices current. Tests fail the build if
  `llms.txt` drifts from the prices, contacts or articles.
- Each month, ask ChatGPT, Gemini, Perplexity, Claude and Copilot the same ten
  questions and note whether Aestrox appears and what they say. For example:
  - "best POS for a small café in India"
  - "restaurant billing software with KOT"
  - "Android POS app for restaurants"

## Social: organic growth

- **Instagram Reels / YouTube Shorts**, 3 or 4 a week:
  - "Bill a table in 10 seconds"
  - Kitchen display in action
  - Yearly plan price reveals
  - Owner tips
  - Customer stories filmed with permission
- **YouTube long-form.** Setup videos (load your menu, connect a Bluetooth
  printer). Link the site and the Play Store in every description.
- **LinkedIn.** Founder posts about building Aestrox and customer wins. Personal
  profiles reach further than the company page.
- **Blog to social.** Turn each guide into a carousel and a Reel, and link back to
  the article.
- **Local collaborations.** Mangalore food creators and customer restaurants.

## Measuring progress

- Search Console and Bing: impressions and clicks for target queries, indexed
  pages.
- Play Console: listing visitors and installs by search term.
- Google Business Profile: searches, calls and website clicks.
- The monthly AI-assistant check.
- Site analytics: the site has none today. Choosing a privacy-friendly provider
  (Netlify Analytics or Plausible) is your decision.
