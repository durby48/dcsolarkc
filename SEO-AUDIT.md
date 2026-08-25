# SEO Audit — dcsolarkc.com

**Audited:** 2026-08-18 · **Scope:** public marketing site only (`/`).
The auth-gated `/operations` console, `middleware.ts`, `lib/supabase*`, and the
login flow were deliberately left untouched.

**Site shape:** a single-page marketing site. `/` is the only public, indexable
route; `/login` and `/operations` are `noindex, nofollow` and gated. This is
worth stating up front because it changes what "good SEO" means here — most
per-route metadata findings collapse into one page, and the main growth lever
is not more pages but the Google Business Profile (see *Owner to-do*).

---

## Verified business information (NAP)

Sourced from `lib/site.ts` — **do not change these without changing the Google
Business Profile to match.** Inconsistent NAP across the web is one of the few
things that measurably suppresses local rankings.

| Field | Value | Source |
| --- | --- | --- |
| Business name | DC Solar KC | `lib/site.ts` |
| Legal name | DC Solar LLC | `lib/site.ts` |
| Phone | 816-274-2415 | `lib/site.ts` |
| Email | devon@dcsolarkc.com | `lib/site.ts` |
| Owner | Devon Durbin | `lib/site.ts` |
| City | Lee's Summit, MO | `lib/site.ts` |
| Street address | **not in repo — TODO(owner)** | — |
| Hours | **not in repo — TODO(owner)** | — |

The name, phone, and email render identically everywhere on the page (header,
contact block, footer, JSON-LD) because every one of them reads from
`siteConfig`. No hard-coded duplicates exist. **This is already correct — keep
it that way by never typing the phone number as a literal in a component.**

---

## Top 10 issues found (ranked by impact)

| # | Issue | Severity | Status |
| --- | --- | --- | --- |
| 1 | **No `og:image` / `twitter:image` at all.** `twitter:card` was set to `summary_large_image` with no image, so every share on Facebook/LinkedIn/iMessage/X rendered as a bare grey box. Highest-impact fix per unit of effort on the whole site. | High | **Fixed** |
| 2 | **Canonical URL set on the root layout.** Next.js metadata is inherited, so `alternates.canonical = "https://dcsolarkc.com"` in `app/layout.tsx` stamped the *homepage* canonical onto `/login` and `/operations`, declaring them duplicates of the homepage. | High | **Fixed** |
| 3 | **No FAQPage structured data** despite six genuine, well-written Q&As on the page — a free shot at expanded SERP real estate that was simply not marked up. | High | **Fixed** |
| 4 | **`areaServed` was a single free-text string** (`"Serving the greater Kansas City metro…"`). Search engines cannot resolve prose into places; the metro suburbs the business actually serves appeared nowhere on the site. | High | **Fixed** |
| 5 | **No `Service` structured data** for the two core services, and no `@id` linking, so the JSON-LD was one isolated blob rather than a connected entity graph. | Medium-High | **Fixed** |
| 6 | **Meta description was 223 characters** — truncated mid-sentence in results. | Medium | **Fixed** |
| 7 | **`/login` and `/api/` were crawlable** in `robots.txt` (only `/operations` and `/ops-client` were disallowed). | Medium | **Fixed** |
| 8 | **`sameAs` social profiles were placeholder domain roots** (`https://facebook.com/`). Emitting these would point entity-matching at Facebook's homepage. | Medium | **Fixed** (filtered; real URLs still owner TODO) |
| 9 | **Decorative SVG icons had no `aria-hidden`** — ~40 unlabelled graphics announced to screen readers. Accessibility, and an indirect quality signal. | Low-Medium | **Fixed** |
| 10 | **Footer used `<h3>` with no preceding `<h2>`** inside the `contentinfo` landmark, a small hierarchy break. | Low | **Fixed** |

---

## Detailed findings

### Metadata per route

| Route | Title | Description | Canonical | Indexable |
| --- | --- | --- | --- | --- |
| `/` | 60 chars, unique | 155 chars, unique | `/` ✅ | yes |
| `/login` | "Sign in \| DC Solar KC" | none (correct) | none ✅ | `noindex, nofollow` ✅ |
| `/operations` | "Operations \| DC Solar KC" | none (correct) | none ✅ | `noindex, nofollow` ✅ |

Title template (`%s | DC Solar KC`) was already configured correctly in the root
layout, as was `metadataBase` — which is what makes OG image URLs resolve to
absolute URLs. Both were **already right before this audit** and were left alone.

### Open Graph / Twitter

Now complete: `og:title`, `og:description`, `og:url`, `og:site_name`, `og:type`,
`og:locale`, `og:image` (1200x630 PNG, with `:width`, `:height`, `:alt`,
`:type`), and the matching `twitter:*` tags.

