# Earthecho Designs — Owner's Handover Guide

Plain-language guide to how your website works and how to run it. No code needed.

---

## 1. The big picture

- Your site is built with **Astro** and lives in a **GitHub** repository (`Khulani0/Earthecho`).
- It's hosted on **Cloudflare** (Workers, free plan). Every time something changes in
  GitHub, Cloudflare rebuilds the site and publishes it, usually within two minutes.
- **No database, no server, no monthly software fees.** Products and gallery photos
  are files in the repository.
- **Orders happen over WhatsApp.** You confirm the order (and the delivery fee, if the
  customer chose delivery) on WhatsApp. We do not deliver small orders: delivery is only
  offered within Pretoria for orders of R1,500 and over. Everyone else collects from the
  workshop, or messages you to ask what can be arranged. The customer then pays by EFT using the
  payment details shown on the order-confirmation screen.
- **The site is live at https://earthechodesigns.co.za**, hosted on **Cloudflare Workers**.
  Vercel is being retired: nothing in the code uses it any more. Before the domain
  was attached, the site had two temporary addresses (an old Vercel one and a Cloudflare
  `workers.dev` one). They are not used anywhere in the site and should not be shared.
- In one line: *static Astro + Pages CMS + WhatsApp checkout, no database, hosted on Cloudflare.*

## 2. Where everything lives

| Thing | Where |
| --- | --- |
| The products | `src/content/products/` (one file each) |
| Product photos | `src/assets/products/` |
| Gallery photos | `src/assets/gallery/` + `src/content/gallery/` |
| Address, phone numbers, delivery options, payment details, website address | `src/config.ts` |
| The pages (home, range, about…) | `src/pages/` |
| Security headers | `public/_headers` |
| Cloudflare settings | `wrangler.jsonc` |
| Editor (CMS) settings | `.pages.yml` |

## 3. Editing products, prices and gallery photos (Pages CMS)

You edit the shop in **Pages CMS**, a free website editor that saves straight to
GitHub. There is nothing to install and no server.

### First time only
1. Go to **https://app.pagescms.org** and click **Sign in with GitHub**.
2. When asked, **install the Pages CMS GitHub app** and allow it to access the
   **Earthecho** repository.
3. Open the **Earthecho** project. On the left you'll see **Products** and **Gallery**.

### Change a price (or any detail)
1. Click **Products** and pick the piece (you can search by name or code).
2. Change the **Price (R)**: whole rand only, no cents.
3. Click **Save**. That's it: the site updates itself in about two minutes.

### Add a new product
1. **Products → Add**, then fill in the form:
   - **Product code**: a short unique code, e.g. `EE23`. It becomes the web address
     (`/products/ee23/`), so never reuse a code or change it later.
   - **Name, Category, Dimensions, Price (R), Description** (2–3 sentences).
   - **Main photo**: upload a clear photo on a **plain white background**.
   - **More photos** (optional): extra angles, shown as thumbnails.
   - **In stock**: switch off to show the piece as out of stock.
   - **Bestseller**: bestsellers appear first under "Featured pieces" on the home
     page. The home page shows 8 pieces: bestsellers first, then by sort order.
   - **Sort order**: lower numbers appear first in the range.
2. Click **Save**. The product page, share picture and listing build themselves.

### Remove a product
Open it and use the **delete** option. Or, to keep it for later, switch
**In stock** off instead.

