#!/usr/bin/env node
/**
 * Privacy gate for the built output.
 *
 * The job records behind the portfolio contain customer names and street
 * addresses of private homes. This script scans everything `next build` emits
 * for patterns that indicate one leaked through, and exits non-zero if it finds
 * any. Run it after a build, before shipping.
 *
 *   npm run build && npm run check:privacy
 *
 * It is a backstop, not the primary control — the primary control is that
 * scripts/fetch-portfolio.mjs never writes anything but city aggregates.
 */

import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BUILD = join(ROOT, ".next", "server", "app");
const TEXT_EXT = new Set([".html", ".json", ".body", ".txt", ".xml", ".rsc", ""]);

/**
 * Source trees scanned in addition to the build output.
 *
 * A real job address once reached a doc comment in scripts/ while a function
 * was being moved between files. It never rendered, so a build-output-only scan
 * would have passed it straight into a public repo. Committed source is just as
 * public as the rendered page.
 */
const SOURCE_DIRS = ["app", "lib", "components", "content", "scripts", "data"];
const SOURCE_EXT = new Set([
  ".ts", ".tsx", ".js", ".jsx", ".mjs", ".json", ".mdx", ".md", ".css",
]);

/**
 * Source paths exempt from the scan, each for a stated reason. Keep this list
 * short — every entry is a place a real address could hide unnoticed.
 *
 * The public marketing surface (app pages, lib, components, content, data) is
 * never exempt.
 */
const SOURCE_EXEMPT = [
  // Contains the detection patterns themselves.
  "scripts/check-privacy.mjs",
  // Documents the address formats the parser accepts; examples are invented.
  "scripts/parse-address.mjs",
  // Synthetic fixtures only — the file says so, loudly.
  "scripts/test-address-parser.mjs",
  // Gated ops backend. Job numbers and addresses are its data domain; it holds
  // format documentation, not customer records. Not indexed, not public.
  "app/api/",
];

if (!existsSync(BUILD)) {
  console.error("[privacy] No build output at .next/server/app — run next build first.");
  process.exit(1);
}

const CHECKS = [
  {
    name: "street address",
    // "1234 N Merrimac Ave", "1400 SW Market Street" — number, optional one- or
    // two-letter directional, street name, suffix.
    re: /\b\d{3,6}\s+(?:[NSEW]{1,2}\.?\s+)?[A-Z][A-Za-z]{2,}(?:\s+[A-Z][A-Za-z]+)?\s+(?:St|Street|Ave|Avenue|Rd|Road|Dr|Drive|Ln|Lane|Blvd|Boulevard|Ct|Court|Cir|Circle|Ter|Terrace|Pl|Place|Way|Pkwy|Parkway|Hwy|Highway)\b\.?/g,
  },
  {
    name: "internal job number",
    re: /\bDC-\d{5}\b/g,
  },
  {
    name: "dollar value",
    // A concrete money figure — the site quotes no prices and publishes no job
    // values. Requires comma grouping, cents, or 3+ digits so that React's
    // streaming payload markers ("$6", "$12") don't trip it.
    re: /\$\s?(?:\d{1,3}(?:,\d{3})+(?:\.\d{2})?|\d+\.\d{2}|\d{3,})\b/g,
  },
];

/** Strings that legitimately look like a hit. Keep this list short and justified. */
const ALLOWED = [
  // Nothing yet. Add with a comment explaining why it is not customer data.
];

function walk(dir, exts) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry.startsWith(".")) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walk(full, exts));
    else if (exts.has(extname(entry))) out.push(full);
  }
  return out;
}

const targets = [
  ...walk(BUILD, TEXT_EXT),
  ...SOURCE_DIRS.filter((d) => existsSync(join(ROOT, d)))
    .flatMap((d) => walk(join(ROOT, d), SOURCE_EXT))
    .filter((f) => {
      const rel = f.slice(ROOT.length + 1);
      return !SOURCE_EXEMPT.some((e) => rel === e || rel.startsWith(e));
    }),
];

const findings = [];

for (const file of targets) {
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  for (const check of CHECKS) {
    for (const match of text.matchAll(check.re)) {
      if (ALLOWED.includes(match[0])) continue;
      findings.push({
        file: file.slice(ROOT.length + 1),
        kind: check.name,
        value: match[0],
      });
    }
  }
}

if (findings.length === 0) {
  console.log(
    `[privacy] Clean — scanned ${targets.length} build and source files; no ` +
      `street addresses, job numbers or dollar values found.`,
  );
  process.exit(0);
}

console.error(`[privacy] ${findings.length} potential leak(s):\n`);
for (const f of findings.slice(0, 40)) {
  console.error(`  ${f.kind.padEnd(20)} ${JSON.stringify(f.value)}  —  ${f.file}`);
}
if (findings.length > 40) {
  console.error(`  ... and ${findings.length - 40} more`);
}
console.error(
  "\nIf a hit is a false positive, add it to ALLOWED in scripts/check-privacy.mjs with a comment.",
);
process.exit(1);
