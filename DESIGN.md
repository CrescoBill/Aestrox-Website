---
version: alpha
name: Aestrox
description: A product-led company website, grounded in the everyday rhythm of hospitality.
colors:
  primary: "#0F766E"
  ink: "#143C38"
  paper: "#FFFFFF"
  canvas: "#F5F8F7"
  mint: "#E3EEEA"
  muted: "#526660"
typography:
  display:
    fontFamily: "Manrope, Arial, sans-serif"
  sans:
    fontFamily: "DM Sans, Arial, sans-serif"
rounded:
  DEFAULT: "0.75rem"
  panel: "1.5rem"
spacing:
  page-max: "80rem"
  section-gap: "7rem"
components:
  button:
    backgroundColor: "#0F766E"
    textColor: "#FFFFFF"
---

# Aestrox website design

## Overview

An established-feeling software company, not an MVP pitch. Aestrox is the parent
brand; Aestrox POS is the first product. The audience is independent hospitality
businesses, initially in India, with team locations in Mangalore, Dubai and Dublin.
English marketing register. No invented adoption statistics, testimonials,
payment integrations or claims of universal printer support. Plan prices are
published (1 December 2026) from `plans` in `src/data/site.ts`: INR for visitors
in India, USD elsewhere, chosen in the browser (see `src/lib/region.tsx`).
Copy states what the product does; it never lists what it lacks or "coming soon".

The signature is the real product: slices of the actual Aestrox POS interface (menu,
order, customiser, kitchen tickets, tables, dashboard, receipt, phone) captured from
the live app with the fictional Demo Bistro and fixed in place on quiet mint stages,
next to confident, generously spaced typography. Product imagery is never redrawn by
hand and never shown full screen; each image is a crisp 1x/2x WebP with reserved size
and descriptive alt text. The rest of the page stays restrained. No floating gradients,
repeated feature-card walls, artificial splash delay or decorative animations.
Product content is a registry, not hardcoded into the brand.

## Redesign, 22 October 2026

Real product photography replaced the hand-built sample POS, receipt, report and phone.
Headings use Manrope 600 with tight tracking; labels above headings are short, sentence
case and used sparingly (no uppercase label on every section). Buttons and navigation use
14.5 to 15px text. Product pages alternate copy with a single stage; the homepage adds one
three-card grid for tables, receipts and team. The Android section is the one dark product
section and shows two real phone captures in plain handsets. The Dubai number lives in
`site.dubaiPhone` and appears once set. The Play Store URL lives in
`site.androidStoreUrl`; Get the app works before and after it is set.

## Approved refinements, 22 October 2026

Use straightforward business language, not poetic slogans. No em dashes,
decorative eyebrow strokes or arrows appended to marketing CTAs. Functional
icons such as disclosure chevrons, close controls and chat send remain.
The main CTA is “Start your free trial” for the confirmed 14-day offer. Its
form requests team-assisted setup; never pretend an account is created by it.
Keep login in navigation; do not repeat web/Android availability badges or
browser-login instructions in the page. Android retains “Get the app.”
Chat has an icon-only launcher and the approved logo in its heading, with
“AI assistant · Product & sales questions” beneath it. Socials use labelled
vector icons. City-level locations stay compact in the footer, with India as
the primary sales contact and Ireland's number beside Dublin. Do not invent
a Dubai number. Use hello@aestrox.com for enquiries and contact@aestrox.com
for product help. Avoid large address sections.

## Colors

Runtime authority is `src/styles.css :root`. This document mirrors accepted
values (ownership model B). `primary` maps to `--primary`, `ink` to `--ink`,
`paper` to `--paper`, `canvas` to `--canvas`, `mint` to `--mint`, `muted` to
`--muted-ink`. White is the main surface; pale mint stages the product. Dark teal
is reserved for a single product section and the footer. Error red is semantic.

## Typography

Self-hosted Manrope for headings, DM Sans for text and controls. Display type is
large but not all-caps; tight headline tracking, 1.08 line height. Body copy is
16–18px with a 1.65 line height and sensible line length. Currency uses tabular
numerals. No external font requests.

## Layout

80rem maximum container, 32px desktop / 20px mobile gutters. Asymmetric hero,
quiet editorial sections, full-width product stage. Navigation collapses at
1000px. Two-column layouts stack below 760px. Product preview adapts to phone
width; it is never a min-width desktop screenshot. Reserve all image geometry.

## Elevation & Depth

Only interactive product frames, navigation menus and dialogs use shadows.
Content sections use space and tonal contrast instead of nested boxes.

## Shapes

12px controls and 24px major panels. The real receipt capture uses a serrated paper edge as a specific
product reference. Avoid pills except selected tabs and compact status labels.

## Components

`SiteShell` owns navigation, footer, enquiry dialog and lazy-loaded chat.
`ContactForm` owns accessible validation, duplicate prevention and honest
submission status. `Shot` and `PhoneShot` render real captures; `showcase.tsx` owns the stage
compositions and feature rows. Public billing
period toggle uses buttons with `aria-pressed`; it is not a checkout.

Logo and product image renderers suppress the image context menu and native
dragging. Image styles also suppress touch callouts where supported. Keep this
limited to images so text selection, other context menus and logo navigation
continue to work. This is a presentation preference, not protection against
downloading public assets.

Radix Dialog handles modal focus, Escape and restoration.
Chat is a labelled modal with an accessible close button, bounded request,
cancel/retry and memory-only history. No token-by-token screen-reader chatter.

All actions have hover/focus/pressed states. Busy controls reserve their size.
Global visible scrollbars inherit token colours, with forced-colour fallback.
Reduced motion disables entrance and scrolling animation. No content is hidden
waiting for a scroll observer. Brand loading indicator appears only during real
route loading; no artificial wait. Lucide is the single UI icon family.

## Do's and Don'ts

- Do describe the business context without pretending ordinary POS features are breakthroughs.
- Do present Android as a product; without a configured store URL its action requests access.
- Do keep product facts and sales-assistant grounding in shared content.
- Don't claim automatic UPI verification, certified hardware or inventory that is not shipped.
- Don't embed third-party social feeds, tracking or remote fonts by default.
- Don't replace original approved Aestrox artwork with a new approximation.

## Products, pricing and blog, 1 December 2026

Aestrox is the parent of several products. Each product owns its pages under
`/products/<id>/` (overview, features, pricing, devices, integrations) with a
product sub-navigation; pricing always belongs to a product. The header Pricing
link goes straight to the only product's pricing and becomes a menu once a second
product joins `products`. Old top-level product URLs redirect in `netlify.toml`.

Pricing cards default to yearly billing: struck-through full price, the yearly
price, a "Save" pill and the monthly equivalent. Both currencies are prerendered
and CSS shows the visitor's one, so there is no flash and no hydration mismatch.

The blog at `/blog/` uses the shared Markdown renderer (`src/lib/markdown.tsx`),
which also formats assistant replies. Articles live in `src/content/blog.ts`,
answer the question in the first paragraph, use a real product capture, end with
FAQs and link to product pages. Keep fixed prices out of articles; link to
pricing instead.