### Gallery photos
**Gallery → Add**, upload the photo, write a short caption (it also helps blind
visitors and Google), choose a sort order, and **Save**. To remove one, open it and
delete it. The caption should say only what the photo shows (for example "A round
planter with pink petunias").

Optional **Product code** (for example SM1): the gallery then shows a "See the ..." link
under the picture, and in the large view, to that piece's page.

### Customer reviews (hidden until you add real ones)
**Customer reviews → Add**. Type the customer's name, paste their words exactly as
written on Google, add the month (for example "March 2026") and, if you like, the web
address of the review. As soon as one review exists, a "What customers say" section
appears on the home page. Only add real reviews. The site never shows star ratings or
totals, because it cannot check them.

### Notice bar at the top (trading hours, holiday delivery)
In `src/config.ts`, find `announcement`, change `enabled` to `true` and write the
message (and, if you want a link, the link words and address). Set it back to `false`
to hide it again. It is off today.

### Height, width and weight on product pages
Open a product in Pages CMS. Fill in **Height (cm)**, **Widest width (cm)** and
**Weight (kg)** and **Save**. The product page then shows them under the price. Anything
you leave empty is simply not shown, so nothing is guessed. The old **Dimensions** text
is still shown until you enter a height or width.

To collect the numbers, open **earthecho-measure-sheet.csv** (on the Desktop copy we made
for you) in Excel or Google Sheets. It lists all 22 pieces. For each piece:
1. **Height cm**: measure from the base to the top.
2. **Widest width cm**: measure across the widest point.
3. **Weight kg**: weigh it on a scale (stand on a bathroom scale with it, then without).
Type the numbers in the blank columns, then copy them into each product in Pages CMS.
When the site is built it prints which pieces still lack numbers.

### The delivery rule
Delivery is offered only within Pretoria and only when the order is R1,500 or more. The two
numbers are `DELIVERY_MIN_ORDER` and `DELIVERY_AREA` at the top of the delivery section in
`src/config.ts`. Change them there and the cart, checkout, product pages, footer and
Delivery and returns page all follow. Below the minimum, the Delivery choice is greyed out
in the cart and checkout and the customer is told how much more to add. A planned
distance-based delivery estimator was cancelled on 6 December 2026 and will not be built.

### Delivery and returns page
The wording lives in `src/pages/delivery-and-returns.astro`. It is linked from the footer,
the product pages and the checkout. Opening hours, the phone number and the email come from
`src/config.ts`, so they stay the same everywhere.

### Styled images (garden scenes made from a real photo)
In **Gallery**, every picture has an **Image type**: **Photograph** or **Styled image**.
Choose **Styled image** for any garden scene made with ChatGPT or similar. The site then
shows "Styled image of this piece in a garden setting" under it. On a product, put such
pictures in **Styled images (garden scenes, not photographs)** instead of **More photos**.
Rules: a styled image must show the exact real piece, unchanged in shape, pattern and
colour. Never call a styled image real or a customer's garden.

**Where things stand (7 December 2026).** Thirteen styled images are live-ready:
COK4, SM1, SM2, SM3, SM4, SM8, SM10, SM11, SM12, SM13, SM14, SM16 and SM18. Each is
the second picture on its product page (the real photo always comes first), and each is
in the Gallery as a Styled image linked to its piece. **SM7, SM9 and SM15 are still
waiting for styled images.** Until they arrive those three pages show only the real photo.
To add one later: make the WebP version (longest side at most 1600 px, quality about 82),
put it in `src/assets/gallery/` named like `sm7-garden.webp`, add it under **Styled
images** on the product, and add a Gallery entry (Image type: Styled image, Product code
SM7). The full-size originals stay on your computer, not in the site's files.

### Things to know
- Photos are resized and optimised automatically. Upload the best quality you have.
- If a save doesn't appear after five minutes, see **section 9**.
- **Adding another editor:** invite them as a **collaborator** on the GitHub
  repository (GitHub → repository → Settings → Collaborators). They then sign in to
  Pages CMS the same way.

### Home page photos and the About page
- The **home page hero** uses the gallery photo of the planted Island Face. The
  **category tiles** use gallery photos that show a piece from that category; the
  Statement tile shows a product photo until a garden photo of a Statement piece
  exists. Ask your developer to swap these when you have new photos.
- **Thabiso's card** (home page and About): to add his **surname** or a **portrait
  photo**, put the photo in `src/assets/about/` and fill in the `designer` block in
  `src/config.ts` (the lines are marked TODO).
- **Workshop photos** on the About page: add 2 or 3 photos to `src/assets/about/`
  and list them in `aboutProcessPhotos` in `src/config.ts`. The section stays
  hidden until then.
- The About story itself is in `aboutStory` in `src/config.ts`.

## 4. Business details (address, phones, payment details)

These are in `src/config.ts`, the one place for them. Ask your developer to change
them, or edit the file on GitHub and save: Cloudflare republishes automatically.
The bank details are public on purpose: they appear on the order-confirmation screen.

## 5. Optional settings (all off today)

These are optional extras, set in **Cloudflare → your Worker → Settings → Build →
Variables and secrets** (the *build* variables, because the site reads them while
it is being built). After adding one, start a new build (Deployments → Retry, or
save any small change).

| Variable | What it does |
| --- | --- |
| `PUBLIC_FORMSPREE_ID` | Turns on the Contact enquiry form. Get a free ID at formspree.io. |
| `PUBLIC_GSC_VERIFICATION` | Google Search Console verification code (if you don't use the DNS method). |
| `PUBLIC_CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics (cookieless) token. |

Nothing else is needed: the store works with **no variables at all**.

## 6. Your domain: earthechodesigns.co.za

The website address is set once in the code (`SITE_URL` in `src/config.ts`). The
domain is managed by **Cloudflare** (you keep it registered at Afrihost; only the DNS
moved) and both `earthechodesigns.co.za` and `www.earthechodesigns.co.za` are attached to
the Worker. They are also listed under `routes` in `wrangler.jsonc`, so every deploy
keeps them attached. The setup steps are kept in **section 12** for reference.

## 7. Is the free Cloudflare plan enough?

**Yes.** Serving a static store like this is free on Cloudflare Workers: static
files don't count towards the paid limits. Builds from GitHub are included on the
free plan too. You don't need a credit card.

## 8. Card payments later (Payfast)

Card payments on the site are a **later** add-on, not built now. When you're ready,
we can add a small Cloudflare Worker function for **Payfast** without rebuilding the
store. Until then, WhatsApp + EFT is how orders are paid.

## 9. If something looks wrong

- Every change is a **commit** in GitHub, so nothing is ever lost; you can see the
  full history.
- In **Cloudflare → Workers & Pages → earthecho-designs → Deployments** you can see
  each build. If a build fails, **the previous working version stays live**. Open
  the failed build to see the error and send it to your developer.
- Product data is just files in the repository: nothing is hidden or magic.

## 10. Privacy / cookies (POPIA)

The site uses only **essential storage** (your cart) and **no tracking or advertising
cookies**, so a small informational notice is shown once. The Privacy page explains it.

## 11. Security — what actually applies here

Your store is a **static site** with no WordPress, no server, no database and no
public login page to attack. Security plugins and malware scanners you may read about
don't apply. What matters:

1. **Security headers — done.** `public/_headers` makes browsers always use HTTPS,
   blocks other websites from embedding your pages, and only lets your pages load
   their own files (including the fonts) and the Google map.
2. **Protect your accounts — this is the real risk.** Turn on **two-factor
   authentication (2FA)** on **GitHub** and **Cloudflare**, and only add people you
   trust as repository collaborators.
3. **Your own computer:** keep it clean with a free tool such as Bitdefender Free or
   Malwarebytes Free, because password-stealing malware is the most likely way in.
4. **Software updates:** the build tools have known security advisories (they run
   only while the site is built, not in visitors' browsers). Your developer should
   update them as a planned step and re-test.

## 12. Cloudflare setup, step by step

### A. First deploy (already done; kept for reference)
1. Sign in at **https://dash.cloudflare.com** (create a free account if needed) and
   turn on 2FA (profile → Authentication).
2. Go to **Workers & Pages** → **Create application**. Choose **Import a
   repository** / **GitHub**, connect your GitHub account, and allow Cloudflare to
   access the **Earthecho** repository.
3. Pick the **Earthecho** repository and fill in:
   - **Project / Worker name:** `earthecho-designs` (must be exactly this; it matches
     `wrangler.jsonc`, otherwise the build fails).
   - **Build command:** `npx astro build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** leave empty (the repository root).
   - **Variables:** none needed.
4. Click **Save and Deploy** (or **Deploy**). The first build takes a few minutes.
5. In the Worker's **Settings → Build**, check that the **production branch** is
   `claude/quirky-galileo-uu0vpe` (the branch the site lives on today). If it says
   `main`, change it, otherwise your edits will not publish.
6. When the build is green, open the address Cloudflare shows. It looks like
   `https://earthecho-designs.<your-account>.workers.dev`. Click through the shop,
   cart and checkout to check it.

Node.js: Cloudflare reads the `.nvmrc` file in the repository and uses **Node 24**
automatically. If you ever need to force it, add a build variable `NODE_VERSION`
with the value `24`.

### B. Add your domain earthechodesigns.co.za
1. In Cloudflare: **Add a domain** (Onboard a domain) → type `earthechodesigns.co.za`
   → choose the **Free** plan. Cloudflare copies your existing DNS records; check the
   list (especially any email records) and continue.
2. Cloudflare shows you **two nameservers** (like `xxx.ns.cloudflare.com`). Log in to
   **Afrihost ClientZone** → your domain → **change nameservers** to those two.
3. Wait for the email saying the domain is **active** (minutes to 24 hours).
4. Go to **Workers & Pages → earthecho-designs → Settings → Domains & Routes → Add
   → Custom domain**, enter `earthechodesigns.co.za` and confirm (already done, and now
   also listed in `wrangler.jsonc`). Cloudflare creates
   the record and the HTTPS certificate itself.
5. For `www.earthechodesigns.co.za`: in the domain's **Rules → Redirect Rules**, use
   the template **"Redirect from WWW to root"**. In **DNS**, add a record named `www`,
   type `A`, content `192.0.2.0`, **Proxied** (orange cloud), so the redirect can
   work.
6. Visit `https://earthechodesigns.co.za` and `https://www.earthechodesigns.co.za`.
   Both should show the store on the main address.
7. In **Google Search Console**, add the domain (the DNS TXT method is easiest now
   that DNS is on Cloudflare) and submit
   `https://earthechodesigns.co.za/sitemap-index.xml`.
