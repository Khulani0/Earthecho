# EARTHECHO DESIGNS — MASTER BUILD PROMPT (migration brief)

> Paste this whole file into a new chat to continue the project with full context.
> It describes a store that is **already built** — treat it as "here is the current
> state, continue from here," not "build from scratch." Do not rebuild or redesign
> unless asked. **Do not break what already works.**

---

## 0. HOW TO WORK ON THIS PROJECT (instructions to the assistant)

- I am **non-technical** and work **entirely in the cloud / browser**. I cannot run
  anything locally. You write code and push to GitHub; Cloudflare (Workers Builds) builds
  and deploys it.
- Explain every step in plain language. Verdict first, then detail. Invent nothing.
  Ask me on real judgement calls.
- **Architecture is fixed (do not deviate):** static **Astro** (`output: 'static'`),
  **no database, no server**, products & gallery are content files in the repo,
  orders go out via **WhatsApp**, hosted on **Cloudflare Workers (static assets)**,
  **Pages CMS** for the owner.
- After meaningful changes: run `npm run build`, verify it passes, and where it
  matters drive the site in a real browser (Playwright/Chromium is preinstalled)
  before claiming it works. Then commit and push.
- **Verify, don't assume.** A past bug (category filter) passed a DOM check but
  failed visually — always check computed/visual behaviour for UI logic.
- Keep the design as-is unless I ask to change it. The owner has approved the look.

### Git / repo rules
- Repo: **github.com/Khulani0/Earthecho**
- Work on branch: **`claude/quirky-galileo-uu0vpe`** (this is the repo's default/only
  branch; Cloudflare deploys it). Don't push to other branches without my say-so.
