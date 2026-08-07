/**
 * Service definitions — the single source of truth for /services/* routes, the
 * service-area pages, internal links and the sitemap.
 *
 * The four services come from what DC Solar actually does, per their job
 * records (handoff §5.1). `core: true` marks the two headline services —
 * Solar Installation and Solar Removal & Reinstall carry equal billing, per
 * Devon 2026-08-07. Neither is presented as subordinate to the other.
 */

export type ServiceFaq = { q: string; a: string };

export type ServiceSection = { heading: string; body: string[] };

export type Service = {
  slug: string;
  /** Full name, used as the page H1. */
  name: string;
  /** Short label for cards, nav and breadcrumbs. */
  shortName: string;
  /**
   * Other names the same work goes by. Real synonyms only — these are emitted
   * as schema.org `alternateName` and stated in the copy, so a wrong entry is a
   * claim we're making, not just a keyword.
   */
  alternateNames?: string[];
  /** Fits the pattern "... in Kansas City, MO" on service-area pages. */
  areaPhrase: string;
  title: string;
  description: string;
  summary: string;
  highlights: string[];
  sections: ServiceSection[];
  faqs: ServiceFaq[];
  /** One of the two headline services. Both carry equal weight everywhere. */
  core?: boolean;
};

export const services: Service[] = [
  {
    slug: "solar-panel-removal-reinstall",
    name: "Solar Removal & Reinstall",
    shortName: "Removal & Reinstall",
    alternateNames: ["Solar Detach & Reset", "Solar Panel Removal & Reinstall"],
    areaPhrase: "solar removal and reinstall",
    title: "Solar Removal & Reinstall (Detach & Reset) — Kansas City",
    description:
      "Solar removal and reinstall — also called solar detach and reset — for roof replacements, storm damage and insurance claims across the Kansas City metro. Roofer-coordinated scheduling and the documentation adjusters ask for.",
    summary:
      "If your roof needs replacing, the panels have to come off first — and go back on afterwards. Your adjuster calls it detach and reset; your roofer calls it getting the solar out of the way. Same job, and it's the part most solar companies would rather not touch.",
    highlights: [
      "Roofer-coordinated scheduling",
      "Photo documentation for adjusters",
      "Obsolete-system restoration",
      "Panels stored safely between phases",
    ],
    sections: [
      {
        heading: "When you need an R&R",
        body: [
          "A hailstorm takes out your shingles. The roofer quotes the job, then tells you they can't touch it until the solar array is off the roof. That's the moment most homeowners find out that removal and reinstall is its own trade.",
          "The same applies to a planned roof replacement, a deck repair under the array, or a roof that has simply reached the end of its life. The panels, rails, flashing and conduit all have to come off, and every penetration has to be properly re-flashed when they go back on.",
        ],
      },
      {
        heading: "How we work with your roofer",
        body: [
          "The removal is scheduled around the roofing crew, not the other way around. We take the array down, label and store the components, and get off the roof so the roofers can start. Once the new roof is on and ready, we come back, re-mount the racking into fresh flashing, and bring the system back online.",
          "We document the array's condition before we touch it and after it's back up. If a panel arrives cracked or a microinverter has failed, you have dated photographs proving when it happened.",
        ],
      },
      {
        heading: "Insurance claims and obsolete equipment",
        body: [
          "Storm claims need itemized quotes and photo evidence an adjuster can act on. We provide both as a matter of course.",
          "Older arrays raise a second problem: the original panels or inverters may no longer be manufactured. When a like-for-like replacement doesn't exist, we specify modern, code-compliant equivalents and document why the substitution is necessary — which is usually what the claim turns on.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between removal and reinstall, and detach and reset?",
        a: "Nothing — they're the same job under two vocabularies. \"Detach and reset\" is the term on insurance estimates, because that's how the line item reads in the estimating software adjusters use. \"Removal and reinstall\" (or R&R) is what roofers and homeowners tend to say. If your adjuster wrote detach and reset, this is the page you want.",
      },
      {
        q: "How long are my panels off the roof?",
        a: "It depends on the roofing crew, not on us. A straightforward residential re-roof usually means the array is down for a few days: we remove it before the roofers start and return once the new roof is finished and inspected. We schedule the reinstall as tightly against the roofing completion as the crew allows.",
      },
      {
        q: "Where do the panels go while the roof is being replaced?",
        a: "They're labeled, palletized and stored safely on site or off it, depending on space and how long the gap will be. Panels are not left leaning against the house or stacked in the driveway.",
      },
      {
        q: "Will removal and reinstall void my solar warranty?",
        a: "Work performed by a qualified installer and documented properly is normally fine, but warranty terms vary by manufacturer. Tell us who made your panels and inverters and we'll flag anything in the terms worth knowing before we start.",
      },
      {
        q: "Does insurance cover the removal and reinstall?",
        a: "Frequently, yes — when the roof damage itself is a covered loss, the cost of detaching and resetting the solar is often part of the claim. We provide the itemized quote and documentation your adjuster needs. Coverage decisions are ultimately between you and your carrier.",
      },
      {
        q: "My system is old and the panels aren't made anymore. Now what?",
        a: "This is common on arrays more than ten years old. We identify current equipment that matches the electrical characteristics of what you have, explain how it integrates with the rest of the system, and document the substitution for your insurer.",
      },
    ],
    core: true,
  },
  {
    slug: "solar-panel-installation",
    name: "Solar Installation",
    shortName: "Installation",
    alternateNames: ["Solar Panel Installation"],
    areaPhrase: "solar installation",
    title: "Solar Installation — Residential & Commercial, Kansas City",
    description:
      "New residential and commercial solar installation across the Kansas City metro. Custom system design, rooftop and ground mount, battery-ready options, and a clear itemized quote.",
    summary:
      "New rooftop and ground-mount solar for homes and businesses across the Kansas City metro — designed around your roof, your usage and your budget, not a one-size-fits-all package.",
    highlights: [
      "Custom system design",
      "Rooftop and ground mount",
      "Battery-ready options",
      "Residential and commercial",
    ],
    sections: [
      {
        heading: "Designed for your roof, not a template",
        body: [
          "System design starts with your actual roof and your actual power bills: orientation, pitch, shading through the day, panel area available, and how much electricity you use across a year. That determines array size and layout — not a package tier picked off a price sheet.",
          "We'll tell you plainly if your roof isn't a good candidate, or if a ground mount would produce more for the same money. A system that underperforms its estimate is a problem for both of us.",
        ],
      },
      {
        heading: "Commercial installations",
        body: [
          "Low-slope and flat commercial roofs, warehouses and multi-unit properties need a different approach than a residential pitched roof: ballasted racking, different penetration strategy, and coordination so the install doesn't interrupt operations.",
          "For businesses, the analysis that matters is operating cost against installed cost. We'll model it honestly, including the years where the numbers aren't flattering.",
        ],
      },
      {
        heading: "Incentives, and what we won't promise",
        body: [
          "Federal and local incentives can meaningfully reduce what a system costs, and we'll walk you through what may apply to your situation during the consultation.",
          "We are solar installers, not tax advisers. Confirm anything that affects your return with a tax professional before you count on it.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a solar system cost?",
        a: "It scales with system size, roof complexity and equipment choice, so a number quoted before anyone has looked at your roof isn't worth much. We provide a clear, itemized quote after the site assessment — no pressure and no bundled line items you can't identify.",
      },
      {
        q: "Do you install batteries?",
        a: "We design systems battery-ready, and we can include storage in the installation. Whether storage earns its cost depends on your goals — outage resilience is a different calculation from bill reduction, and we'll be straight with you about which one a battery actually solves for you.",
      },
      {
        q: "Do you do ground mounts?",
        a: "Yes. When a roof is heavily shaded, badly oriented, or simply too small, a ground mount often produces more energy for the same investment — provided you have the land for it.",
      },
      {
        q: "What if my roof is near the end of its life?",
        a: "Replace the roof first. Putting a twenty-five year array on a roof with five years left means paying us twice — once now and once for the removal and reinstall. We'll tell you if that's the situation rather than take the install.",
      },
    ],
    core: true,
  },
  {
    slug: "critter-guard-installation",
    name: "Critter Guard Installation",
    shortName: "Critter Guard",
    areaPhrase: "solar critter guard installation",
    title: "Solar Panel Critter Guard Installation — Kansas City",
    description:
      "Critter guard mesh installation to keep squirrels, birds and pests out from under your solar array. Protects wiring and roofing across the Kansas City metro.",
    summary:
      "The gap between your panels and your roof is warm, sheltered and hidden — ideal for squirrels and nesting birds. Critter guard closes it off before they chew through your wiring.",
    highlights: [
      "Squirrel and bird exclusion",
      "Protects wiring and conduit",
      "Fitted to the array perimeter",
      "Added during an R&R or on its own",
    ],
    sections: [
      {
        heading: "Why the gap under an array is a problem",
        body: [
          "Solar panels sit several inches above the roof deck. That space is dry, shaded in summer, warm in winter, and effectively invisible to predators — which makes it prime real estate for squirrels and nesting birds.",
          "Once they're established, the damage isn't limited to mess. Squirrels chew wiring insulation and conduit. Nesting material traps moisture against the roof and blocks airflow under the panels. Droppings accumulate on the roof surface and in the gutters.",
        ],
      },
      {
        heading: "What we install",
        body: [
          "Critter guard is a rigid mesh fitted around the perimeter of the array and secured to the panel frames with clips — not to your roof, and not with fasteners that create new penetrations.",
          "It closes the perimeter gap while leaving the airflow under the panels that keeps them operating efficiently. The array keeps venting; the wildlife stays out.",
        ],
      },
      {
        heading: "The cheapest time to do it",
        body: [
          "If your panels are already coming off for a roof replacement, adding critter guard during the reinstall costs a fraction of what it costs as a standalone visit — the access is already paid for.",
          "If you already have animals under the array, that has to be resolved before the mesh goes up. Sealing wildlife in is worse than leaving it open.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will critter guard make my panels run hotter?",
        a: "No. It closes the perimeter gap, not the airflow channel underneath. Panels still vent the way the racking intends them to.",
      },
      {
        q: "Does installing it put more holes in my roof?",
        a: "No. The mesh clips to the panel frames and racking. There are no new roof penetrations.",
      },
      {
        q: "There are already squirrels under my panels. Can you still install it?",
        a: "Not until they're out. We'll clear and clean the area first — mesh installed over an active nest traps the animals and turns a pest problem into a much worse one.",
      },
      {
        q: "Can you add it while you're already doing my removal and reinstall?",
        a: "Yes, and that's the most economical way to do it. Mention it when we quote the R&R and we'll price it as part of the same visit.",
      },
    ],
  },
  {
    slug: "solar-panel-repair",
    name: "Solar Panel Repair & Module Replacement",
    shortName: "Repair & Replacement",
    areaPhrase: "solar panel repair",
    title: "Solar Panel Repair & Module Replacement — Kansas City",
    description:
      "Solar panel repair, module replacement and system troubleshooting across the Kansas City metro. Diagnosing underproduction, cracked panels and failed inverters — including obsolete equipment.",
    summary:
      "Production down, an error on the monitoring app, or a visibly cracked panel — we diagnose what's actually wrong and replace only what needs replacing.",
    highlights: [
      "Underproduction diagnosis",
      "Module and microinverter replacement",
      "Obsolete equipment substitution",
      "Post-storm inspections",
    ],
    sections: [
      {
        heading: "Finding the actual fault",
        body: [
          "A drop in production has a lot of possible causes: a failed microinverter, a cracked module, a corroded connector, a tripped breaker, new shading from a grown tree, or simply a dirty array. They look identical on the monitoring dashboard.",
          "We diagnose before we quote. Replacing a panel that was never the problem is an expensive way to leave a fault in place.",
        ],
      },
      {
        heading: "Module and component replacement",
        body: [
          "Cracked glass, delamination, hot spots and failed microinverters all mean the affected component comes out. The rest of the array stays where it is.",
          "Where the original module is discontinued — normal on systems over a decade old — we specify a current module that matches electrically and physically, and explain how it integrates with the string or microinverters you already have.",
        ],
      },
      {
        heading: "After a storm",
        body: [
          "Hail and wind damage isn't always visible from the ground. Microfractures in the glass can cut output substantially while the panel still looks intact.",
          "A post-storm inspection gives you a documented condition report — which is what an insurance claim needs, and what tells you whether repair or replacement is the right call.",
        ],
      },
    ],
    faqs: [
      {
        q: "My production dropped but nothing looks broken. What now?",
        a: "That's the common case, and it's what a diagnostic visit is for. We check the array, the inverters or microinverters, the connections and the monitoring data to find what changed before recommending any parts.",
      },
      {
        q: "Can you replace a single panel, or does the whole array have to go?",
        a: "A single panel, in almost every case. The exception is a very old array where nothing electrically compatible is still available — and even then it's usually a section, not the whole system.",
      },
      {
        q: "You didn't install my system. Will you still work on it?",
        a: "Yes. A large share of our repair work is on arrays installed by companies that have since gone out of business.",
      },
      {
        q: "Is hail damage covered by insurance?",
        a: "Often, if it's a covered peril on your policy. What claims need is documentation — dated photographs and an itemized assessment — which is exactly what the inspection produces. The coverage decision is your carrier's.",
      },
    ],
  },
];

/** The two headline services, in display order. Neither outranks the other. */
export const coreServices = services.filter((s) => s.core);

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Every name a service goes by, primary first — for schema and copy. */
export function allNames(service: Service): string[] {
  return [service.name, ...(service.alternateNames ?? [])];
}