One Next.js gotcha worth recording: **`openGraph` in a page's metadata replaces
the layout's object outright — it does not deep-merge.** Setting `openGraph` on
`app/page.tsx` silently dropped `og:locale` until it was repeated there. Any
future page that sets `openGraph` must repeat `locale` and `siteName`.

### robots.txt & sitemap.xml

Both were already generated correctly via `app/robots.ts` and `app/sitemap.ts`
(the Next.js file conventions) rather than hand-written static files — good.
`robots.ts` disallow list was widened to `/operations`, `/ops-client`,
`/login`, `/api/`.

`sitemap.ts` lists the single public URL. **This is correct for a one-page
site** — the new "Areas we serve" block is a `#service-area` anchor on `/`, not
a route, and fragment URLs must never be listed in a sitemap. If separate
city/service pages are ever added, they must be appended there.

### Structured data

Replaced the inline blob in `app/page.tsx` with `components/StructuredData.tsx`,
emitting a single connected `@graph`:

- **LocalBusiness** — typed `["SolarInstallationBusiness",
  "HomeAndConstructionBusiness", "LocalBusiness"]` (most specific first;
  `SolarInstallationBusiness` is the exact schema.org type for this trade),
  with name, legal name, phone, email, logo, founder, price range, address, and
  a **12-city `areaServed` list**.
- **Service** x2 — "Solar Panel Installation" and "Solar Panel Removal and
  Reinstallation", each referencing the business by `@id` as `provider`.
- **WebSite** — with the business as `publisher`.
- **FAQPage** — all six Q&As, generated *from the same array the page renders*
  (`faqs` is now exported from `components/Faqs.tsx`). Google penalises FAQ
  markup whose answers aren't visible, so deriving it is the only safe way.

**BreadcrumbList was deliberately omitted.** On a single-page site the trail
would be one item long ("Home"), which adds markup and no information. Add it
if and when real sub-pages exist.

### Heading hierarchy

