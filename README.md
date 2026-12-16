# DH — Desire Harmony

A premium men's fashion e-commerce platform for **DH (Desire Harmony)** — quietly expressive menswear in natural fibres, designed and made in India.

> **Status:** foundation, design system, demo catalogue, product pages, cart and direct WhatsApp checkout are implemented. Customer order requests are not stored by the site; customers send the prefilled message and receive confirmation from the house. MongoDB and the admin dashboard remain available for catalog and existing order-management features, but are not required for WhatsApp checkout.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack, Cache Components) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 |
| UI primitives | shadcn/ui (Radix) |
| Motion | Motion for React (Framer Motion successor) |
| Icons | Lucide |
| Database | MongoDB Atlas + Mongoose (orders and products) |
| Auth | Env-based admin credentials + signed HTTP-only JWT cookie (`jose`) |
| Payments | Not integrated — order requests are confirmed manually by the house |
| Media | Unsplash placeholders for demo products; Cloudinary reserved for later |
| Email | Resend reserved for later |
| Hosting | Vercel |

---

## Quick start

**Requirements:** Node.js 22 LTS or newer, npm 10+.

```bash
npm install
cp .env.example .env.local     # PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
```

Direct WhatsApp ordering does not require MongoDB or admin credentials. The demo catalogue works without environment variables. Configure the following in `.env.local` only if you want database-backed catalog/admin features:

```bash
MONGODB_URI=mongodb+srv://...          # optional persistent products and admin order records
AUTH_SECRET=...                        # required for admin sessions
ADMIN_EMAIL=admin@example.com          # required for admin sign-in
ADMIN_PASSWORD=...                     # bcrypt hash or plain password for local setup
NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER=916235810907
```

If using MongoDB-backed products, seed the demo products (idempotent — safe to run repeatedly):

```bash
npm run seed
```

### Shopping + WhatsApp order workflow

1. Browse demo pieces on the homepage, `/men` categories, `/new-arrivals` and `/best-sellers`. All are clearly labelled **Demo sample product**.
2. Open a product, select size and colour, adjust quantity, then **Add to bag** or **Buy now**.
3. Review variants in `/bag`; quantities, removal and totals update live and persist in `localStorage`.
4. Complete `/checkout`. Required customer and delivery fields are validated in the browser.
5. **Order via WhatsApp** builds an encoded summary from every cart item and opens `https://wa.me/916235810907?text=...`. Mobile devices can hand off to WhatsApp; desktop opens WhatsApp Web. If a popup is blocked, a fallback link is shown. The cart remains available.
6. Review the prefilled message and press **SEND** in WhatsApp. The site does not store this order request or mark it confirmed; the house confirms it after receiving the message.
7. Admin at `/admin/login` → `/admin/orders` remains available for existing/database-managed orders. Admin operations are protected by a signed HTTP-only session cookie verified server-side.

The WhatsApp integration is intentionally click-to-chat only. No order API or database connection is used by customer checkout; no unofficial automation or private credentials are used.

### Demo products

`lib/catalog/demo-products.ts` contains 12 sample premium menswear products across T-shirts, shirts, jeans, trousers and jackets. Each has a unique SKU, description, INR price, multiple images, sizes S–XXL, colours, category, stock quantity, details, featured flags and `isDemo: true`. Replace this file with real catalogue data and run `npm run seed` to publish actual products. The seed upserts by SKU and does not duplicate products on repeat runs.

---

## What is implemented

### Foundation

- Next.js 16 App Router with TypeScript strict mode.
- Route group `app/(storefront)` so a protected `app/admin` area can be added without leaking storefront chrome.
- Tailwind CSS 4 design tokens, custom utilities and base styles.
- shadcn/ui primitives installed: button, input, label, textarea, sheet, dialog, dropdown menu, accordion, badge, separator, skeleton, sonner, select.
- Self-hosted Google fonts through `next/font` (Cormorant Garamond + Jost).
- Security headers, image remote patterns, and a documented environment template.
- SEO foundation: metadata templates, Open Graph/Twitter defaults, canonical URLs, Organization JSON-LD, `sitemap.xml`, `robots.txt`, branded favicon.
- Accessibility foundation: skip link, focus styles, keyboard-navigable menus/dialogs, reduced-motion handling, labelled controls.

