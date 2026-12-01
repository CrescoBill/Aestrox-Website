/**
 * Blog articles. Bodies are Markdown rendered by src/lib/markdown.tsx (##/###
 * headings, lists, tables, **bold**, [links](/path/)). This module imports
 * nothing so vite.config.ts can read the slugs to prerender every article.
 *
 * Writing rules: answer the reader's question in the first paragraph, use plain
 * language, no em dashes, link to the relevant product pages, and only state
 * what Aestrox POS actually does.
 */
export type Article = {
  slug: string;
  title: string;
  /** Meta description and the lede under the title (about 150 characters). */
  description: string;
  category: "Buying guide" | "Kitchen" | "Hardware" | "Billing";
  /** ISO dates. Update `updated` whenever the article changes. */
  published: string;
  updated: string;
  /** A real product capture from public/product shown under the title. */
  image: "kitchen" | "menu" | "receipt" | "dashboard" | "tables" | "cart" | "ticket-1";
  body: string;
  faqs: readonly { question: string; answer: string }[];
};

export const articles: readonly Article[] = [
  {
    slug: "how-to-choose-a-restaurant-pos",
    title: "How to choose a POS for your restaurant or café: a 12-point checklist",
    description:
      "What to look for in restaurant POS software in India: billing speed, GST receipts, KOT, tables, reports, printers, team roles, pricing and support.",
    category: "Buying guide",
    published: "2026-12-01",
    updated: "2026-12-01",
    image: "menu",
    body: `The best POS for your restaurant is the one your team can bill on fastest during a rush, that prints correct GST receipts, sends orders to the kitchen without mistakes, and shows you clear numbers at the end of the day. Use the twelve checks below to compare any restaurant or café POS before you commit.

## 1. Billing speed at the counter

Count the taps. A good POS lets a cashier add an item, change the size, add extras and settle the bill in a few seconds. Look for search by name or initials, keyboard shortcuts on a computer, and the option to save a bill and finish it later when a guest is still ordering.

## 2. Sizes, add-ons and notes

Most menus have half and full portions, spice levels, extra cheese or a "no onion" request. The POS should handle all of these on one screen, price them correctly and pass them to the kitchen exactly as the guest asked.

## 3. GST receipts that are right every time

In India, every receipt should show the tax clearly. Check that the POS lets you set a GST rate per item, splits tax into CGST and SGST on the receipt, numbers receipts in sequence, and lets you reprint or reverse a sale without editing the original record.

## 4. Kitchen order tickets (KOT) and a kitchen display

If you have a kitchen, orders must reach it instantly and clearly. Look for [kitchen order tickets](/blog/what-is-kot-kitchen-order-ticket/) that carry table or token numbers, sizes, add-ons and notes, plus a kitchen screen where cooks can move each ticket from new to preparing to ready.

## 5. Tables and floor areas

Dine-in restaurants need a live table map: which tables are free, how long guests have been seated and the bill so far. Group tables by area, such as indoor, outdoor or rooftop, so staff find them quickly.

## 6. Payments your guests actually use

Cash, card and UPI cover almost every bill in India. The POS should record the method at checkout so your day-end totals match the cash drawer, the card machine and your UPI app.

## 7. Reports you will read every day

You want five numbers without digging: net sales, number of orders, average bill, busiest hour and payment mix. A dashboard that compares today with yesterday makes problems obvious early. An Excel export saves your accountant hours.

## 8. Menu management without a technician

Prices change, items run out and new dishes arrive. You should be able to edit prices, switch an item off when it is sold out, reorder categories and add photos yourself. Importing an existing menu from Excel, a PDF or a photo saves a day of typing at setup.

## 9. Team roles and multiple locations

Give each person their own sign-in with the right access: owners see everything, cashiers bill, waiters take table orders and the kitchen sees tickets. If you run more than one outlet, check that staff can be linked to specific locations.

## 10. Devices and printers you already own

A browser-based POS runs on the computer or tablet you have today, and an Android app turns phones into order-taking devices at the table. For printing, read our guide to [58 mm and 80 mm receipt printers](/blog/58mm-vs-80mm-thermal-receipt-printer/) and check that the POS supports USB, Bluetooth and network printers.

## 11. Clear, published pricing

Avoid surprises. Look for a published monthly price, a real discount for paying yearly, and a free trial long enough to run a full week of service. Ask what is included in each plan, so you only pay for tables and kitchen features if you use them.

## 12. Setup help and support

The first week decides whether your team adopts a new POS. Choose a provider that helps you load your menu, set up your printers and train staff, and that answers quickly by phone or email once you are live.

## A quick comparison table

| What to check | Why it matters |
| --- | --- |
| Billing speed | Shorter queues and fewer mistakes at peak hours |
| GST receipts | Correct CGST and SGST on every bill |
| KOT and kitchen display | Orders reach the kitchen exactly as taken |
| Table map | Faster service and fewer forgotten tables |
| Reports and export | Daily decisions and easy accounting |
| Pricing and trial | Know the cost before you commit |

## How Aestrox POS fits this checklist

[Aestrox POS](/products/pos/) was built around this list for cafés and restaurants. It covers fast billing with sizes and add-ons, GST receipts with CGST and SGST, KOT and a live kitchen display, tables, a daily sales dashboard, menu import, and owner, cashier, waiter and kitchen roles, in the browser and on Android. [See plans and pricing](/products/pos/pricing/): every plan starts with a 14-day free trial and setup help from our team.`,
    faqs: [
      {
        question: "What is the best POS for a small café?",
        answer:
          "A small café needs fast counter billing, sizes and add-ons, GST receipts, UPI and card recorded at checkout, and a simple daily sales report. Kitchen and table features matter less. A counter plan such as Aestrox POS Lite covers all of these.",
      },
      {
        question: "Do I need a separate KOT printer?",
        answer:
          "Not always. Many kitchens now use a kitchen display screen instead of paper. If your kitchen prefers paper, a second thermal printer near the kitchen can print each ticket.",
      },
      {
        question: "Can a restaurant POS run on Android?",
        answer:
          "Yes. Aestrox POS has an Android app for phones and tablets, so waiters can take orders at the table and the counter can print receipts to a Bluetooth, USB or network printer.",
      },
    ],
  },
  {
    slug: "what-is-kot-kitchen-order-ticket",
    title: "What is a KOT? Kitchen order tickets explained",
    description:
      "A KOT (kitchen order ticket) tells the kitchen exactly what to cook. Learn what a KOT shows, how it differs from a bill, and paper KOT vs a kitchen display.",
    category: "Kitchen",
    published: "2026-12-01",
    updated: "2026-12-01",
    image: "kitchen",
    body: `A KOT, or kitchen order ticket, is the instruction a restaurant sends to its kitchen for each order. It lists what to cook, for which table or token, with every size, add-on and note the guest asked for. The bill goes to the guest; the KOT goes to the kitchen.

## What a KOT shows

A clear kitchen order ticket usually includes:

- The table number, token number or guest name
- The order type: dine-in, takeaway or delivery
- Each item and its quantity
- Sizes and options, such as half plate or extra spicy
- Kitchen notes, such as "no onion" or "less oil"
- The time the order was sent, so the kitchen can work in order

Prices are usually left off. The kitchen needs to know what to cook, not what it costs.

## KOT vs bill

| | KOT | Bill (receipt) |
| --- | --- | --- |
| Who reads it | The kitchen | The guest |
| Shows prices | Usually not | Yes, with GST |
| When it is created | When the order is sent | When the guest pays |
| How many per order | One or more, as guests add items | One per sale |

A table that orders starters first and mains later gets two KOTs but one final bill.

## Why restaurants use KOTs

Without a KOT, orders travel by memory or handwritten notes, and that is where mistakes start. A KOT gives the kitchen one clear source of truth. It reduces wrong dishes, forgotten items and arguments at the pass, and it makes it easy to check later what was ordered and when.

## Paper KOT vs a kitchen display

There are two common ways to get a KOT to the kitchen.

**Printed KOT.** A thermal printer near the kitchen prints each ticket. It is familiar and works well in small kitchens. See our guide to [choosing a receipt printer](/blog/58mm-vs-80mm-thermal-receipt-printer/).

**Kitchen display (KDS).** A screen in the kitchen shows tickets as they arrive. Cooks move each ticket from new to preparing to ready, and front-of-house staff can see when food is ready to serve. There is no paper to lose, and changes appear instantly.

Many restaurants use both: the display as the main view, and a printed ticket when a station needs paper.

## Handling changes and cancellations

Guests change their minds. A good system never edits a ticket the kitchen has already seen. Instead, it sends a new ticket for added items and clearly marks cancelled items, so the kitchen knows exactly what changed.

## KOT in Aestrox POS

In [Aestrox POS](/products/pos/features/), a ticket is created when the cashier or waiter sends an order to the kitchen. It carries the table or token, sizes, add-ons and notes. The kitchen screen shows new, preparing and ready tickets, cancellations are marked in red, and any ticket can be printed when the kitchen needs paper. KOT and the kitchen display are part of the [Standard plan](/products/pos/pricing/).`,
    faqs: [
      {
        question: "What is the full form of KOT?",
        answer:
          "KOT stands for kitchen order ticket. It is the ticket a restaurant sends to its kitchen listing the items, quantities, options and notes for an order.",
      },
      {
        question: "Is a KOT the same as a bill?",
        answer:
          "No. A KOT tells the kitchen what to cook and usually has no prices. The bill, or receipt, is given to the guest and shows prices and GST.",
      },
      {
        question: "Do I need a printer for KOT?",
        answer:
          "No. A kitchen display screen can show every ticket instead of paper. You can still print a ticket whenever a station needs one.",
      },
    ],
  },
  {
    slug: "58mm-vs-80mm-thermal-receipt-printer",
    title: "58 mm vs 80 mm receipt printers: which one should your restaurant buy?",
    description:
      "Compare 58 mm and 80 mm thermal receipt printers for restaurants and cafés: paper width, characters per line, speed, connections and where each one fits.",
    category: "Hardware",
    published: "2026-12-01",
    updated: "2026-12-01",
    image: "receipt",
    body: `Choose an 80 mm printer for a busy restaurant counter or kitchen, where wider, faster receipts are easier to read. Choose a 58 mm printer for a small café, a kiosk or a portable Bluetooth setup, where space and cost matter more. Both are thermal printers: they print with heat on special paper, so there is no ink or ribbon to replace.

## The difference in one table

| | 58 mm | 80 mm |
| --- | --- | --- |
| Paper width | 58 mm (about 2.25 inches) | 80 mm (about 3.15 inches) |
| Printed width | About 48 mm | About 72 mm |
| Characters per line | Around 32 | Around 42 to 48 |
| Typical size | Compact, often portable | Larger desktop unit |
| Paper cutting | Often a tear bar | Usually an automatic cutter |
| Best for | Small counters, kiosks, mobile billing | Busy counters, kitchens, dine-in |

## Readability

A restaurant receipt carries a lot: your business name and GSTIN, items with sizes and add-ons, CGST and SGST, the total and the payment method. On 80 mm paper each line has room for the item name and its price, so long dish names wrap less. On 58 mm paper the same receipt is longer and narrower, which is fine for short orders.

## Speed and volume

Desktop 80 mm printers are generally built for heavy, continuous use and usually include an automatic cutter, which saves seconds on every bill during a rush. Compact 58 mm printers suit lower volumes.

## Connections: USB, Bluetooth or network

- **USB** is the simplest and most reliable choice for a fixed counter computer or Android tablet.
- **Bluetooth** pairs with phones and tablets, so it suits mobile billing and small counters.
- **Network (LAN or Wi-Fi)** lets several devices share one printer, which is ideal for a kitchen printer that receives tickets from every billing point.

## Paper tips

- Buy the paper width your printer takes, and check the roll diameter it fits.
- Keep paper away from heat and direct sunlight. Thermal paper darkens with heat and fades over time.
- Keep a few spare rolls at every printer. Running out mid-service is the most common printing problem.

## Which one should you buy?

- **Café or takeaway counter with moderate orders:** a 58 mm or 80 mm USB or Bluetooth printer both work. Pick 80 mm if you want an automatic cutter.
- **Busy restaurant counter:** an 80 mm printer with an automatic cutter.
- **Kitchen tickets:** an 80 mm network printer, or a kitchen display screen instead of paper.
- **Billing from a phone at the table:** a portable 58 mm Bluetooth printer.

## Printing with Aestrox POS

[Aestrox POS](/products/pos/hardware/) prints receipts in 58 mm, 80 mm and A4 layouts. The Android app prints directly to USB, Bluetooth and network thermal printers, and the browser prints through your computer's print dialog. Tell our team your printer model and we will help you set it up during your [14-day free trial](/products/pos/pricing/).`,
    faqs: [
      {
        question: "Is 58 mm or 80 mm better for a restaurant?",
        answer:
          "80 mm is better for most restaurants: receipts are wider and easier to read, and most 80 mm desktop printers have an automatic cutter. 58 mm suits small cafés, kiosks and portable Bluetooth billing.",
      },
      {
        question: "Do thermal printers need ink?",
        answer:
          "No. Thermal printers print with heat on heat-sensitive paper, so there is no ink, toner or ribbon to replace. You only buy paper rolls.",
      },
      {
        question: "Can I print receipts from an Android phone?",
        answer:
          "Yes. The Aestrox POS Android app prints directly to Bluetooth, USB and network thermal receipt printers.",
      },
    ],
  },
];

export const articleBySlug = (slug: string) => articles.find((article) => article.slug === slug);
