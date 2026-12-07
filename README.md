# Moonstar Plastics — website

Single-page marketing site for **Moonstar Plastics**, a polythene shopper bag
manufacturing factory in Thali Chowk, Rahim Yar Khan, Punjab, Pakistan.

Built with Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, exported as
**plain static HTML**. There is no backend and no Node server at runtime, so the
`out/` folder can be dropped on any host: cPanel, Hostinger, Netlify, Cloudflare
Pages, GitHub Pages, S3, Nginx or Vercel.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # writes the deployable site to out/
npm run preview      # serves out/ on http://localhost:4321
```

| Script | What it does |
| --- | --- |
| `npm run images` | Re-runs the photo pipeline only (also runs automatically before `build`) |
| `npm run test-images` | Generates coloured placeholder JPGs for previewing the layout without real photos. **Delete them before going live.** |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |

---

## Everything you edit lives in one file

`src/config/business.ts` is the single source of truth: phone, WhatsApp, email,
address, social links, products, grades, rates, the size chart, reviews, FAQs
and navigation.

Any field left as an empty string `""` disappears from the page **and** from the
Google structured data. Nothing breaks and no placeholder is shown — so it is
safe to leave the things you do not have yet blank.

### Before launch — check these

1. **Rates are hidden on purpose.** `pricing.showRates` is `false`, so the three
   grade cards show the grade, the Urdu name and what it is for, then ask the
   buyer to get today's rate on WhatsApp. No figure appears anywhere on the site.
   The rates from the factory sheet are still stored in `pricing.grades` — to
   publish them, confirm the three `rate` values and the `carriage` against
   today's sheet and set `showRates: true`. The cards then fill in Factory rate /
   + Carriage / Delivered by themselves, and the headings and buttons reword
   automatically. (`pricing.enabled = false` removes the grade cards entirely.)
2. **Replace the reviews.** `reviews` contains sample text. Put real customer
   feedback in, or set the array to `[]` to hide the section. They are
   deliberately *not* marked up as `Review` / `AggregateRating` schema, because
   unverifiable review rich-results can earn a Google manual action.
3. **Replace the photos** with your own factory shots — see
   `public/images/README.md`. The current files are low resolution and may not
   be yours.
4. **Set your domain** via `NEXT_PUBLIC_SITE_URL`. It drives the canonical URL,
   the sitemap, `robots.txt` and every schema `@id`.
5. **Social links** (optional) → fill `social.facebook`, `social.instagram`,
   `social.tiktok`, etc. The icons then appear in the footer automatically and
   the profiles are added to the `Organization` schema as `sameAs`.
6. **Google Maps link** (optional) → `address.mapsUrl` turns the factory address
   into a link and adds `hasMap` to the `LocalBusiness` schema.

---

## Environment variables

Create `.env.local` (or set these in your host's dashboard):

```bash
# Your real domain, no trailing slash. Required for correct SEO.
NEXT_PUBLIC_SITE_URL=https://moonstarplastics.online

# Google Search Console → HTML tag method → paste only the content="..." value
NEXT_PUBLIC_GSC_VERIFICATION=

# Bing Webmaster Tools → meta tag method → the msvalidate.01 value
NEXT_PUBLIC_BING_VERIFICATION=
```

These are read at **build** time, so rebuild after changing them.

---

## Why it loads in well under 2 seconds

- **Static HTML.** No server rendering, no database, no API call on page load.
- **One interactive component.** Only the photo carousel ships JavaScript. The
  header, the FAQ accordion (native `<details>`), the mobile call/WhatsApp bar
  and every button are plain HTML and work before any JS executes.
- **No icon library, no logo image.** All icons and the crescent-and-star logo
  are inline SVG, so there are zero extra requests for them.
- **Fonts self-hosted** by `next/font` (Inter + Poppins, latin subset only) with
  `size-adjust` fallbacks, so text never reflows when they load. The Urdu lines
  use whatever Urdu font the phone already has — no download.
- **Photos pre-compressed** at build to WebP at 480/768/1200/1600 px and served
  with `srcset`, so a cheap phone downloads a ~25 KB image, not a 2 MB one.
- **The first photo is preloaded** with `fetchpriority="high"` — it is the LCP
  element.
- **Fixed aspect ratios everywhere**, so CLS stays at 0 while images load.
- **`prefers-reduced-motion` respected** — carousel autoplay stops.

Enable gzip/brotli on your host. `public/.htaccess` already does this (plus
long-lived caching and an HTTPS redirect) on Apache / LiteSpeed / cPanel hosts;
Netlify, Cloudflare and Vercel do it for you.

---

## SEO and AI-search (GEO) setup

| Piece | Where |
| --- | --- |
| Title, description, canonical, Open Graph, Twitter card, robots | `src/app/layout.tsx` |
| `robots.txt` (allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended) | `src/app/robots.ts` |
| `sitemap.xml` | `src/app/sitemap.ts` |
| JSON-LD: Organization, LocalBusiness/Store, WebSite, WebPage, OfferCatalog, FAQPage | `src/components/Schema.tsx` |
| Plain-language business summary + size chart for LLMs | `public/llms.txt` |
| "At a glance" fact box (the block AI answers tend to quote) | `src/components/AtAGlance.tsx` |
| Open Graph image, 1200x630, generated from `factory-1` | `public/og.jpg` (build output) |

One `<h1>`, a logical `h2`/`h3` hierarchy, semantic `header`/`main`/`section`/
`footer`, descriptive `alt` text on every photo, and all content server-rendered
(nothing hidden behind JavaScript). The size chart is real text in a real
`<table>`, not an image, because "shopper bag size in inches" is a query people
actually type.

---

## Launch checklist

1. Decide whether to publish rates (see "Before launch" above — hidden by default).
2. Replace the factory photos and the sample reviews.
3. Buy the domain and set `NEXT_PUBLIC_SITE_URL`.
4. `npm run build`, then `npm run preview` and click every button — especially
   every WhatsApp link, on a real phone.
5. Deploy the `out/` folder (upload to `public_html` on cPanel, or drag-and-drop
   into Netlify / Cloudflare Pages).
6. Point the domain at it and confirm **HTTPS** works.
7. Verify in [Google Search Console](https://search.google.com/search-console),
   paste the token into `NEXT_PUBLIC_GSC_VERIFICATION`, rebuild, redeploy.
8. Submit `https://yourdomain/sitemap.xml` in Search Console, then
   **Request indexing** for the homepage.
