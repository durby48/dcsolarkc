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
 * Markets we serve but have no completed job in yet. These get a page with no
 * counts — an honest "we work here", not a fabricated record. When a job in one
 * of these completes, the aggregator picks it up automatically and the counts
 * appear; the entry here is then redundant but harmless.
 *
 * Ordered roughly by distance from Lee's Summit, because `nearbyCities()` reads
 * this order when suggesting other areas — the top of the list should be the
 * places a Lee's Summit crew reaches soonest.
 */
const TARGET_CITIES: Array<{ city: string; state: string; slug: string }> = [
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
  { city: "Trimble", state: "MO", slug: "trimble" },
  // Johnson County, Kansas — across the state line, still metro.
  { city: "Leawood", state: "KS", slug: "leawood" },
  { city: "Overland Park", state: "KS", slug: "overland-park" },
  { city: "Lenexa", state: "KS", slug: "lenexa" },
  { city: "Olathe", state: "KS", slug: "olathe" },
  { city: "Eudora", state: "KS", slug: "eudora" },
  { city: "Leavenworth", state: "KS", slug: "leavenworth" },
  // Outlying Kansas markets we travel for.
  { city: "Oberlin", state: "KS", slug: "oberlin" },
];

export const portfolioTotals = portfolio.totals as {
  projects: number;
  panels: number;
};

export const portfolioGeneratedAt = portfolio.generatedAt as string;

/** Completed jobs whose address had no parseable city — see handoff §6. */
export const unparsedJobNumbers = portfolio.unparsedJobNumbers as string[];

/** Cities with at least one completed project, ranked by panels installed. */
export const completedCities: CityStats[] = portfolio.cities as CityStats[];

/**
 * Every city that gets a service-area page: those with completed work first,
 * then target markets. A city that appears in both lists is only listed once,
 * with its real counts.
 */
export const servedCities: ServedCity[] = [
  ...completedCities.map((c) => ({ ...c, hasCompletedWork: true })),
  ...TARGET_CITIES.filter(
    (t) => !completedCities.some((c) => c.slug === t.slug),
  ).map((t) => ({ ...t, projects: 0, panels: 0, hasCompletedWork: false })),
];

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
