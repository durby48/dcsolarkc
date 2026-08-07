/**
 * Genuinely local context for each service-area page.
 *
 * These exist so the city pages aren't 29 copies of one template with the name
 * swapped. Search engines discount that pattern, and rightly — a page that
 * tells a Raytown homeowner nothing a Wichita homeowner wouldn't read is not
 * worth ranking.
 *
 * EVERY CLAIM HERE MUST BE TRUE. Facts were researched 2026-08-07 from the
 * sources noted below. When something couldn't be verified it was left out
 * rather than guessed at — an invented permit rule or a wrong utility name is
 * worse than a shorter paragraph.
 *
 * Sources:
 *  - Median year housing built: US Census ACS, via public demographic summaries.
 *  - Independence Power & Light net metering: independencemo.gov Schedule NM-1.
 *  - Harrisonville municipal utility: ci.harrisonville.mo.us + MPUA.
 *  - Osawatomie municipal utility: osawatomieks.org + city code, Article 3.
 *  - Kansas net metering (15 kW residential cap, March 31 credit expiry,
 *    municipals/co-ops exempt): Kansas Corporation Commission, K.S.A. 66-1263+.
 *  - Missouri net metering (100 kW cap): RSMo 386.890, Easy Connection Act.
 *
 * Roof-age reasoning used throughout: an asphalt shingle roof runs roughly
 * 20–25 years, so a city's median build year predicts when its housing stock
 * hits a replacement cycle — which is what drives removal-and-reinstall demand.
 */

export type CityNote = {
  /** Two to four sentences of local context. Rendered as paragraphs. */
  local: string[];
  /** Electric utility detail, where it materially affects a solar customer. */
  utility?: string;
};