### Design system

An original DH system — not a template:

- **Palette:** pure white `#FFFFFF`, light grey `#F5F5F5`, medium grey `#B8B8B8`, dark grey `#555555`, premium black `#171717`.
- **Type:** Cormorant Garamond for editorial display; Jost for UI and body. Uppercase 0.26em eyebrow labels, large light headlines, generous line height.
- **Form:** square edges (0 radius), hairline grey rules, generous negative space, fine grain texture, no drop shadows except a single soft elevation token.
- **Motif:** two overlapping circles — *desire and harmony held in balance* — used in the logo mark, art plates and chapter cards.
- **Motion:** restrained fade/translate reveals (0.9s, custom easing) that respect `prefers-reduced-motion`; a slow editorial marquee.
- **Art direction:** campaign plates are intentionally typographic/geometric placeholders until the brand supplies photography. They are not broken images. Flickr/Unsplash hotlinks are deliberately avoided.

### Storefront shell

- Dismissible announcement bar (localStorage, versioned key).
- Sticky header with scroll state, desktop nav, mobile sheet navigation, search dialog, account/wishlist/bag links.
- Functional search across the current site content (⌘K / Ctrl+K), including grouped results, empty state and keyboard dismissal.
- Full footer with shop/house/client-care links, contact email and social.
- Responsive layouts implemented for mobile, tablet and desktop breakpoints (manual visual QA is part of the Phase 1 checklist below).

### Pages and routes

| Route | State |
| --- | --- |
| `/` | Editorial homepage plus a featured demo product grid |
| `/men` | The men's chapter preview with silhouettes, palette and CTA |
| `/men/t-shirts`, `/men/shirts`, `/men/jeans`, `/men/trousers`, `/men/jackets` | Category pages with DB-backed demo product grids |
| `/product/[slug]` | Product detail: multiple images, name, price, description, size, colour, quantity, stock, Add to Bag, Buy Now and related products |
| `/best-sellers`, `/new-arrivals` | Demo product grids plus the existing editorial content |
| `/collections` | Index of the men's collections and categories |
| `/about` | Brand story, philosophy, materials & care, making |
| `/contact` | Working mailto enquiry routes for appointments, client care and press |
| `/bag` | Persistent, variant-aware cart with quantity/remove, totals and empty state |
| `/checkout` | Validated customer/address form and live INR summary |
| `/order-success/[orderId]` | Saved order summary with pending wording and manual WhatsApp handoff |
| `/admin/login`, `/admin/orders` | Server-guarded admin sign-in and order dashboard |
| `/wishlist`, `/account` | Polished pre-launch states, marked `noindex` |
| 404 / error / loading | Branded fallback, retry and skeleton states |

Also available: `POST /api/orders`, `GET /api/orders/[orderNumber]`, admin login/logout APIs, and admin order list/status APIs. All admin handlers verify the signed session cookie server-side.

**Still not built:** online payments, customer accounts, product/category admin CRUD, wishlist persistence, newsletter, and legal policy pages.

---

## Project structure

