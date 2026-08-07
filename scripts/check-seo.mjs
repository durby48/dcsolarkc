#!/usr/bin/env node
/**
 * Per-page SEO gate for the built output.
 *
 * Checks every prerendered HTML page for the things that silently break
 * indexing: a missing or duplicated title, a missing meta description, zero or
 * multiple H1s, a missing canonical, a canonical pointing at the wrong host,
 * and missing Open Graph tags.
 *
 *   npm run build && npm run check:seo
 */

import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BUILD = join(ROOT, ".next", "server", "app");
const CANONICAL_HOST = "https://www.dcsolarkc.com";

/**
 * Canonical NAP. Must match lib/site.ts, the Google Business Profile and every
 * directory listing. Every public page carries it in the footer; a page missing
 * it, or a page carrying a differently-formatted phone number, is a local-SEO
 * inconsistency worth failing the build over.
 */
const NAP = { name: "DC Solar KC", phone: "816-274-2415", postalCode: "64086" };

/**
 * Phone formats that are NOT the canonical one. Any hit in visible copy is a
 * drift. `tel:` hrefs are excluded — a digits-only href is correct there, and
 * is how every one of these pages links the number.
 */
const PHONE_VARIANTS = [
  /\(816\)\s?274[-\s]?2415/g,
  /816\.274\.2415/g,
  /816\s274\s2415/g,
  /(?<!tel:)(?<!tel:\+1)\b8162742415\b/g,
  /(?<!tel:)\+1[-\s]?816[-\s]?274[-\s]?2415/g,
];

/** Gated internal tooling — noindex by design, not part of the public site. */
const SKIP = [/^login\b/, /^operations\b/, /^_not-found\b/];

if (!existsSync(BUILD)) {
  console.error("[seo] No build output at .next/server/app — run next build first.");
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (entry.endsWith(".html")) out.push(full);
  }
  return out;
}

const one = (html, re) => {
  const m = html.match(re);
  return m ? m[1] : null;
};
const countAll = (html, re) => (html.match(re) ?? []).length;

const pages = [];
const problems = [];

for (const file of walk(BUILD)) {
  const rel = file.slice(BUILD.length + 1).replace(/\.html$/, "");
  if (SKIP.some((re) => re.test(rel))) continue;

  const html = readFileSync(file, "utf8");
  const route = rel === "index" ? "/" : `/${rel}`;

  const title = one(html, /<title>([^<]*)<\/title>/);
  const description = one(
    html,
    /<meta name="description" content="([^"]*)"/,
  );
  const canonical = one(html, /<link rel="canonical" href="([^"]*)"/);
  const ogTitle = one(html, /<meta property="og:title" content="([^"]*)"/);
  const ogDesc = one(html, /<meta property="og:description" content="([^"]*)"/);
  const ogUrl = one(html, /<meta property="og:url" content="([^"]*)"/);
  const h1s = countAll(html, /<h1[\s>]/g);
  const jsonLd = countAll(html, /application\/ld\+json/g);

  const fail = (msg) => problems.push(`${route}: ${msg}`);

  if (!title) fail("missing <title>");
  if (!description) fail("missing meta description");
  if (!canonical) fail("missing canonical");
  else if (!canonical.startsWith(CANONICAL_HOST))
    fail(`canonical points off-host: ${canonical}`);
  if (h1s !== 1) fail(`expected exactly 1 <h1>, found ${h1s}`);
  if (!ogTitle) fail("missing og:title");
  if (!ogDesc) fail("missing og:description");
  if (!ogUrl) fail("missing og:url");
  if (jsonLd === 0) fail("no structured data");

  // NAP consistency — the footer puts these on every page.
  if (!html.includes(NAP.name)) fail(`missing business name "${NAP.name}"`);
  if (!html.includes(NAP.phone)) fail(`missing canonical phone ${NAP.phone}`);
  if (!html.includes(NAP.postalCode))
    fail(`missing postal code ${NAP.postalCode}`);
  for (const re of PHONE_VARIANTS) {
    const hit = html.match(re);
    if (hit) fail(`non-canonical phone format "${hit[0]}" — use ${NAP.phone}`);
  }

  pages.push({ route, title, description, canonical, h1s, jsonLd });
}

// Duplicate titles and descriptions across pages are the classic symptom of a
// templated page set that Google will collapse into one result.
const dupe = (key) => {
  const seen = new Map();
  for (const p of pages) {
    const v = p[key];
    if (!v) continue;
    seen.set(v, [...(seen.get(v) ?? []), p.route]);
  }
  for (const [value, routes] of seen) {
    if (routes.length > 1)
      problems.push(
        `duplicate ${key} across ${routes.join(", ")}: ${JSON.stringify(value.slice(0, 70))}`,
      );
  }
};
dupe("title");
dupe("description");

console.log(`[seo] Checked ${pages.length} prerendered pages.`);
for (const p of pages.sort((a, b) => a.route.localeCompare(b.route))) {
  console.log(
    `  ${p.h1s === 1 ? "ok" : "!!"}  ${p.route.padEnd(46)} ${p.jsonLd} schema  ${JSON.stringify((p.title ?? "").slice(0, 52))}`,
  );
}

if (problems.length) {
  console.error(`\n[seo] ${problems.length} problem(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(
  "\n[seo] All pages have a unique title and description, one h1, a canonical, " +
    "OG tags, structured data and consistent NAP.",
);
