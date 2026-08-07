export const siteConfig = {
  name: "DC Solar KC",
  legalName: "DC Solar LLC",
  domain: "dcsolarkc.com",
  /** Canonical host. The apex 308s to www, so www is the address that actually
   *  serves — canonicals, OG urls and the sitemap must all agree on it. */
  url: "https://www.dcsolarkc.com",
  tagline: "Kansas City's Trusted Solar Experts",
  description:
    "DC Solar KC provides residential and commercial solar installation, plus solar panel removal and reinstallation for roofing and insurance claims across the greater Kansas City metro.",
  shortDescription:
    "Residential & commercial solar installation, removals, and reinstalls for the Kansas City metro.",
  email: "devon@dcsolarkc.com",
  phone: "816-274-2415",
  owner: "Devon Durbin",
  serviceArea: "Serving the greater Kansas City metro — Missouri & Kansas",
  baseCity: "Lee's Summit, MO",
  /**
   * Canonical NAP (name / address / phone). Every directory listing, the Google
   * Business Profile and all structured data must match these values character
   * for character — inconsistent NAP across listings quietly suppresses local
   * rankings, and it is one of the few things on this list you cannot fix with
   * better copy. `name` is the DBA; `legalName` is the registered entity.
   *
   * No street address: this is a service-area business, so the profile and the
   * schema publish city/region/postal only.
   */
  address: {
    locality: "Lee's Summit",
    region: "MO",
    postalCode: "64086",
    country: "US",
  },
  /** Spelled-out DBA line, for the footer and anywhere legal naming matters. */
  legalLine: "DC Solar LLC, doing business as DC Solar KC",
  /** "Write a review" link used in customer emails. Override with env REVIEW_URL
   *  (set to your Google "write a review" link for best results). */
  reviewUrl: "https://www.google.com/search?q=DC+Solar+KC+reviews",
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
  },
} as const;

/**
 * Header navigation.
 *
 * Hrefs are root-relative (`/#about`, not `#about`). A bare fragment resolves
 * against the current path, so on `/services/solar-panel-repair` an `#about`
 * link would point at a section of that page which doesn't exist.
 */
export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Projects", href: "/completed-projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Footer link groups — carries the fuller set the header has no room for. */
export const footerLinkGroups = [
  {
    heading: "Services",
    links: [
      { label: "Solar Removal & Reinstall", href: "/services/solar-panel-removal-reinstall" },
      { label: "Solar Detach & Reset", href: "/services/solar-panel-removal-reinstall" },
      { label: "Solar Installation", href: "/services/solar-panel-installation" },
      { label: "Critter Guard", href: "/services/critter-guard-installation" },
      { label: "Repair & Replacement", href: "/services/solar-panel-repair" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Service Areas", href: "/service-areas" },
      { label: "Completed Projects", href: "/completed-projects" },
      { label: "Blog", href: "/blog" },
      { label: "Why Solar", href: "/#why-solar" },
      { label: "Our Process", href: "/#process" },
      { label: "FAQs", href: "/#faqs" },
    ],
  },
] as const;