export const cityNotes: Record<string, CityNote> = {
  // ---------------------------------------------------------------- Missouri
  "kansas-city": {
    local: [
      "Kansas City covers everything from pre-war bungalows in the older neighborhoods to subdivisions finished in the last five years, and the roof under an array can be almost any age or pitch. That range is why we assess rather than quote off a template — a steep slate-era roof in Brookside and a low-slope ranch on the south side are different jobs with different racking.",
      "It's also the part of our territory where we see the most storm work. Kansas City sits in the corridor that gets hail several times a season, and a claim on a roof with solar on it needs the array documented before anything is torn off.",
    ],
    utility: "Most of Kansas City is served by Evergy Missouri Metro. Missouri caps residential net-metered systems at 100 kW under the Easy Connection Act, which is far above anything a house needs — sizing here is limited by your roof and your usage, not by the rule.",
  },
  harrisonville: {
    local: [
      "Harrisonville is a Cass County seat with a compact older core and newer building out toward the highway, so we see both ends of the work here: reinstalls onto replacement roofs downtown and new arrays on newer stock.",
      "It's also one of the places we've completed the most panels, which means we already know how the local inspection process runs.",
    ],
    utility:
      "Harrisonville is not on Evergy — the city runs its own electric utility and buys wholesale power through the Missouri Joint Municipal Electric Utility Commission. That changes the math. Net metering is offered first-come, first-served until enrolled systems total 5% of the utility's peak hour from the previous year, excess generation is credited at avoided cost rather than retail, and credits expire after twelve months. Worth confirming your spot before you commit to a system size.",
  },
  gladstone: {
    local: [
      "Gladstone is Northland housing built largely in the 1960s and 70s — the median home here dates to about 1972. Those roofs are on their second or third replacement by now, which is exactly when an array that went up fifteen years ago has to come back off.",
      "Lot sizes are generous and the street trees are mature, so shading assessment matters more here than in a newer subdivision where the landscaping hasn't grown in yet.",
    ],
  },
  "lees-summit": {
    local: [
      "Lee's Summit is home — our crews are based here, so it's the shortest drive we make and usually the fastest we can get someone on a roof to look at a problem.",
      "The median home in Lee's Summit was built around 1995, which puts a large share of the city's roofs at 25 to 30 years old right now. That's the replacement window, and it's why removal and reinstall is steady work here rather than seasonal: the roofs are aging into it all at once.",
    ],
  },
  greenwood: {
    local: [
      "Greenwood is small, just southeast of Lee's Summit, with a median build year around 1995 and a lot of larger lots. Ground mounts are more often worth considering here than in a dense subdivision, because there's frequently somewhere to put one.",
      "Being minutes from our base, it's an easy trip for the kind of small job — a couple of modules, a failed microinverter — that's hard to get anyone to drive out for.",
    ],
  },
  raytown: {
    local: [
      "Raytown has the oldest housing stock anywhere we work: the median home dates to roughly 1962. Almost every roof here has been replaced at least twice, and the arrays that have gone up in the last decade are sitting on roofs that will need doing again.",
      "The other Raytown factor is tree cover. It's a mature inner-ring suburb with sixty-year-old oaks, and shading that wasn't a problem when a system was commissioned often is now. If your production has drifted down over several years without a fault showing, the trees are the first thing we look at.",
    ],
  },
  "blue-springs": {
    local: [
      "Blue Springs built out heavily through the 1970s and 80s — the median home dates to about 1986 — so a lot of the city is on its second roof and a good share of the arrays we service went up on the first replacement.",
      "It's a straight run east from Lee's Summit on 40 or I-70, which makes it one of the easier places for us to coordinate a removal tightly against a roofer's schedule rather than leaving panels down for a week.",
    ],
  },
  independence: {
    local: [
      "Independence is the oldest large city in our area by housing stock — the median home was built around 1967 — and much of it predates any thought of a solar array. Older rafter spacing and decking mean we check the structure before we commit to a racking layout, particularly on a reinstall where the original installer may not have.",
    ],
    utility:
      "Independence does not buy power from Evergy. The city runs Independence Power & Light, its own municipal utility, and that is the single most important thing to know about going solar here. IPL runs its own net metering schedule with a 100 kW cap, and it can take up to 90 days to approve or deny an interconnection application. Because IPL implements Missouri's net metering statute through City Council ordinance rather than a Public Service Commission tariff, the terms are set locally — start the paperwork early rather than assuming Evergy timelines apply.",
  },
  "grain-valley": {
    local: [
      "Grain Valley is the newest housing stock in our territory by a wide margin — the median home was built around 2002. Most roofs here still have years left, which means the work is mostly new installation rather than removal and reinstall.",
      "That will change. A city that built out in the early 2000s reaches its first big roof-replacement wave in the next several years, and arrays going up now will be the ones coming back off then. If you're installing here, it's worth asking how old your roof actually is before we put twenty-five years of equipment on it.",
    ],
  },
  grandview: {
    local: [
      "Grandview's housing is mostly 1960s and 70s — a median build year around 1973 — with a lot of single-story ranches. Low, walkable roofs are the easiest kind we work on, which usually shows up in the quote.",
      "Older homes here often have electrical services that were never sized with a solar array or a battery in mind, so a panel upgrade is worth pricing into any new installation rather than discovering it mid-job.",
    ],
  },
  raymore: {
    local: [
      "Raymore sits in the Cass County growth corridor south of Kansas City, and its housing skews newer than the Jackson County suburbs — a lot of it went up during the subdivision expansion of the 1990s and 2000s.",
      "Newer subdivisions here frequently come with an HOA. Missouri law limits how far a homeowners association can go in banning solar outright, but architectural review can still dictate panel placement, so it's worth reading your covenants before we design an array around your best roof face.",
    ],
  },
  belton: {
    local: [
      "Belton's median home dates to about 1987, which puts a large part of the city into roof-replacement territory now. It's the same pattern we see across Cass County: housing built in one wave, aging into replacement in one wave.",
      "Belton is a straightforward drive down 71 from Lee's Summit, so scheduling a removal and a return trip around a roofing crew is uncomplicated here.",
    ],
  },
  "pleasant-hill": {
    local: [
      "Pleasant Hill is a smaller Cass County town with more acreage per property than the metro suburbs, which makes ground mounts a genuine option rather than an afterthought — particularly where an older farmhouse roof isn't a good candidate.",
      "Rural properties out this way also tend to have longer runs from the array to the service, and that distance is a real line item. We'd rather price it accurately up front than surprise you with conduit.",
    ],
  },
  buckner: {
    local: [
      "Buckner is a small eastern Jackson County town, and small towns are where we most often hear that nobody will come out for a two-panel repair. We will — it's a short trip from Lee's Summit and we'd rather do the small job than have you replace a working system.",
      "Housing here is a mix of older in-town homes and properties on larger lots outside the city limits, so quotes vary more than they would in a uniform subdivision.",
    ],
  },
  "oak-grove": {
    local: [
      "Oak Grove straddles the Jackson and Lafayette county line along I-70, which occasionally matters for permitting — the jurisdiction that inspects the work depends on which side of the line the property sits on, and we confirm that before pulling anything.",
      "It's also exposed country out here. Wind loading on an array is a genuine design input on an open lot east of the metro, not a formality.",
    ],
  },
  liberty: {
    local: [
      "Liberty's median home dates to about 1986, and the older core near the square is considerably older than that. It's a Clay County town with a historic center, so if your property falls inside a historic district there may be review requirements on anything visible from the street — we check before designing a front-facing array.",
    ],
    utility:
      "Liberty is in Evergy's Missouri West service area rather than Missouri Metro. Same state rules, different rate schedule from most of the metro — worth checking which one your bill says before modelling what a system saves you.",
  },
  parkville: {
    local: [
      "Parkville is Platte County, up in the bluffs above the Missouri River, and the housing is newer than most of our territory — a median build year around 2001. The terrain is the thing that makes it distinctive: properties here are frequently on slopes with heavy tree cover, and both matter for where an array can go.",
      "Steep, wooded lots mean shading analysis is worth doing carefully rather than assuming a south face is clear. Where the trees win, a ground mount on an open part of the lot often beats a compromised roof array.",
    ],
  },
  trimble: {
    local: [
      "Trimble is a small Clinton County community north of the metro — genuinely rural, with larger properties and more open ground than anywhere else we work in Missouri.",
      "That openness is an advantage for solar. Unshaded south-facing roof area is easier to find here than in the metro, and where the roof isn't right there is usually room for a ground mount.",
    ],
  },

  // ------------------------------------------------------------------ Kansas
  lawrence: {
    local: [
      "Lawrence has a housing mix unlike the rest of our Kansas territory: a dense older core around downtown and the university, and newer subdivisions further out. The older stock includes a lot of steep-pitched two-storeys, which is slower and more involved to work on than a suburban ranch — worth knowing when you compare quotes.",
      "It's about 45 minutes west of Lee's Summit, close enough that we schedule Lawrence work routinely rather than treating it as a special trip.",
    ],
    utility:
      "Lawrence is Evergy territory. Kansas differs from Missouri in two ways that affect you directly: Evergy caps residential net-metered systems at 15 kW AC, and bill credits carry month to month but expire every year on March 31. Both mean oversizing a system in Kansas costs you more than it does across the state line.",
  },
  osawatomie: {
    local: [
      "Osawatomie is a small Miami County town well south of the metro, and one of the places we've installed the most panels on a single job — the trip is worth making when the array is a real one.",
      "Housing here is largely older and in-town lots are modest, so roof area is often the binding constraint on system size rather than budget.",
    ],
    utility:
      "Osawatomie runs its own municipal electric utility rather than buying from Evergy, and that matters more in Kansas than most people realise: Kansas law does not require municipal utilities or co-ops to offer net metering at all. Osawatomie has chosen to — the city has adopted a net metering and parallel generation rate rider — but any system has to meet the city's own interconnection standards. Confirm the current terms with the city before sizing, because they can change by ordinance.",
  },
  salina: {
    local: [
      "Salina is about three hours west of our base, and we're straight with people about that: we take work there when the job justifies the trip, and we've completed installs in the city. For a single failed module it usually makes more sense to find someone local.",
      "Central Kansas gets more open sun and more wind than the Kansas City metro. That's good for production and a real factor in racking design.",
    ],
  },
  wichita: {
    local: [
      "Wichita is the furthest point we've completed work, and the same honesty applies as with Salina — it's a planned trip, not a same-week callout. Larger jobs and insurance work are what make the distance make sense.",
      "It's also the sunniest part of our territory. South-central Kansas gets meaningfully more usable sun than the Missouri side of the metro, so a system of the same size produces more here.",
    ],
  },
  leawood: {
    local: [
      "Leawood is among the most covenant-heavy places we work. Kansas has no statute overriding homeowners association rules on solar the way some states do, so what your HOA's architectural guidelines say is what governs — and in Leawood they are frequently specific about roof-face visibility from the street.",
      "Get the association's approval in writing before the design is finalised. We'd rather lay out an array around a real constraint than redo it after a review board says no.",
    ],
  },
  "overland-park": {
    local: [
      "Overland Park's median home was built around 1989, and the city is large enough that the north end and the south end are effectively different markets — older ranch stock closer to the state line, newer and larger houses further south.",
      "Johnson County permitting is more procedural than the small Missouri towns we work in. That isn't a problem, it just means the paperwork timeline is a real part of the schedule and we start it early.",
    ],
    utility:
      "Evergy caps residential net metering in Kansas at 15 kW AC, and credits expire annually on March 31 rather than rolling indefinitely. A system sized to your actual annual usage is worth more here than a system sized to your roof.",
  },
  lenexa: {
    local: [
      "Lenexa runs from an older core near the original town site out to newer development along the K-10 corridor, so roof age varies more here than the city's reputation suggests.",
      "As with the rest of Johnson County, the practical constraint is usually the 15 kW residential net metering cap rather than available roof area — most Lenexa roofs could hold more than the rule allows you to credit.",
    ],
  },
  olathe: {
    local: [
      "Olathe's median home dates to about 1994, which puts a large share of the city's roofs at 30 years old — squarely in replacement territory. That's the single biggest driver of removal and reinstall work here.",
      "Olathe is also big enough that we plan the removal and the reinstall around the roofing crew's actual start date rather than a nominal one, because a crew running two days late on a job this size means panels sitting on the ground.",
    ],
  },
  eudora: {
    local: [
      "Eudora sits between Lawrence and the Johnson County line in Douglas County — a small town with a compact older core and newer building on the edges.",
      "Being small has an upside for solar: fewer covenant restrictions than the Johnson County suburbs, and roof faces that aren't hemmed in by neighbouring two-storeys.",
    ],
  },
  leavenworth: {
    local: [
      "Leavenworth is the oldest city in Kansas, and it shows in the housing — a substantial stock of nineteenth-century and early twentieth-century homes with steep roofs, complex rooflines and, in places, historic district review.",
      "Those are the roofs most installers would rather not deal with, and they're the ones where a removal and reinstall has to be done carefully: original decking, older framing, and flashing details that a modern subdivision roof never presents.",
    ],
  },
  oberlin: {
    local: [
      "Oberlin is in Decatur County in far northwest Kansas — by a long way the most remote place on this list, and we're not going to pretend otherwise. Work out here is planned well in advance, and it needs to be a job that justifies the drive.",
      "What northwest Kansas has is sun and open ground. Production per panel is the best in our territory and ground mounts are rarely constrained by space.",
    ],
    utility:
      "Oberlin is served by a municipal electric utility rather than Evergy. Kansas does not require municipal utilities to offer net metering, so confirm directly with the city what interconnection and credit terms are available before committing to a system — this is the first question to settle here, not the last.",
  },
};

/** Local context for a city, or undefined if none has been written yet. */
export function getCityNote(slug: string): CityNote | undefined {
  return cityNotes[slug];
}