```text
app/
  (storefront)/          # public storefront + shared chrome
    page.tsx             # homepage + featured demo products
    men/                 # men's chapter + category pages
    product/[slug]/      # product detail
    bag/ checkout/       # cart and order request
    order-success/       # saved order + WhatsApp handoff
    best-sellers/ new-arrivals/ collections/ about/ contact/
    wishlist/ account/ loading.tsx
  admin/                 # protected login + order dashboard
  api/                   # orders and admin route handlers
  globals.css            # design tokens, base + utilities
  layout.tsx             # fonts, metadata, toaster
  icon.svg robots.ts sitemap.ts
  not-found.tsx error.tsx
components/
  brand/ layout/ motion/ shared/ shop/ ui/
  cart/                  # header cart icon with live count
  product/               # product card, grid, purchase panel
  checkout/              # (form lives with the checkout route)
config/                  # site metadata + navigation
features/
  cart/                  # persisted client cart provider
  collections/           # category data, cards, shared chapter page
lib/
  catalog/               # demo catalogue + DB-backed product queries
  db/                    # cached MongoDB connection
  models/                # Product and Order Mongoose schemas
  orders/                # order creation, status, formatting
  admin/ auth/           # admin session helpers and server guards
scripts/seed.ts          # idempotent demo product seed
public/                  # static assets
```

Reserved for later phases: `lib/payments/`, `lib/cloudinary/`, `lib/email/` and customer-account auth. Proxy (`proxy.ts`, formerly middleware) is not required because all authorization is enforced in Server Components and route handlers.

---

## Database architecture

Money is stored and recalculated in whole INR rupees by the order service. Browser-submitted prices and totals are never accepted.

| Model | Purpose | Key fields / indexes |
| --- | --- | --- |
| `Product` | Published catalogue | `slug` and `sku` unique; `price`, `compareAtPrice`; `images[]`; `sizes[]`, `colors[]`; `stock`; `isDemo`; `active`; featured/new/best-seller flags |
| `Order` | Immutable order request | `orderNumber` and `idempotencyKey` unique; customer/address snapshot; item snapshots (sku, name, image, variant, unit price); subtotal/shipping/total; `status` default `PENDING_CONFIRMATION`; `paymentStatus`; `statusHistory[]`; `whatsappNotified`; indexes on `createdAt`, `status`, `customerPhone` |

Design rules currently enforced:

- Catalogue reads fall back to local demo data when `MONGODB_URI` is absent, but order writes require MongoDB and return `503` without it.
- Order creation validates the customer, product IDs/slugs, sizes, colours and stock with Zod and live DB records.
- Prices, shipping and totals are recalculated server-side; a unique `idempotencyKey` prevents duplicate submissions, and a unique order number prevents collisions.
- Stock is reserved with conditional atomic updates (`stock: { $gte: quantity }`) before order creation; partial reservations are restored if inventory or order persistence fails.
- Order items are snapshots, so later catalogue edits cannot rewrite history. Status changes append to `statusHistory[]`.
- Admin writes call `requireAdminApi()` from a Server route and verify a signed HTTP-only JWT cookie.
- Customer WhatsApp Click-to-Chat is a prefilled `wa.me` link; the customer must press Send. `OrderNotificationProvider` is the server-side seam for a future official WhatsApp Business Cloud API adapter. No API credentials or automatic sending are configured, and link generation is never recorded as a sent notification.

Future phases may add `User`, `Category`, `Inventory`, `Cart`, `Wishlist`, `Address`, `Coupon`, `Review`, `NewsletterSubscriber` and `AuditLog` models.

---

## Roadmap

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Architecture, Next.js, TypeScript, Tailwind, design system, env template | ✅ Done |
| 2 | Homepage, storefront pages, product grids/detail, responsive QA | ✅ Done for the demo catalogue |
| 3 | MongoDB connection, Product/Order models, seed data | ✅ Done |
| 4 | Customer accounts and Auth.js | ⬜ Not started |
| 5 | Persistent client cart and local variant inventory | ✅ Done; server cart and wishlist not started |
| 6 | Checkout, server-side order creation, manual WhatsApp handoff | ✅ Done; Razorpay/webhooks not started |
| 7 | Admin order management with env-based signed session | ✅ Done for orders; product/customer admin not started |
| 8 | Cloudinary uploads, Resend transactional email, newsletter | ⬜ Not started |
| 9 | Lint, typecheck, production build QA | ✅ Done; browser/DB end-to-end QA still requires credentials |
| 10 | Vercel + MongoDB Atlas deployment | ⬜ Not started |