9. Repeat 7–8 in [Bing Webmaster Tools](https://www.bing.com/webmasters) — Bing
   also feeds ChatGPT and Copilot search.
10. Create a **Google Business Profile**: category "Plastic bag supplier" /
    manufacturer, address Thali Chowk Rahim Yar Khan, service area Pakistan,
    add the same photos and the WhatsApp number. This is what makes you show up
    in Maps and in "near me" searches.
11. Test with [PageSpeed Insights](https://pagespeed.web.dev/) (mobile tab) and
    the [Rich Results Test](https://search.google.com/test/rich-results).
12. Add the domain to your WhatsApp Business profile and your social bios so the
    links point back and build authority.

---

## Project structure

```
public/
  .htaccess              compression, caching, HTTPS redirect for Apache hosts
  llms.txt               business summary + size chart for AI crawlers
  images/                factory photos (factory-1.jpg … factory-4.jpg)
deploy/
  install-nginx.sh       add this vhost only (does not touch Maxlive or other sites)
  deploy.sh              git pull → build → publish to /var/www
  nginx.conf             moonstarplastics.online vhost (HTTP; certbot adds TLS)
scripts/
  optimize-images.mjs    photo → responsive WebP + og.jpg (runs on prebuild)
  make-test-images.mjs   placeholder photos for previewing the layout
  preview.mjs            static server for out/
src/
  config/business.ts     ALL business data — edit this
  lib/images.ts          typed access to the build-time image manifest
  app/
    layout.tsx           fonts, metadata, Open Graph, viewport
    page.tsx             section order
    globals.css          design tokens (colours, type, shadows, radii)
    robots.ts  sitemap.ts  icon.svg  not-found.tsx
  components/
    TopBar  Hero  Carousel  AtAGlance  About  Products  Sizes
    Industries  HowToOrder  Reviews  Faq  FinalCta  Footer
    StickyActions  Schema  OptimisedImage  Logo  icons  ui
```

## Colour palette

| Token | Hex | Used for |
| --- | --- | --- |
| `brand-700` / `brand-950` | `#17498f` / `#0a1f3d` | Heading accents, buttons, dark sections — navy reads as reliable and industrial |
| `accent-500` | `#f59e0b` | Badges, underline accents, "On demand" flags |
| `wa` | `#25d366` | WhatsApp buttons only, so the primary action is never confused with anything else |
| `ink` / `body` | `#0e1a2b` / `#4b5a71` | Text, both above WCAG AA on white |
| `surface` | `#f4f7fb` | Alternating section backgrounds |

Navy + amber was chosen over a social-media palette because the buyer here is a
shopkeeper or wholesaler deciding whether to trust a factory with a bulk order.
Green is reserved exclusively for WhatsApp so the one action that matters never
competes with decoration.

---

## Deploy on DigitalOcean (`moonstarplastics.online`)

The site is a **static export**. Nginx serves HTML. Node is only used on the
droplet to *build* after `git pull`.

### DNS (DigitalOcean → Networking → Domains)

The registrar is still **GoDaddy** (`ns23.domaincontrol.com` / `ns24.domaincontrol.com`).
The DigitalOcean NS records in the DO panel do nothing until the registrar
nameservers are changed, **or** you add A records in GoDaddy DNS.

On the droplet: `curl -4 ifconfig.me` — that IPv4 is the A-record value.

**Fast path (keep GoDaddy DNS):** at GoDaddy DNS, delete forwarding/parking,
then add:

| Type | Hostname | Value |
| --- | --- | --- |
| A | `@` | droplet IPv4 from `curl -4 ifconfig.me` |
| A | `www` | same IPv4 |

**Or** at GoDaddy set nameservers to `ns1.digitalocean.com`,
`ns2.digitalocean.com`, `ns3.digitalocean.com`, then in DigitalOcean add those
same A records.

Until the public A record is the droplet, HTTPS will show
`ERR_SSL_UNRECOGNIZED_NAME_ALERT` (GoDaddy parking). Optional if the droplet has
IPv6: **AAAA** `@` and `www` → the droplet IPv6.

### On CallingServer (nginx already installed — Maxlive and others stay as they are)

Do **not** run `setup-droplet.sh` as a package installer. It only forwards to
`install-nginx.sh`, which adds **one** vhost and does not apt-get, UFW, or
touch other sites.

```bash
cd /opt/moonstarplastics && git pull --ff-only origin main
sudo bash /opt/moonstarplastics/deploy/install-nginx.sh
```

### Every later content update

```bash
sudo bash /opt/moonstarplastics/deploy/deploy.sh
```

That pulls `main`, runs `npm ci` + `npm run build`, and copies `out/` to
`/var/www/moonstarplastics.online`. Nginx is not reloaded unless you change the
vhost.
