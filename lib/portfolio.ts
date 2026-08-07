import portfolio from "@/data/portfolio.json";

export type CityStats = {
  city: string;
  state: string;
  slug: string;
  projects: number;
  panels: number;
};

export type ServedCity = CityStats & {
  /** False for markets we work in but haven't completed a job in yet. */
  hasCompletedWork: boolean;
};

/**
 * The canonical roster of cities that get a service-area page.
 *
 * This is an editorial list, deliberately independent of the job data. Every
 * city we serve belongs here — including ones with completed work, which get
 * their counts merged in from data/portfolio.json.
 *
 * Why the duplication: if the roster were derived from completed jobs alone, a
 * city's page would appear and disappear as its jobs change stage. Osawatomie
 * did exactly that — it had a completed job on 2026-08-06 and none the next
 * day, which silently deleted a live URL. Pages that 404 after being indexed
 * are worse than pages that never existed, so the roster stays stable and only
 * the numbers move.
 *
 * Ordered roughly by distance from Lee's Summit, because `nearbyCities()` reads
 * this order when suggesting other areas — the top of the list should be the
 * places a Lee's Summit crew reaches soonest.
 */
const SERVICE_AREA_CITIES: Array<{ city: string; state: string; slug: string }> = [
  // Jackson County and the immediate eastern metro — closest to base.
  { city: "Lee's Summit", state: "MO", slug: "lees-summit" },
  { city: "Greenwood", state: "MO", slug: "greenwood" },
  { city: "Raytown", state: "MO", slug: "raytown" },
  { city: "Blue Springs", state: "MO", slug: "blue-springs" },
  { city: "Independence", state: "MO", slug: "independence" },
  { city: "Grain Valley", state: "MO", slug: "grain-valley" },
  { city: "Grandview", state: "MO", slug: "grandview" },
  { city: "Raymore", state: "MO", slug: "raymore" },
  { city: "Belton", state: "MO", slug: "belton" },
  { city: "Pleasant Hill", state: "MO", slug: "pleasant-hill" },
  { city: "Buckner", state: "MO", slug: "buckner" },
  { city: "Oak Grove", state: "MO", slug: "oak-grove" },
  { city: "Liberty", state: "MO", slug: "liberty" },
  { city: "Parkville", state: "MO", slug: "parkville" },
  { city: "Trimble", state: "MO", slug: "trimble" },
  // Missouri cities with completed work — counts merge in from the job data.
  { city: "Kansas City", state: "MO", slug: "kansas-city" },
  { city: "Gladstone", state: "MO", slug: "gladstone" },
  { city: "Harrisonville", state: "MO", slug: "harrisonville" },
  // Johnson County, Kansas — across the state line, still metro.
  { city: "Leawood", state: "KS", slug: "leawood" },
  { city: "Overland Park", state: "KS", slug: "overland-park" },
  { city: "Lenexa", state: "KS", slug: "lenexa" },
  { city: "Olathe", state: "KS", slug: "olathe" },
  { city: "Eudora", state: "KS", slug: "eudora" },
  { city: "Leavenworth", state: "KS", slug: "leavenworth" },
  // Outlying Kansas markets we travel for.
  { city: "Lawrence", state: "KS", slug: "lawrence" },
  { city: "Osawatomie", state: "KS", slug: "osawatomie" },
  { city: "Salina", state: "KS", slug: "salina" },
  { city: "Wichita", state: "KS", slug: "wichita" },
  { city: "Oberlin", state: "KS", slug: "oberlin" },
];

export const portfolioTotals = portfolio.totals as {
  projects: number;
  panels: number;
};

export const portfolioGeneratedAt = portfolio.generatedAt as string;

/**
 * How many completed jobs had an address the aggregator couldn't resolve to a
 * city. Their panels are missing from the totals above. The job numbers stay
 * out of this repo on purpose — run `npm run portfolio` to see which ones.
 */
export const unparsedCount = portfolio.unparsedCount as number;

/** Cities with at least one completed project, ranked by panels installed. */
export const completedCities: CityStats[] = portfolio.cities as CityStats[];

/**
 * Every city that gets a service-area page: those with completed work first,
 * then target markets. A city that appears in both lists is only listed once,
 * with its real counts.
 */
export const servedCities: ServedCity[] = [
  // Completed-work cities lead, ranked by panels installed — they have proof
  // behind them. The rest of the roster follows in editorial order.
  ...completedCities.map((c) => ({ ...c, hasCompletedWork: true })),
  ...SERVICE_AREA_CITIES.filter(
    (t) => !completedCities.some((c) => c.slug === t.slug),
  ).map((t) => ({ ...t, projects: 0, panels: 0, hasCompletedWork: false })),
];

// A city with completed work that isn't on the roster would get a page today
// and lose it the moment its job data changes. Catch that at build time.
const rosterSlugs = new Set(SERVICE_AREA_CITIES.map((c) => c.slug));
for (const city of completedCities) {
  if (!rosterSlugs.has(city.slug)) {
    throw new Error(
      `${city.city}, ${city.state} has completed work but is not in ` +
        `SERVICE_AREA_CITIES. Add it, or its page disappears when the job data ` +
        `changes — see the note on that list.`,
    );
  }
}

// Two cities sharing a slug would collapse into one route and drop a page
// silently. Fail the build instead — this is cheap to catch and confusing to
// diagnose later.
const seenSlugs = new Set<string>();
for (const city of servedCities) {
  if (seenSlugs.has(city.slug)) {
    throw new Error(
      `Duplicate service-area slug "${city.slug}" (${city.city}, ${city.state}). ` +
        `Slugs must be unique — disambiguate with the state, e.g. "${city.slug}-${city.state.toLowerCase()}".`,
    );
  }
  seenSlugs.add(city.slug);
}

/**
 * URL for a service-area page.
 *
 * The handoff's example was the flat `/solar-panel-removal-kansas-city`. Next's
 * router has no partial dynamic segment — a folder must be `[city]`, not
 * `solar-panel-removal-[city]` — so the keyword lives in its own segment
 * instead. Same words, same intent, without a root-level catch-all that would
 * shadow every other route.
 */
export function cityPath(slug: string): string {
  return `/solar-panel-removal/${slug}`;
}

export function getCity(slug: string): ServedCity | undefined {
  return servedCities.find((c) => c.slug === slug);
}

/** Other cities in the same state, for internal linking between area pages. */
export function nearbyCities(slug: string, limit = 6): ServedCity[] {
  const city = getCity(slug);
  if (!city) return [];
  const sameState = servedCities.filter(
    (c) => c.slug !== slug && c.state === city.state,
  );
  const otherState = servedCities.filter(
    (c) => c.slug !== slug && c.state !== city.state,
  );
  return [...sameState, ...otherState].slice(0, limit);
}