---

## Manual QA checklist

1. `npm run dev` — open the homepage at desktop, tablet and 390px mobile widths.
2. Resize slowly: nav collapses to the sheet menu below `lg`, hero stacks, category cards become single-column.
3. Open search (icon or ⌘K / Ctrl+K), search “shirts”, “materials”, “bag”; confirm results navigate and Esc closes. Search an unknown term to see the empty state.
4. Dismiss the announcement bar, reload, and confirm it stays dismissed. Clear `localStorage` to restore it.
5. Navigate every link in the header, footer and pages; confirm each route loads and 404s are branded.
6. Keyboard: Tab through header, use Enter on nav, verify visible focus rings and the skip link.
7. Enable “Reduce motion” in the OS; confirm reveals/marquee stop animating.
8. Run `npm run lint`, `npm run typecheck`, `npm run build` — all must pass.
9. With no `MONGODB_URI`, browse the homepage, `/men/t-shirts`, `/new-arrivals`, `/best-sellers` and a product page. Confirm demo labels, images, multiple product photos and related products render.
10. Select a size, change colour/quantity, use **Add to bag**, then **Buy now**. Confirm variant lines are separate in `/bag`, counts update in the header, and a reload preserves the cart.
11. Submit `/checkout` with invalid fields to confirm validation; then complete it with `MONGODB_URI` configured and confirm the success page says **Pending confirmation**.
12. Click the WhatsApp button and confirm it only opens a prefilled `wa.me` draft; the message must be sent manually in WhatsApp. The site must not claim automatic delivery or confirmation.
13. Sign in at `/admin/login`, search the order in `/admin/orders`, expand it, confirm/reject it, and check that the status history records each change. Sign out and confirm admin routes require sign-in again.
14. Run `npm run seed` twice and confirm the product count does not grow.

Steps 11–14 require MongoDB and admin environment variables. Without them, order placement correctly returns a `503` configuration error.

### Hydration warnings caused by browser extensions

If the dev overlay reports an attribute mismatch on the `<html>` element — for example attributes such as `crxlauncher` that do not exist in `app/layout.tsx` — a browser extension is mutating the document before React hydrates. Confirm in a clean browser profile or incognito window; the application does not set those attributes.

---

## Placeholders to replace before launch

Documented, non-secret placeholders live in `config/site.ts`:

- `url` — production domain (or set `NEXT_PUBLIC_SITE_URL`).
- `contactEmail` — a real, monitored inbox.
- `instagram` / `instagramHandle` — the brand’s real account.
- Campaign plates — replace with commissioned editorial photography in `/public` or Cloudinary in Phase 8.

No customer, payment, or credential data is hardcoded anywhere.

---

## Deployment notes (Phase 10)

1. Push to GitHub (never commit `.env.local`).
2. Create a MongoDB Atlas cluster; add a least-privilege user and restricted network access.
3. Import the repository into Vercel; set environment variables per environment (development/preview/production).
4. Set `AUTH_SECRET`, `ADMIN_EMAIL` and a bcrypt `ADMIN_PASSWORD` in every environment that needs admin access. Use a different secret per environment.
5. Set `NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER` to the monitored business WhatsApp number.
6. Run `npm run seed` once against each MongoDB database, then run `npm run build` in CI (or a Vercel preview) before promoting.

Security non-negotiables already applied: admin authorization on every admin route/handler, secure/httpOnly signed session cookies, server-side price and stock recalculation, server-validated checkout fields, and no secrets in client bundles. Later phases must add Razorpay signature/webhook verification, rate limiting and customer-account security.

---

## Licence

Proprietary — © 2026 DH / Desire Harmony. All rights reserved.
