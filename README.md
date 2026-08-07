# DC Solar KC

Marketing site + quote lead capture for **DC Solar KC** ([dcsolarkc.com](https://dcsolarkc.com)) — residential & commercial solar installation, plus solar **removals and reinstalls for roofing and insurance claims** across the Kansas City metro.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase**. Deployed on **Vercel**. Domain hosted at **Squarespace**.

---

## Tech Stack

| Layer      | Tool                       |
| ---------- | -------------------------- |
| Framework  | Next.js 14 (App Router)    |
| Language   | TypeScript                 |
| Styling    | Tailwind CSS               |
| Backend/DB | Supabase (Postgres)        |
| Email      | Resend (optional)          |
| Hosting    | Vercel                     |
| Domain     | dcsolarkc.com (Squarespace)|

## Project Structure

```
app/                 App Router pages, layout, API routes, sitemap/robots
  api/quote/         POST endpoint that saves quote requests to Supabase
  services/          Service index + one page per service
  solar-panel-removal/[city]/   Service-area (city) pages
  service-areas/     Index of every city we serve
  completed-projects/ City-level portfolio aggregates
  blog/              Blog index, posts, tag pages, RSS, per-post OG images
components/          UI sections (Header, Hero, Services, QuoteForm, etc.)
content/blog/        Blog posts as MDX files — add a file to publish
data/portfolio.json  Generated city aggregates (do not hand-edit)
lib/                 Site config, SEO helpers, content sources, Supabase clients
  seo.ts             pageMetadata() / breadcrumbSchema() — every page uses these
  services.ts        Service definitions (source of truth for routes + sitemap)
  portfolio.ts       City roster + merged completed-work counts
  city-notes.ts      Researched local content, one entry per city
  blog.ts            MDX frontmatter reader
  supabase/          Browser + server Supabase clients
scripts/             Build-time data fetch + pre-ship privacy and SEO gates
public/              logo.png (official KC skyline mark) + icon.svg
styles/              Global Tailwind styles + brand tokens
types/               Database + quote types
```

## Content workflows

### Publishing a blog post

Add an MDX file to `content/blog/`. That's the whole workflow — the index, tag
pages, RSS feed, OG image and sitemap all pick it up automatically.

```markdown
---
title: "Your post title"
description: "One sentence — used in search results and link previews."
date: 2026-08-07
tags: [removal-reinstall, roofing]
author: Devon Durbin
draft: false          # true keeps it out of the build entirely
---

Body copy in Markdown.
```

### Adding a service or a city

Services live in `lib/services.ts`. Cities live in `SERVICE_AREA_CITIES` in
`lib/portfolio.ts` — that list is the canonical roster and is deliberately
independent of the job data, so a page never disappears because a job changed
stage. Completed-work counts merge in from `data/portfolio.json`.

A new city also needs an entry in `lib/city-notes.ts`, or **the build fails**.
That is intentional: 29 pages differing only by place name is the doorway-page
pattern search engines discount, so every city has to say something true and
specific about itself. Research it — median housing age, the electric utility
and its net metering terms, terrain, HOA and historic-district constraints — and
leave out anything you can't verify. A wrong permit rule is worse than a shorter
paragraph.

### Refreshing the portfolio numbers

`scripts/fetch-portfolio.mjs` runs automatically before every build (`prebuild`).
It queries completed jobs, reduces them to per-city counts, and writes
`data/portfolio.json`. Run it by hand with `npm run portfolio`.

It needs `SUPABASE_URL` (or `NEXT_PUBLIC_SUPABASE_URL`) and
`SUPABASE_SERVICE_ROLE_KEY` in the environment. Without them it leaves the
committed JSON alone and exits cleanly, so a build without secrets gets slightly
stale counts rather than a failure.

> **Privacy — non-negotiable.** Job records contain customer names and the street
> addresses of private homes. Only city, state, project count and panel count may
> reach `data/portfolio.json` or any public page. The aggregator enforces this on
> write; `npm run check:privacy` re-checks the built output.

## Pre-ship checks

```bash
npm run build && npm run check
```

- `test:parser` — the job-address parser. It was once silently wrong and dropped
  two completed jobs out of the portfolio, so it has tests now. Fixtures are
  invented addresses; never paste a real one in.
- `check:privacy` — scans the build output **and the committed source** for
  street addresses, internal job numbers and dollar values. Source is included
  because a real address once reached a doc comment while code was being moved,
  and a build-only scan would have let it into a public repo.
- `check:seo` — every prerendered page needs a unique title and description,
  exactly one `<h1>`, a canonical on the `www` host, OG tags, structured data
  and a NAP matching `lib/site.ts`.

### Canonicals

The root layout deliberately sets **no** `alternates.canonical`. Metadata on the
root layout is inherited by every route, so a canonical there would make each
page declare itself a duplicate of the homepage and drop out of the index. Every
page sets its own canonical through `pageMetadata()` in `lib/seo.ts` — use it for
any new route.

The site serves at `www.dcsolarkc.com` (the apex 308s to it), so `siteConfig.url`
carries the `www` host and canonicals, OG urls and the sitemap all agree on it.

## Getting Started (Local Dev)

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase keys
npm run dev                  # http://localhost:3000
```

| Variable                        | Required | Description                                              |
| ------------------------------- | -------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Yes      | Supabase project URL (Settings → API)                    |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes      | Supabase anon/public key (Settings → API)                |
| `SUPABASE_SERVICE_ROLE_KEY`     | Optional | Service role key for trusted server inserts (server-only)|
| `RESEND_API_KEY`                | Optional | Enables email notifications on new quote requests        |
| `NOTIFICATION_TO`               | Optional | Where to send notifications (defaults to site email)     |
| `NOTIFICATION_FROM`             | Optional | Verified Resend sender on your domain                    |

## Supabase Setup

Run this in the Supabase **SQL Editor** to create the `quote_requests` table and an
insert-only public policy:

```sql
create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  address text,
  service_type text,
  property_type text,
  is_insurance_claim boolean not null default false,
  message text,
  status text not null default 'new'
);

alter table public.quote_requests enable row level security;

-- Allow anonymous + authenticated visitors to submit a quote request.
create policy "Allow public inserts"
  on public.quote_requests
  for insert
  to anon, authenticated
  with check (true);

-- Reads are NOT public. Only the service role (server) / dashboard can read.
```

Review incoming leads in **Table Editor → `quote_requests`**.

## Deployment (Vercel)

1. Push this folder to its GitHub repo.
2. In [Vercel](https://vercel.com), **Import** the GitHub repository.
3. Add the environment variables under **Project → Settings → Environment Variables**.
4. Deploy. Vercel auto-detects Next.js — no extra config needed.

### GitHub deploy key

A read/write SSH **deploy key** was generated for this repo:

- Public key: `public/../deploy_key_dcsolar.pub` (in the `website/` folder)
- Private key: `deploy_key_dcsolar` (in the `website/` folder) — **never commit this** (it is gitignored)

To add it to GitHub: **Repo → Settings → Deploy keys → Add deploy key**, paste the
contents of `deploy_key_dcsolar.pub`, and check **Allow write access** if you want to
push with it. Then configure git to use it:

```bash
git remote set-url origin git@github.com:<owner>/<repo>.git
# point SSH at the key (e.g. via ~/.ssh/config Host entry using IdentityFile)
```

### Connecting the domain (Squarespace)

1. In Vercel: **Project → Settings → Domains → Add** `dcsolarkc.com` (and `www.dcsolarkc.com`).
2. In Squarespace **Domains → DNS Settings** for `dcsolarkc.com`, add the records Vercel shows:
   - An `A` record for `@` → Vercel's IP (`76.76.21.21`), **or** the apex record Vercel provides.
   - A `CNAME` record for `www` → `cname.vercel-dns.com`.
3. Wait for DNS to propagate; Vercel issues SSL automatically.

## Branding

Logo: `public/logo.png` — the official DC Solar KC Kansas City–skyline wordmark
(black art on a transparent background; auto-inverted to white on dark sections via
`components/Logo.tsx`). `public/logo-original.png` keeps the untouched source.

| Token      | Hex       | Use                              |
| ---------- | --------- | -------------------------------- |
| Cream      | `#FFF3E6` | Page background                  |
| Tan        | `#ECD9BE` | Header + alternating sections    |
| Tan Deep   | `#D9BF98` | Footer surface                   |
| Sky        | `#9FD6F2` | Hero/contact pastel-blue surface |
| Sky Soft   | `#DCEFFB` | Soft blue section background      |
| Ocean      | `#5AA8CF` | Links / secondary accents        |
| Sun        | `#FFB066` | Primary CTA / accents            |
| Sun Light  | `#FFD3A6` | Soft highlights                  |
| Ink        | `#3D352E` | Text + dark icon tiles (warm brown) |

## Notes

- Contact details live in `lib/site.ts`.
- All copy is original to DC Solar KC. The homepage service cards live in
  `components/Services.tsx`; the standalone service pages live in `lib/services.ts`.
- No pricing is published on the site (quote-based). Add a Pricing section later if desired.
- This repo also hosts the gated internal ops client (`/operations`, `/login`,
  `/api/*`), protected by `middleware.ts`. It is `noindex`/disallowed and kept out
  of the sitemap. Marketing work should leave those routes alone.
