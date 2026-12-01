# Aestrox visibility plan: search, AI answers and social

Date: 1 December 2026. Goal: people searching for a restaurant or café POS on
Google, Bing or an AI assistant (ChatGPT, Gemini, Perplexity, Claude, Copilot)
find Aestrox POS, including the Android app on Google Play.

An honest starting point: "best POS" and "best restaurant POS India" are
dominated by established brands and by listicles on review sites. A new product
rarely ranks for those phrases with its own homepage. It gets there in three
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

Results take months, not weeks, and no one can guarantee rankings.

## Done in the website (1 December 2026)

- **Canonical URLs fixed.** Every canonical, `og:url` and sitemap entry pointed at
  `/page`, which redirects to `/page/`. Google got two signals for each page. All
  now use the final `/page/` address, and the sitemap has `lastmod` dates.
- **robots.txt open to AI crawlers by name**: GPTBot, OAI-SearchBot,
  ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended,
  Applebot-Extended, Bingbot, CCBot, Meta, Amazon, DuckDuckGo and others. Only the
  chat API and the form template stay blocked.
- **`/llms.txt` added.** A plain summary of Aestrox POS (features, plans, key pages,
  the Play Store and web app links, contacts) for AI assistants. A test keeps its
  facts in line with `src/data/site.ts`.
- **Structured data.** The homepage now describes the Organization, WebSite,
  Aestrox POS as a `SoftwareApplication` (Web and Android, with the Google Play
  install link) and an `FAQPage`. The POS page carries the app and a breadcrumb.
  There are no invented prices or ratings.
- **`site.profileUrls`.** Add your Google Business Profile, Crunchbase, G2, YouTube
  and other official profile URLs here as they go live. They are published as
  `sameAs` links, which tie the profiles to one company.

Deploy these changes, then do the account steps below.

## Your account steps (one-off, about 2 hours in total)

1. **Google Search Console.** Verify `aestrox.com` (DNS record), submit
   `https://aestrox.com/sitemap.xml`, and use URL Inspection to request indexing
   for the homepage, `/products/pos/`, `/features/` and `/pricing/`.
2. **Bing Webmaster Tools.** This one matters for AI visibility, because ChatGPT
   search and Microsoft Copilot draw heavily on Bing's index. Import from Search
   Console, submit the sitemap and turn on IndexNow. I can add automatic IndexNow
   pings on deploy once you have the key.
3. **Google Business Profile.**
   - Use the primary category "Software company". Add "Point of sale equipment
     supplier" only if you sell hardware.
   - Set the website link to `https://aestrox.com/` and write a description that
     matches the site.
   - Add product photos, then post weekly (a feature, a customer, a tip).
   - Ask every trial customer for a Google review. Reviews are the biggest local
     ranking factor.
   - Send me the profile's share link for `profileUrls`.
4. **Google Play listing.** This is how the app gets found.
   - **Title** (30 characters max), for example "Aestrox POS: Restaurant Billing".
   - **Short description** (80 characters max). Use the words people search for:
     restaurant POS, billing, GST, KOT, café.
   - **Long description.** Put the main keywords in the first lines, then cover the
     features in plain sentences.
   - **Contact details.** Set the website to `https://aestrox.com/` and use
     `contact@aestrox.com`.
   - Use real screenshots with captions, and ask happy customers to rate the app.
     Ratings drive Play Store ranking.
   - The Play listing is already public and indexed by Google. Links from the
     website, `llms.txt` and the app's structured data now point engines and AI
     assistants at it.

## Content: the main lever (website)

Each page answers one search question directly in its first paragraph, then
goes deeper with real screenshots, a table and a short FAQ. Answer-first writing
is what Google's AI Overviews and LLMs quote. Only claim what the product does.

**Use-case landing pages** (build first):

- Restaurant POS / billing software (dine-in, tables, KOT, kitchen display)
- Café billing software
- Bakery and sweet shop billing software
- Quick-service and takeaway POS (token billing)
- GST billing software for restaurants (CGST/SGST receipts, GST rate per item)
- KOT software and kitchen display system
- Android POS app for restaurants (links to Play Store)

**Guides (blog)**, about two a month:

- How to choose a restaurant POS in India: a buyer's checklist
- GST on restaurant bills explained: rates, CGST/SGST, what the receipt must show
- What is a KOT and why kitchens use one
- 58 mm vs 80 mm thermal printers: which to buy for your counter
- How to set up billing for a new café in a day
- Cash, card and UPI at the counter: recording payments without errors
- Reading your daily sales: the five numbers an owner should check

