export const siteConfig = {
  name: "DC Solar KC",
  legalName: "DC Solar LLC",
  domain: "dcsolarkc.com",
  // Vercel serves the site on www (the bare domain 308-redirects there), so
  // canonical, sitemap, robots and email image URLs must all use www or Google
  // treats the declared canonical as a redirect and skips indexing it.
  url: "https://www.dcsolarkc.com",
  tagline: "Kansas City's Trusted Solar Experts",
  description:
    "DC Solar KC provides residential and commercial solar installation, plus solar panel removal and reinstallation for roofing and insurance claims across the greater Kansas City metro.",
  shortDescription:
    "Residential & commercial solar installation, removals, and reinstalls for the Kansas City metro.",
  email: "devon@dcsolarkc.com",
  phone: "816-744-6473",
  owner: "Devon Durbin",
  serviceArea: "Serving the greater Kansas City metro — Missouri & Kansas",
  baseCity: "Lee's Summit, MO",
  /** City the business operates out of, split for structured data. */
  addressLocality: "Lee's Summit",
  addressRegion: "MO",
  addressCountry: "US",
  /**
   * TODO(owner): add the real street address + ZIP if DC Solar LLC has a
   * publicly listed business address, then mirror it EXACTLY on the Google
   * Business Profile. Leave both null for a service-area business that hides
   * its address on GBP — structured data omits them when null, which is
   * correct and better than publishing a guess.
   */
  streetAddress: null as string | null,
  postalCode: null as string | null,
  /** "Write a review" link used in customer emails. Override with env REVIEW_URL
   *  (set to your Google "write a review" link for best results). */
  reviewUrl: "https://www.google.com/search?q=DC+Solar+KC+reviews",
  /**
   * TODO(owner): replace with the REAL profile URLs. These are bare domain
   * roots (placeholders), so they are deliberately excluded from `sameAs` in
   * structured data — publishing them would point search engines at
   * facebook.com's homepage instead of the business.
   *
   * Highest value first: the Google Business Profile "share" URL, then
   * Facebook, then Instagram. Anything filled in here is picked up
   * automatically by components/StructuredData.tsx.
   */
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    /** TODO(owner): e.g. https://maps.app.goo.gl/xxxxx or the GBP place URL. */
    googleBusinessProfile: "",
  },
} as const;

/**
 * Cities in the Kansas City metro DC Solar KC actively serves. Used for the
 * on-page "Areas we serve" section AND the `areaServed` list in structured
 * data, so the two can never drift apart.
 *
 * Keep this an honest list — only add a city the crew will actually drive to.
 * Padding it with towns you don't serve is the fastest way to earn bad leads
 * and, for local SEO, it does not help rankings.
 */
export const serviceAreas = {
  missouri: [
    "Kansas City",
    "Lee's Summit",
    "Independence",
    "Blue Springs",
    "Liberty",
    "Raymore",
    "Grandview",
  ],
  kansas: ["Overland Park", "Olathe", "Shawnee", "Lenexa", "Leawood"],
} as const;

/** Flat list of every served city, for `areaServed` in JSON-LD. */
export const allServiceAreas = [
  ...serviceAreas.missouri.map((city) => ({ city, region: "MO" })),
  ...serviceAreas.kansas.map((city) => ({ city, region: "KS" })),
];

// Root-relative so the same links work from the homepage (where "/#x" is a
// same-page scroll) and from sub-pages like /portfolio and /privacy.
export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Why Solar", href: "/#why-solar" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: "/#contact" },
] as const;
