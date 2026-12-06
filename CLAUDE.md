# CLAUDE.md — Earthecho Designs online store

Rules for any assistant working in this repo. Read `MASTER-PROMPT.md` for the full
business and design brief; this file is the short, binding version.

## Who you are working for
- The owner is **non-technical**. Explain everything in **plain language**, give the
  **verdict first**, then the detail. Never invent facts — ask on real judgement calls.
- Keep the approved design as-is unless the owner asks to change it.

## Architecture (fixed — do not deviate)
- **Static Astro site** (`output: 'static'`). **No database, no server, no SSR adapter.**
- Products and gallery are content files in the repo (`src/content/`), edited via a
  Git-based CMS (Pages CMS).
- **Orders go out via WhatsApp** (pre-filled `wa.me` link from the checkout page).
  No card payments yet (Payfast is a possible later add-on — ask first).
- **Hosting: Cloudflare Workers with static assets** (`wrangler.jsonc`, Worker name
  `earthecho-designs`, assets from `./dist`, custom 404 page). No Worker script and no
  adapter. Security headers live in `public/_headers`; keep the CSP in step with any new
  external host. Workers Builds: build `npx astro build`, deploy `npx wrangler deploy`.
- Node **24** (`.nvmrc` + `engines`). The site address is `SITE_URL` in `src/config.ts`.
- **Editor: Pages CMS** (`.pages.yml`). Keep its fields in step with
  `src/content.config.ts`. There is no `/admin` page.
- Public business settings live in `src/config.ts`. Everything in that file ships to
  the public site.

## Before claiming something is done
1. `npm run build` must pass (33 pages today: 32 visitor pages and the 404 page).
2. **Verify in a real browser**, ideally served by `npx wrangler dev` so the real
   headers apply (open the built site and click through what you changed: look at
   it, don't only inspect the HTML). A past bug passed a DOM check
   but was visibly broken.
3. Report honestly: what you checked, what you didn't, and anything that failed.

## Secrets and private details — never commit them
- **Never commit secrets**: no API keys, tokens, passwords or `.env` files. The
  GitHub repo is **public**.
- **Bank (EFT) details are the one exception.** The owner decided to show them
  publicly on the order-confirmation screen. They live **only** in `src/config.ts`
  (the `payment` block): not in env vars, `.env.example`, docs or commit messages.
- The site is static: any environment variable used in a page is **baked into public
  HTML at build time**, so never use env vars for anything that must stay private.
- **Delivery rule (owner decision, 6 December 2026):** no delivery for small orders.
  Delivery only within Pretoria and only for orders of R1,500 and over, fee confirmed on
  WhatsApp before payment; everyone else collects. Single source: `DELIVERY_MIN_ORDER` and
  `DELIVERY_AREA` in `src/config.ts`. Order value always comes from catalogue prices, never
  saved browser prices. The distance-based delivery estimator (openrouteservice) is
  **cancelled**: do not build it.
- Business details (address, phones, delivery options, bank details) belong only in
  `src/config.ts`, never copied into other files.

## Git
- Working branch: `claude/quirky-galileo-uu0vpe` (the repo's default branch).
- Commit in small logical chunks. **Do not push** to GitHub, create branches, or
  rewrite history without the owner's explicit OK.
- Don't run `npm audit fix` or upgrade dependencies without asking first; rebuild and
  re-verify after any upgrade.