- Push with retries. Commit after each logical chunk.
- End every commit message with:
  ```
  Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01BMtkJvP7q4yyZfFD5VwroB
  ```
  (Use the CURRENT session's attribution lines if different.)
- Never commit secrets (.env files, API keys, tokens). Bank (EFT) details are the one
  exception: the owner chose to show them publicly; they live only in `src/config.ts`.

---

## 1. BUSINESS DETAILS

- **Name:** Earthecho Designs (always use the FULL name in the brand/header)
- **Tagline:** *Bringing Nature's Designs Home*
- **Framing line:** *Locally handcrafted concrete garden features designed to bring
  natural elegance and timeless style to your indoor and outdoor spaces.*
- **Material wording:** always **"concrete"** (not "cement") — standardised site-wide.
- **Address:** 53/1632 Cronje Street, Block XX B2, Soshanguve, Pretoria, Gauteng, South Africa (no postal code yet; do not invent one). Single source: `src/config.ts`.
- **Registration:** 2025/496004/07 (NOT shown on the site — removed from footer)
- **Email:** Earthechodesigns@outlook.com
- **Marketing & orders (WhatsApp):** Sindi — see `src/config.ts` (`contacts`)
- **Production:** Thabiso — see `src/config.ts` (`contacts`)
- **Hours:** Mon–Sat 09:00–17:00
- **EFT / bank details:** shown on the order-confirmation screen. They are public by
  the owner's decision and live in `src/config.ts` (the `payment` block). Not in env vars.
- **Social:**
  - Facebook: https://www.facebook.com/share/1JCQwU1tSC/
  - Instagram: https://www.instagram.com/earthechodesigns
  - Google Business Profile: https://share.google/m8AJS7MYNogJLj8gu
- **Delivery (current rule, owner decision 6 December 2026):** the business does not
  deliver single small orders, because profit and time do not allow it. (1) Collect from
  Soshanguve is free and always available. (2) Delivery is offered only within Pretoria,
  only for orders of R1,500 and over, with a delivery fee confirmed on WhatsApp before
  payment (never added to cart or checkout totals). Smaller orders collect, or ask on
  WhatsApp what can be arranged. The single source is `DELIVERY_MIN_ORDER` and
  `DELIVERY_AREA` in `src/config.ts`. The cart and checkout work out the order value from
  the catalogue price of each product code, never from prices saved in the browser.
- **Cancelled:** the planned distance-based delivery estimator (openrouteservice) will
  not be built. Decision recorded 6 December 2026. Do not reintroduce it.
- Prices in **ZAR, no VAT charged** (stated at checkout/footer).
- **Payfast card payments:** wanted LATER, NOT now (clean serverless add-on later).

---

## 2. TECH STACK & HOSTING

- **Astro ^7** (currently 7.0.6), `output: 'static'`, `@astrojs/sitemap ^3`.
- Node **24** (pinned in `.nvmrc` + `engines`), npm. `npm run dev | build | preview | deploy`.
- Fonts: **Fraunces** (serif headings, italic for accent words) + **Inter** (sans body), self-hosted in `public/fonts/` (SIL Open Font License, Latin subset) and preloaded. No Google Fonts request.
- Images optimised at build via `astro:assets` (<Image>) → WebP.
- Hosting: **Cloudflare Workers with static assets (free)**. `wrangler.jsonc`: name
  `earthecho-designs`, assets `./dist`, `not_found_handling: "404-page"`, no `main`.
  Workers Builds: build `npx astro build`, deploy `npx wrangler deploy`, no variables.
  Security headers in `public/_headers`.
- The live domain is **https://earthechodesigns.co.za**, set once as `SITE_URL` in
  `src/config.ts`. `astro.config.mjs` and the generated `robots.txt` read it.

### Commands
```
npm install
npm run build      # must pass; 33 pages (32 visitor pages + 404)
npm run preview    # build + wrangler dev (real Cloudflare headers) on :8787
```

---

## 3. CURRENT REPO STRUCTURE

```
astro.config.mjs        # site, static output, sitemap
package.json            # astro ^7, @astrojs/sitemap ^3
wrangler.jsonc          # Cloudflare Workers static-assets config
.nvmrc                  # Node 24
.env.example            # documents env vars (see §9)
.pages.yml              # Pages CMS config (the owner's editor)
README.md               # dev overview
HANDOVER.md             # plain-language owner guide (CMS, domain, SEO, security)
public/
  favicon.svg, favicon.ico, favicon-16/32.png, apple-touch-icon.png, icon-512.png (Echo logo icons)
  _headers              # security + caching headers (Cloudflare format)
  (robots.txt is generated at build from src/config.ts)
  og-default.jpg        # branded 1200×630 share image (generated)
src/
  config.ts             # ALL public business settings, delivery, socials, helpers
  content.config.ts     # content collections: products, gallery
  styles/tokens.css     # design tokens + global resets (incl. [hidden] fix)
  layouts/BaseLayout.astro   # head/SEO/OG, fonts, header/footer/fab/cookie, GSC+analytics hooks
  components/
    Header.astro            # sticky nav: Home, Range, Gallery, About, Contact + cart badge
    Footer.astro            # contacts, links (FB/IG/Google), copyright (no reg no.)
    ProductCard.astro       # gallery-style card: image + name + price (centered)
    ProductImage.astro      # optimised <Image> + "photo coming soon" fallback
    CategoryShowcase.astro  # homepage "Shop by category" (4 image tiles, counts)
    DesignerCard.astro      # Thabiso profile card (home story band + About)
    TrustBadges.astro       # slim uppercase trust strip
    WhatsAppFab.astro       # floating WhatsApp button
    CookieNotice.astro      # dismissible essential-storage notice (POPIA)
    LocalBusinessSchema.astro  # JSON-LD HomeGoodsStore (Pretoria, sameAs socials)
  lib/
    productImages.ts    # globs src/assets/{products,gallery}; basename-tolerant resolver
    format.ts           # formatPrice -> "R749"
  scripts/cart.ts       # localStorage cart module (events, add/update/remove/subtotal)
  content/
    products/*.md       # 22 products (frontmatter schema)
    gallery/*.md        # 6 gallery entries
  assets/
    products/*.png      # 18 product photos + cok1-cok2-group.png
    gallery/*.jpg       # 6 lifestyle photos (garden-1..6)
  pages/
    index.astro         # Home
    shop.astro          # "Our range" — grid + category filter + sort (route /shop, nav label "Range")
    gallery.astro       # masonry + lightbox
    about.astro
    contact.astro       # enquiry form (Formspree) + Google map + socials
    cart.astro          # editable cart + delivery selector + totals
    checkout.astro      # form → WhatsApp deep link → confirmation w/ payment card
    404.astro           # branded not-found page (served by Cloudflare with status 404)
    robots.txt.ts       # generated robots.txt
    og/[slug].jpg.ts    # 1200×630 share image per product
    privacy.astro       # POPIA notice incl. cookies/storage
    terms.astro
    products/[...slug].astro  # 22 product detail pages (gallery, JSON-LD, related, add-to-cart)
```

Page count: **31 visitor-facing pages** (Home, Range, Gallery, About, Contact, Cart,
Checkout, Privacy, Terms + 22 products) **+ 404** (noindex) = 32 HTML files.

---

## 4. DESIGN SYSTEM (approved — keep it)

- **Aesthetic:** clean, all-white, airy, editorial/gallery feel (inspired by
  karibugardenpots.com). Big imagery, lots of whitespace, minimal text per item.
- **Palette (CSS tokens in `src/styles/tokens.css`):**
  - Botanical green `#2E4A3D` (primary/headings/buttons), dark `#23392F`
  - Warm stone `#B7AEA1`, Paper `#F7F5F0` (used sparingly now), Charcoal `#23241F`
  - Terracotta `#C06B3E` (single accent, sparing)
  - **Background is pure white `#FFFFFF`**; `--surface-subtle: #faf9f6` for rare bands
- **Type:** Fraunces (serif, weight 400 for large headings), Inter (sans body).
- **Product cards:** borderless, framed square image + gentle hover zoom, centered
  serif name + muted price. **No category/dimensions on the card** (kept minimal).
- **Grid:** shared `.product-grid` = 2 cols mobile / 3 cols ≥720px, generous gaps.
- **Trust facts (`trustBadges`):** *Designed by hand in Soshanguve, Pretoria · Over a
  decade of design experience · Concrete made for sun and rain · Drainage holes
  included · Collect free, or delivery in Pretoria on orders of R1,500 and over · Pay by EFT, confirmed on WhatsApp*.
- **Copy rules:** say concrete, never cement; no em dashes in site copy.
- **Critical CSS fix:** global `[hidden]{display:none !important}` in tokens.css —
  product cards use `display:flex`, which otherwise overrides the `hidden` attribute
  and breaks the category filter / toggles. KEEP THIS.

---

## 5. HOMEPAGE LAYOUT (current, approved; redesigned 2026-12-06)

Photo-led, calm, premium. Order:
1. **Hero**: full-width photo (gallery garden-2, the planted Island Face) with a deep
   green gradient; on desktop the photo fills the right side, on phones the top.
   Headline = tagline with **"Nature's"** in italic terracotta Fraunces; subline =
   `business.framing`; buttons "Shop the collection" + "Order on WhatsApp". Slow
   CSS zoom (scale 1 to 1.06 over 20 s). AVIF/WebP srcset, preloaded.
2. **Trust strip**: the 6 true facts in `trustBadges` (no invented numbers/reviews).
3. **Shop by category**: 4 image tiles with counts and hover zoom. Lifestyle photo
   only where a gallery photo shows that category (Planters garden-5 = SM17, Bowls &
   Trays garden-4 = COK1/COK2, Garden Features garden-1 = SM6); Statement uses the
   SM1 product photo on a stone panel.
4. **Featured pieces**: 8 cards, bestsellers (`featured`) first, then `order`.
   (Brought back by the owner's 2026-12-06 brief.)
5. **Our story** band: photo + first two About paragraphs + DesignerCard + link.
6. **How ordering works**: 4 numbered steps; goods released only when the money
   shows in the bank.
7. **Gallery teaser**: 6 photos linking to /gallery.
8. **Visit and contact**: address, hours, Google Maps link, WhatsApp. Then footer.

Motion: `.reveal` sections fade up 16 px over 500 ms (only once JS is confirmed;
3 s failsafe), image zoom on hover, header shadow on scroll. All off under
`prefers-reduced-motion`. No carousels, no libraries.
Fonts are self-hosted (`public/fonts`). Small terracotta text uses
`--color-terracotta-deep` (#a3532b) for contrast; large text keeps #C06B3E.
About page: approved story in `aboutStory` (config.ts), designer card, hidden
process-photo slot (`aboutProcessPhotos`).

---

## 6. PRODUCT CATALOGUE — 22 PRODUCTS (content collection `products`)

Schema (`src/content.config.ts`): `code, name, category (enum: Statement | Planters |
Bowls & Trays | Garden Features), dimensions, price (int ZAR), description, image,
altImages[], inStock (bool), featured (bool), order (int)`.
Image fields store full repo paths e.g. `/src/assets/products/sm1.png` (resolver is
basename-tolerant). Prices ZAR, no VAT.

| Code | Name | Category | Dimensions | Price | Image | Featured |
|------|------|----------|-----------|-------|-------|----------|
| SM1  | Figure Relief Statement Planter | Statement | 55 × 70 cm | R749 | sm1.png | no |
| SM2  | Tall Slim Planter | Statement | 34 × 60 cm | R549 | sm2.png | no |
| SM3  | Butterfly Medium Planter | Planters | 37 × 33 cm | R399 | sm3.png | **yes** |
| SM4  | Textured Medium Planter | Planters | 37 × 33 cm | R399 | sm4.png | no |
| SM5  | Island Face | Garden Features | 20 × 68 cm | R499 | sm5.png | **yes** |
| SM6  | Bird Bath | Garden Features | 40 × 56 cm | R499 | sm6.png | **yes** |
| SM7  | Weathered Statement Planter | Statement | 55 × 70 cm | R749 | sm7.png | no |
| SM8  | Window Box Planter | Planters | 86 × 32 × 26 cm | R499 | sm8.png | **yes** |
| SM9  | Floral Round Planter | Planters | 35 × 30 cm | R279 | sm9.png | no |
| SM10 | Round Planter | Planters | 35 × 30 cm | R279 | sm10.png | no |
| SM11 | Rectangular Planter | Planters | 67 × 27 × 26 cm | R399 | sm11.png | no |
| SM12 | Oval Planter | Planters | 30 × 30 cm | R299 | sm12.png | no |
| SM13 | Tapered Planter | Planters | 30 × 40 cm | R299 | sm13.png | no |
| SM14 | Urn Planter | Planters | 40 × 50 cm | R399 | sm14.png | no |
| SM15 | Tall Square Planter | Statement | 40 × 58 cm | R549 | sm15.png | no |
| SM16 | Figure Relief Bowl | Bowls & Trays | 30 × 26 cm | R219 | sm16.png | no |
| SM17 | Woven Basket Planter | Planters | 30 × 30 cm | R299 | sm17.png | no |
| SM18 | Oval Basket Planter | Bowls & Trays | 40 × 20 cm | R279 | sm18.png | no |
| COK1 | Square Tray Planter | Bowls & Trays | 39 × 31 × 10 cm | R169 | cok1.png | no |
| COK2 | Rectangular Tray Planter | Bowls & Trays | 36 × 28 × 10 cm | R129 | cok2.png | no |
| COK3 | Round Bowl Planter | Bowls & Trays | 28 × 20 cm | R119 | cok3.png | no |
| COK4 | Small Round Planter | Bowls & Trays | 22 × 18 cm | R40 | cok4.png | no |

Category counts: Statement 4 · Planters 10 · Bowls & Trays 6 · Garden Features 2 = 22.
COK1 & COK2 also carry `cok1-cok2-group.png` as a gallery alt image.
Each product has a hand-written 2–3 sentence description (handcrafted concrete,
indoor/outdoor, drainage holes).

---

## 7. KEY DECISIONS LOG (so they aren't re-litigated)

1. **COK4 price = R40** (owner corrected from the R69 in the original brief).
2. **"Duplicate" pairs are DISTINCT products — kept separate, NOT merged.** The
   photos proved they differ: SM1 (running-figure relief) vs SM7 (plain weathered);
   SM3 (butterfly) vs SM4 (plain textured); SM9 (daisy) vs SM10 (plain). Renamed to
   match their actual photos. → 22 products total.
3. **Image filename swap:** in the owner's zip, sm16=basket and sm17=figure bowl, the
   reverse of the listing names. Figure bowl was placed on **SM16 (Figure Relief
   Bowl, Bowls & Trays)** and the basket on **SM17 (Woven Basket Planter, Planters)**
   so categories/sizes stay accurate.
4. **Cape Town → Pretoria** everywhere (exact address TBC).
5. **"cement" → "concrete"** standardised across all copy.
6. ~~Local delivery fee = R150~~, then ~~distance-based delivery~~ (estimator cancelled): now delivery within Pretoria for orders of R1,500 and over only (see §1).
7. **Bestsellers / featured flags:** SM3, SM6, SM8, Island Face (SM5). (The homepage
   Featured section was later removed, but flags remain for future use.)
8. Nav label **"Shop" → "Range"** (route stays `/shop`; page heading "Our range").
9. Added **Home** nav link; removed hero "Handcrafted in Cape Town" eyebrow.
10. Removed company **reg number** from footer; trimmed copyright to
    *"© YEAR Earthecho Designs. Prices in ZAR; no VAT charged."*

---

## 8. FEATURES BUILT (all working & verified)

- **Catalogue:** 22 product pages from the collection; shop grid with **category
  filter** (deep-linkable `/shop?category=Planters`, shareable URL) + **price sort**.
- **Product pages:** image gallery + thumbnails, dimensions, description, quantity,
  **Add to cart**, **Order on WhatsApp**, JSON-LD Product schema, "You may also like"
  related row (3), per-product OG image = the product photo.
- **Cart** (client-side, `localStorage`, no server): edit qty, remove, delivery
  selector, live subtotal/total; header badge count.
- **WhatsApp checkout:** form (name, phone, optional email, delivery, conditional
  address) → builds a pre-filled `wa.me/27796806971` message → opens it → confirmation
  screen with generated order ref (EE-YYMMDD-XXXX) + Payment details card (from `src/config.ts`) + clears
  cart. Verified end-to-end.
- **Gallery:** masonry + lightbox, CMS-editable (6 lifestyle photos seeded).
- **Contact:** enquiry form (Formspree via `PUBLIC_FORMSPREE_ID`, WhatsApp/email
  fallback), Google map embed of Pretoria, details, FB/IG buttons.
- **SEO:** sitemap-index.xml, robots.txt, per-page titles/descriptions, canonical,
  Open Graph + Twitter, JSON-LD Product (all products) + LocalBusiness
  (Contact/About, Pretoria/Gauteng, sameAs = FB/IG/Google), descriptive alt text,
  `<html lang="en-ZA">`, WebP images, branded og-default.jpg.
- **Security headers (`public/_headers`):** HSTS, Content-Security-Policy (self, Google
  Fonts, Google map embed, optional Cloudflare Web Analytics + Formspree;
  frame-ancestors 'none'), X-Content-Type-Options, X-Frame-Options DENY,
  Referrer-Policy, Permissions-Policy; 1-year immutable cache for `/_astro/*`.
- **Cookies/POPIA:** informational, dismissible "essential storage only, no tracking
  cookies" notice; Privacy page updated. No third-party trackers.

---

## 9. CONFIG VALUES & ENV VARS

- Public settings: **`src/config.ts`** (business, contacts, the delivery rule (`DELIVERY_MIN_ORDER`,
  `DELIVERY_AREA`), `deliveryOptions`, socials incl. `instagramUrl`, `trustBadges`,
  `productCategories`, `whatsappLink()` helper).
- Env vars (Cloudflare BUILD variables: Worker → Settings → Build → Variables and
  secrets; `.env.example` documents them). All PUBLIC_* are optional and OFF unless set:
  | Var | Purpose |
  |-----|---------|
| `PUBLIC_FORMSPREE_ID` | enables Contact enquiry form |
  | `PUBLIC_GSC_VERIFICATION` | Google Search Console HTML-tag verification |
  | `PUBLIC_CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics (cookieless) |
  Bank details are not env vars: see `payment` in `src/config.ts`.

---

## 10. CMS — owner self-service, no code

- **Pages CMS only** (`.pages.yml` in repo root; no server, no `/admin` page — the
  Sveltia admin was removed on 2026-12-06). Owner signs in at **app.pagescms.org**
  with GitHub, installs the Pages CMS GitHub app for the Earthecho repo, and edits
  Products/Gallery via forms. Save → commit → Cloudflare rebuild → live in ~2 min.
- `.pages.yml` fields must match `src/content.config.ts`.
- Media stored in `src/assets/products` and `src/assets/gallery`; resolver tolerates
  bare filenames or full paths. New editors = add as GitHub repo collaborators.

---

## 11. OUTSTANDING / NEXT STEPS

1. **Deploy on Cloudflare** (owner): see HANDOVER.md §12A. Worker name
   `earthecho-designs`, production branch `claude/quirky-galileo-uu0vpe`.
2. **Domain `earthechodesigns.co.za`** (registered at Afrihost): move DNS to Cloudflare
   (nameservers), then add it as a Worker Custom Domain, plus a www → root redirect.
   See HANDOVER.md §12B. The domain is already set in the code (`SITE_URL`).
3. ~~Exact street address~~ — done (Soshanguve, in `src/config.ts`); postal code still unknown.
4. **Google Search Console** — verify (DNS TXT or `PUBLIC_GSC_VERIFICATION`), submit
   sitemap. Optionally enable cookieless Cloudflare Web Analytics
   (`PUBLIC_CF_ANALYTICS_TOKEN`).
5. **Account security:** turn on 2FA on GitHub + Cloudflare; keep repo collaborators tight.
6. **Payfast** card payments — later (a small Worker function + Payfast; don't rebuild).
7. (Optional) Make social links more prominent as icons; consider a `main` branch for
   long-term cleanliness (ask before creating/merging branches).

---

## 12. GIT HISTORY (for reference)

```
b6a084a Add free security headers + SEO monitoring hooks
988a100 Content & nav refinements: full name, Range nav, Home link, Pretoria, concrete
df6cf1d Fix category filtering: make the hidden attribute always win
85baa7c Phases 4-6: Gallery, CMS, contact form, SEO fixes, cookies, handover
734a9ca Redesign for a calmer, editorial premium feel
20012d8 Add final 5 photos; all-white premium redesign, fully responsive
db8eb01 UX: category browsing, related products, deep-linkable filters; finalize SM14-18
a44ef13 Add product photos; un-merge duplicate pairs into 22 accurate listings
6b8b9e3 Phases 1-3: catalogue, cart, and WhatsApp checkout
e29ca5f Phase 0: Astro skeleton
```

**The site is complete and working** through all 6 planned phases + gallery + SEO +
security. Remaining items are owner actions (deploy, domain, address, Search Console)
and the optional Payfast upgrade. Continue from this state.
