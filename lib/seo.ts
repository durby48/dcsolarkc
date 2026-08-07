import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

/** Absolute URL on the canonical host for a site-relative path. */
export function absoluteUrl(path: string): string {
  if (path === "/") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  /** Site-relative path, e.g. "/solar-panel-removal-reinstall". */
  path: string;
  /** Omit to inherit the site default OG image. */
  image?: string;
};

/**
 * Build per-page metadata with a canonical, OG and Twitter block that all agree
 * on the same URL.
 *
 * Every route must use this. The root layout intentionally sets no canonical
 * (see app/layout.tsx), so a page that skips this helper ships with no canonical
 * at all — which is the failure mode this exists to prevent.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.name,
      title,
      description,
      url,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

/**
 * The business's postal address, in schema.org form.
 *
 * Single source for every block that names the business, so the NAP can't drift
 * between the homepage and the per-page `provider` blocks.
 */
export const postalAddressSchema = {
  "@type": "PostalAddress",
  addressLocality: siteConfig.address.locality,
  addressRegion: siteConfig.address.region,
  postalCode: siteConfig.address.postalCode,
  addressCountry: siteConfig.address.country,
} as const;

/** Compact business identity, used as `provider` on Service schema. */
export const providerSchema = {
  "@type": "SolarInstallationBusiness",
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  url: siteConfig.url,
  address: postalAddressSchema,
} as const;

/** schema.org BreadcrumbList for a page's ancestor trail. */
export function breadcrumbSchema(
  crumbs: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