**Comparison pages** (later, carefully):

- "Aestrox POS vs [competitor]" and "[competitor] alternatives" pages get strong
  traffic and are often quoted by AI assistants. Keep them factual and dated, and
  fair to the other product.

**Local pages.** Mangalore first, then cities where you have customers. Write one
only when you can show real local customers or support; thin city pages hurt.

The site has no blog section yet. The next build step is a `/blog` (or
`/guides`) section with prerendered article pages, Article schema, author and
date, and sitemap entries. The use-case landing pages can use the existing
page system.

## Backlinks and mentions (off-site)

Start with the software directories. Both Google and AI assistants use them
for "best POS" answers:

- India: SoftwareSuggest, Techjockey, Capterra India, GoodFirms
- Global: G2, Capterra, GetApp, SaaSworthy, AlternativeTo, Product Hunt
  (a launch day)
- Company profiles: Crunchbase, LinkedIn (complete), Wellfound

Local listings: Justdial, IndiaMART and Sulekha. Keep the name, phone and
address identical to your Google Business Profile.

Earned mentions:

- Pitch the founder story to Indian startup media (YourStory, Inc42 submissions)
  and to food-business publications and blogs.
- Partner with receipt-printer and hardware sellers who can list "works with
  Aestrox POS".
- Approach restaurant associations and local F&B communities.
- Guest-write a practical article (for example, the GST bill guide) for an F&B
  blog.
- Answer questions honestly, as the company, on Reddit (r/IndianRestaurants,
  r/smallbusiness, r/IndiaBusiness) and Quora. AI assistants quote these heavily.
  Never post fake reviews or sockpuppet answers.

Avoid buying links or link packages. They risk a Google penalty.

## AI assistants (GEO / AEO)

- Use one canonical description everywhere (site, Play, GBP, directories,
  LinkedIn): "Aestrox POS is restaurant and café POS billing software with GST
  receipts, KOT and a kitchen display, on the web and Android."
- Get mentioned on third-party pages (directories, articles, Reddit, YouTube).
  AI models trust what others say about you more than what you say.
- Keep `llms.txt`, the FAQ and structured data current whenever the product
  changes.
- Each month, ask ChatGPT, Gemini, Perplexity, Claude and Copilot the same ten
  questions and note whether Aestrox appears and what they say. For example:
  "best POS for a small café in India", "restaurant billing software with KOT",
  "Android POS app for restaurants".
- Wikidata/Wikipedia: wait until there is independent press coverage, or an
  entry is likely to be removed.

## Social: organic growth

The aim is reach from useful, real content, not follower count on its own.

- **Instagram Reels / YouTube Shorts**, 3 or 4 a week:
  - "Bill a table in 10 seconds" demos
  - Before/after of a busy counter
  - Kitchen display in action
  - Owner tips (GST, day-end, menu pricing)
  - Customer stories filmed at real outlets, with permission
- **YouTube long-form.** Setup and how-to videos (set up your menu, connect a
  Bluetooth printer). YouTube ranks in Google and is a top source for AI answers.
  Link every video to the site and the Play Store.
- **LinkedIn.** Founder posts about building Aestrox, customer wins and product
  updates. Personal profiles reach much further than the company page.
- **Collaborations.** Mangalore food bloggers and restaurant owners who use the
  product, tagged in posts.
- **Every bio and description** links to the site and the Play Store, with the same
  one-line description.
- **Turn each blog guide into a carousel and a Reel.** One article becomes a week
  of posts.

## Measuring progress

- Search Console and Bing: impressions and clicks for the target queries, and
  indexed pages.
- Play Console: store listing visitors and installs by search term.
- Google Business Profile: searches, calls and website clicks.
- The monthly AI-assistant check above.
- The site has no analytics. If you want visit and sign-up data, choose a
  privacy-friendly option (for example Netlify Analytics or Plausible). This is a
  decision for you: it needs a cookie notice review and a provider.

## Order of work

1. **This week**: deploy; set up Search Console and Bing; finish GBP; Play listing
   keywords; add profile links.
2. **Weeks 2–4**: directory listings; blog section; the first three landing pages
   (restaurant POS, café billing, GST billing).
3. **Months 2–3**: two guides a month; reviews from trial customers; YouTube
   setup videos; first press pitch.
4. **Every month**: AI-assistant check, Search Console review, update `llms.txt`
   and FAQs when the product changes.
