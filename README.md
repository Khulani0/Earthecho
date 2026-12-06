# Earthecho Designs — Online Store

Static **Astro** store for handcrafted concrete planters and garden features.
**No database, no server.** Products live as content files in this repo, edited
with **Pages CMS**; orders go out over **WhatsApp**. Hosted on **Cloudflare
Workers (static assets)**, built and deployed on every push by Workers Builds.

> Architecture in one line: **static Astro + Pages CMS + WhatsApp checkout, no database, hosted on Cloudflare.**

## Tech

- [Astro](https://astro.build), `output: 'static'` (no adapter needed)
- `@astrojs/sitemap` for `sitemap-index.xml`; `sharp` builds share images
- Cloudflare Workers static assets: `wrangler.jsonc` (assets from `./dist`,
  `not_found_handling: "404-page"`), security headers in `public/_headers`
- Node **24** (`.nvmrc`, `engines`)

## Local commands

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm install`     | Install dependencies                                  |
| `npm run dev`     | Astro dev server at `http://localhost:4321`           |
| `npm run build`   | Build the static site to `dist/`                      |
| `npm run preview` | Build, then serve `dist/` with `wrangler dev` (as on Cloudflare, headers included) |
| `npm run deploy`  | Build and `wrangler deploy` (normally done by Workers Builds) |

Cloudflare Workers Builds settings: build command `npx astro build`, deploy command
`npx wrangler deploy`, Worker name `earthecho-designs`. No variables required.

## Where things live

- `src/config.ts` — `SITE_URL`, business details, contacts, payment details, delivery options, trust badges. **Single source for these.**
- `.pages.yml` — Pages CMS fields; must match `src/content.config.ts`.
- `wrangler.jsonc`, `public/_headers` — Cloudflare hosting and security headers.
- `.env.example` — optional build-time settings (form key, analytics, Search Console).
- `src/styles/tokens.css` — design tokens (colours, fonts, spacing).
- `src/layouts/BaseLayout.astro` — page shell, SEO/OG meta, fonts.
- `src/components/` — Header, Footer, WhatsApp button, schema, trust badges.
- `src/pages/` — one file per page/route; `robots.txt.ts` and `og/[slug].jpg.ts` generate files at build.

See `HANDOVER.md` for the owner guide and Cloudflare dashboard steps.