Verified against the rendered HTML: **exactly one `<h1>`** ("Go Solar with
Kansas City's Solar Pros"), nine `<h2>` section headings, fourteen `<h3>` card
titles. No levels skipped.

### Images & Core Web Vitals hygiene

This site is in unusually good shape here, and most of it predates the audit:

- The only raster image is the logo, and it already goes through `next/image`
  with explicit `width`/`height` (no layout shift) and `priority` on the
  header instance. Every other visual is inline SVG or a CSS gradient.
- Fonts use `next/font/google` (Inter + Sora) with `display: "swap"` and
  self-hosting — no render-blocking third-party font request.
- Shared First Load JS is **87.3 kB**, which is close to the practical floor
  for an App Router site. Only `Header` and `QuoteForm` are client components;
  every other section is a server component.
- No analytics, tag manager, chat widget, or third-party script — nothing to
  trim.

All logo instances have descriptive `alt` text; no image is missing `alt`.

### Internal linking & service-area coverage

**This was the real content gap.** Before the audit, the site named "Kansas
City" and "Lee's Summit" and nothing else — none of the metro suburbs the
business serves appeared anywhere, in copy or in markup.

Added a concise `ServiceAreas` section (`#service-area`) listing 12 cities
split by state, plus a footer link to it. It reuses the existing section
classes (`sky-bg`, `container-px`, `eyebrow`, `section-heading`, `card`) so the
visual design is unchanged.

Deliberately **not** done: doorway pages ("Solar Installation in Olathe KS",
etc.). Thin, near-duplicate city pages are explicitly against Google's spam
policies and are a well-documented way to earn a manual action. If the business
later wants city-level pages, each needs genuinely unique content — local
project photos, a named customer, real permitting details for that
jurisdiction — and they should be added a few at a time.

---

## Baseline to capture (owner)

**Do this before judging any results.** None of these numbers can be
back-filled later — Search Console in particular only starts collecting from
the day the property is verified. Record them, then re-check in 30 and 90 days.

| # | Metric | Where |
| --- | --- | --- |
| 1 | **Search Console property + verification** — then record impressions, clicks, average CTR, average position (last 28 days) | https://search.google.com/search-console |
| 2 | **Submit the sitemap** `https://dcsolarkc.com/sitemap.xml` and record the indexed-page count | Search Console → Indexing → Sitemaps |
| 3 | **PageSpeed Insights** — mobile *and* desktop scores plus LCP / CLS / INP for `/` | https://pagespeed.web.dev/analysis?url=https://dcsolarkc.com |
| 4 | **GBP Insights (last 28 days)** — profile views, calls, direction requests, website clicks | https://business.google.com/ → Performance |
| 5 | **Review count + average rating** | Google Business Profile dashboard |
| 6 | **Rich Results Test** — confirm LocalBusiness, Service, and FAQPage all parse | https://search.google.com/test/rich-results?url=https://dcsolarkc.com |
| 7 | **Social card preview** — confirm the new OG image renders | https://www.opengraph.xyz/url/https%3A%2F%2Fdcsolarkc.com |
| 8 | **Bing Webmaster Tools** — verify + submit sitemap (small effort, non-zero KC traffic) | https://www.bing.com/webmasters |

---

## Owner to-do (TODO markers left in the code)

Each is marked `TODO(owner)` in the source. Nothing here was invented — where a
real value was unknown, the field is omitted from the markup rather than
guessed, because publishing a wrong address or wrong hours is worse for local
SEO than publishing none.

1. **`lib/site.ts` → `social`** — replace the placeholder `https://facebook.com/`
   and `https://instagram.com/` with real profile URLs, and add the Google
   Business Profile share URL. Placeholders are auto-filtered out of `sameAs`,
   so nothing breaks until they're filled in — they just do nothing.
2. **`lib/site.ts` → `streetAddress` / `postalCode`** — currently `null`. Fill
   in only if DC Solar LLC publicly lists a business address on its GBP. For a
   service-area business that hides its address, **leave these `null`** — that
   is the correct configuration, not a gap.
3. **`components/StructuredData.tsx`** — add `geo` (lat/long) and
   `openingHoursSpecification` once confirmed. These must match the GBP
   exactly. Do not guess hours.
4. **`lib/site.ts` → `reviewUrl`** — currently a Google *search* URL, not a
   review link. Replace with the real "write a review" short link from the GBP
   dashboard; it is used in customer emails and is the single highest-leverage
   item on this list.

### Highest-value work that is not code

For a local service business, the site is roughly a third of the picture. In
rough order of expected return:

1. **Google Business Profile completeness** — correct categories (primary:
   *Solar energy contractor*), service list, service-area cities, real photos
   of completed jobs, hours. This drives the map pack, which is where most
   "solar company near me" clicks go.
2. **Review velocity** — a steady trickle of reviews beats a burst. Use the
   `reviewUrl` fix above in the post-job email that already exists.
3. **Local citations** — consistent NAP on Bing Places, Apple Business Connect,
   Yelp, Angi, and the BBB. Use the exact strings from the NAP table above.
4. **Project photos on the site** — the removal-and-reinstall specialty is the
   genuine differentiator and currently has zero visual proof. Real before/after
   photos would help conversion more than any further metadata work.

---

## Files changed

| File | Change |
| --- | --- |
| `app/layout.tsx` | Better default title; added `applicationName`, `formatDetection`; **removed the inherited canonical**; OG/Twitter titles aligned |
| `app/page.tsx` | Added page-level metadata (title, 155-char description, canonical, OG/Twitter); swapped inline JSON-LD for `<StructuredData />`; added `<ServiceAreas />` |
| `app/opengraph-image.tsx` | **New** — 1200x630 branded social card via `next/og` (bundled with Next; no new dependency) |
| `app/robots.ts` | Disallow widened to `/login` and `/api/` |
| `components/StructuredData.tsx` | **New** — `@graph` with LocalBusiness + 2 Services + WebSite + FAQPage |
| `components/ServiceAreas.tsx` | **New** — "Areas we serve" section, reusing existing design classes |
| `components/Faqs.tsx` | Exported `faqs` so the FAQPage markup derives from the rendered copy |
| `components/Footer.tsx` | `h3` → `h2`; added "Areas We Serve" link |
| `components/icons.tsx` | `aria-hidden` + `focusable="false"` on all decorative icons |
| `lib/site.ts` | Split address fields; added `serviceAreas` / `allServiceAreas`; documented social placeholders |

**Not touched:** `middleware.ts`, `lib/supabase*`, `app/operations/*`,
`app/login/*`, `app/api/*`, `package.json`, `tailwind.config.ts`,
`styles/globals.css`.

## Verification

```bash
npx next build          # passes, no warnings
npx next lint           # "No ESLint warnings or errors" (same as baseline)
npx next start -p 3000
```

Then check: `/` (view-source for the `application/ld+json` block),
`/robots.txt`, `/sitemap.xml`, and `/opengraph-image` (should return a
1200x630 PNG). Paste the page source into
https://search.google.com/test/rich-results to confirm the entity graph parses.

### Build note

`app/opengraph-image.tsx` sets `export const runtime = "edge"`. This is the
normal choice for OG images, but it is also **required here**: the Node build of
the bundled `@vercel/og` throws `TypeError: Invalid URL` from `fileURLToPath`
when prerendering on Windows. If that route is ever switched back to the Node
runtime, `next build` will fail on a Windows machine.
