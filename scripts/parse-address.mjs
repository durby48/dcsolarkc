/**
 * Address parsing for the portfolio aggregator.
 *
 * Split out from fetch-portfolio.mjs so it can be tested without a database
 * connection. Crews type addresses by hand and the formats vary; see the tests
 * in scripts/test-address-parser.mjs for the shapes this must handle.
 */

/** States we work in, spelled out, mapped to their postal abbreviation. */
const STATE_NAMES = { missouri: "MO", kansas: "KS" };
const STATE_ABBRS = new Set(["MO", "KS"]);

/**
 * Pull the city and state out of a job address.
 *
 * Crews enter addresses by hand, so the format varies. All of these parse
 * (examples are invented — never paste a real job address into this repo):
 *
 *   "100 N Example Ave, Kansas City, MO 64151"   comma-separated, abbreviated
 *   "200 NW Sample Drive, Parkville Missouri"    city+state in one segment
 *   "300 NW Test Road Parkville Missouri 64152"  no commas at all
 *
 * Anything that doesn't yield both a city and a known state is reported as
 * unparsed rather than guessed at — a wrong city on a service-area page is
 * worse than a missing one.
 */
export function parseCityState(address) {
  const raw = String(address || "").trim();
  if (!raw) return null;

  // Drop a trailing ZIP so it doesn't get mistaken for part of the state token.
  const noZip = raw.replace(/\s*\b\d{5}(?:-\d{4})?\s*$/, "").trim();

  // Strategy 1: comma-separated, with the state in its own trailing segment.
  const parts = noZip
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  for (let i = parts.length - 1; i >= 1; i--) {
    const state = toState(parts[i]);
    if (!state) continue;
    const city = parts[i - 1];
    if (city && !/^\d/.test(city)) return { city: titleCase(city), state };
  }

  // Strategy 2: the state is the last word or two of the final segment, with
  // the city immediately before it ("... Parkville Missouri").
  const tail = parts[parts.length - 1] ?? "";
  const words = tail.split(/\s+/).filter(Boolean);
  for (const stateWordCount of [2, 1]) {
    if (words.length < stateWordCount + 1) continue;
    const state = toState(words.slice(-stateWordCount).join(" "));
    if (!state) continue;
    // Take the words before the state as the city, stopping at anything that
    // looks like a street component so "NW East Side Drive" isn't a city name.
    const before = words.slice(0, -stateWordCount);
    const cityWords = [];
    for (let i = before.length - 1; i >= 0; i--) {
      const w = before[i];
      if (/^\d/.test(w) || STREET_WORDS.has(w.toLowerCase().replace(/\.$/, "")))
        break;
      cityWords.unshift(w);
      // City names here are at most two words ("Blue Springs", "Grain Valley").
      if (cityWords.length === 2) break;
    }
    if (cityWords.length) return { city: titleCase(cityWords.join(" ")), state };
  }

  return null;
}

/** Street-type and directional words that can never start a city name here. */
const STREET_WORDS = new Set([
  "st", "street", "ave", "avenue", "rd", "road", "dr", "drive", "ln", "lane",
  "blvd", "boulevard", "ct", "court", "cir", "circle", "ter", "terrace", "pl",
  "place", "way", "pkwy", "parkway", "hwy", "highway", "trl", "trail", "n",
  "s", "e", "w", "ne", "nw", "se", "sw", "apt", "unit", "ste", "suite",
]);

/** Normalize "MO", "mo.", "Missouri" -> "MO". Returns null if unrecognized. */
function toState(token) {
  const clean = String(token).trim().replace(/\.$/, "");
  const upper = clean.toUpperCase();
  if (STATE_ABBRS.has(upper)) return upper;
  return STATE_NAMES[clean.toLowerCase()] ?? null;
}

export function titleCase(s) {
  return s
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function citySlug(city) {
  return (
    city
      .toLowerCase()
      // Drop apostrophes rather than turning them into separators, so
      // "Lee's Summit" becomes "lees-summit" and not "lee-s-summit". The
      // roster in lib/portfolio.ts uses the former; a mismatch here would
      // orphan the city's page.
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}
