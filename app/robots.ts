import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Non-public surfaces: the gated remote-ops embed and its static bundle,
      // the employee sign-in page, and the JSON API routes. All are noindex
      // and/or auth-gated already — this just keeps them out of crawl budget
      // and out of accidental "site:" results.
      disallow: ["/operations", "/ops-client", "/login", "/api/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
