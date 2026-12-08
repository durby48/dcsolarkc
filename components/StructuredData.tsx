// components/StructuredData.tsx — schema.org JSON-LD for the public marketing site.
//
// Emitted as a single @graph so every node can cross-reference the others by
// @id (the business is declared once and reused as the provider of each
// service, the publisher of the site, and the entity the FAQ belongs to).
// That is what lets Google resolve them into one entity instead of several
// disconnected blobs.
//
// Everything here is derived from lib/site.ts and components/Faqs.tsx, so the
// markup can never drift from what a visitor actually sees — which is exactly
// what Google's structured-data guidelines require.

import { faqs } from "@/components/Faqs";
import { allServiceAreas, siteConfig } from "@/lib/site";

const BUSINESS_ID = `${siteConfig.url}/#business`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

/**
 * Only real, business-owned profile URLs belong in sameAs. siteConfig.social
 * currently holds bare domain roots as placeholders, so filter those out —
 * pointing sameAs at facebook.com's homepage actively confuses entity
 * matching. Fill in the real URLs in lib/site.ts and they appear here
 * automatically.
 */
const sameAs = Object.values(siteConfig.social).filter((url) => {
  if (!url) return false;
  try {
    // A real profile URL has a path (e.g. /dcsolarkc); a placeholder does not.
    return new URL(url).pathname.replace(/\/+$/, "").length > 0;
  } catch {
    return false;
  }
});

/** The two core services, described the same way the Services section does. */
const services = [
  {
    name: "Solar Panel Installation",
    description:
      "Custom residential and commercial solar design and installation — rooftop and ground-mount systems, battery-ready, installed to code by a licensed and insured local crew.",
    serviceType: "Solar panel installation",
  },
  {
    name: "Solar Panel Removal and Reinstallation",
    description:
      "Safe removal and reinstallation of solar panels for roof replacements, storm damage, and insurance claims — including photo documentation for adjusters and modern, code-compliant replacements for obsolete systems.",
    serviceType: "Solar panel removal and reinstallation for roof replacement",
  },
];

/** areaServed entries, shared by the business node and every Service node. */
const areaServed = allServiceAreas.map(({ city, region }) => ({
  "@type": "City",
  name: city,
  containedInPlace: {
    "@type": "AdministrativeArea",
    name: region === "MO" ? "Missouri" : "Kansas",
  },
}));

const address = {
  "@type": "PostalAddress",
  // Omitted entirely when null — a service-area business with a hidden GBP
  // address should publish no street address rather than an invented one.
  ...(siteConfig.streetAddress ? { streetAddress: siteConfig.streetAddress } : {}),
  ...(siteConfig.postalCode ? { postalCode: siteConfig.postalCode } : {}),
  addressLocality: siteConfig.addressLocality,
  addressRegion: siteConfig.addressRegion,
  addressCountry: siteConfig.addressCountry,
};

const business = {
  // Most specific type first. SolarInstallationBusiness is a subtype of
  // HomeAndConstructionBusiness, which is a LocalBusiness — declaring the
  // chain keeps consumers that only understand the broader types working.
  "@type": [
    "SolarInstallationBusiness",
    "HomeAndConstructionBusiness",
    "LocalBusiness",
  ],
  "@id": BUSINESS_ID,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  // Raster lockup from the truck-wrap brand pack (crawlers handle PNG best).
  image: `${siteConfig.url}/brand/dc-solar-full-evergreen-gold-1600w.png`,
  logo: `${siteConfig.url}/brand/dc-solar-full-evergreen-gold-1600w.png`,
  priceRange: "$$",
  currenciesAccepted: "USD",
  founder: {
    "@type": "Person",
    name: siteConfig.owner,
  },
  address,
  areaServed,
  ...(sameAs.length > 0 ? { sameAs } : {}),
  // TODO(owner): add `geo` (latitude/longitude) and
  // `openingHoursSpecification` once confirmed. Both must match the Google
  // Business Profile exactly — do not guess hours.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Solar services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
      },
    })),
  },
};

const serviceNodes = services.map((service) => ({
  "@type": "Service",
  "@id": `${siteConfig.url}/#service-${service.serviceType
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`,
  name: service.name,
  description: service.description,
  serviceType: service.serviceType,
  provider: { "@id": BUSINESS_ID },
  areaServed,
}));

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  publisher: { "@id": BUSINESS_ID },
  inLanguage: "en-US",
};

/**
 * FAQPage built from the same array the FAQ section renders. Google will flag
 * (and ignore) FAQ markup whose answers are not visible on the page, so this
 * must stay derived rather than hand-written.
 */
const faqPage = {
  "@type": "FAQPage",
  "@id": `${siteConfig.url}/#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [business, ...serviceNodes, website, faqPage],
};

/**
 * Renders the site's JSON-LD. Safe to inline with dangerouslySetInnerHTML:
 * the payload is entirely build-time constants from this repo, with no user
 * input. `</` is escaped so a future copy edit containing markup cannot break
 * out of the script tag.
 */
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
