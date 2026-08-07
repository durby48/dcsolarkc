import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { services } from "@/lib/services";
import { cityPath, servedCities, portfolioGeneratedAt } from "@/lib/portfolio";
import { getAllPosts, getAllTags } from "@/lib/blog";

/**
 * Sitemap generated from the same data the routes render from — service
 * definitions, the portfolio JSON and the blog directory. Adding a service, a
 * city or an MDX file puts it in here automatically; nothing is hand-listed.
 *
 * Deliberately excluded: /login, /operations and /ops-client. Those are the
 * gated internal tooling and are already disallowed in robots.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const portfolioUpdated = new Date(portfolioGeneratedAt);
  const posts = getAllPosts();
  const latestPost = posts[0] ? new Date(posts[0].date) : now;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/services"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/service-areas"),
      lastModified: portfolioUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/completed-projects"),
      lastModified: portfolioUpdated,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/blog"),
      lastModified: latestPost,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    // Both core services carry equal priority; neither leads the other.
    priority: service.core ? 0.9 : 0.8,
  }));

  const cityPages: MetadataRoute.Sitemap = servedCities.map((city) => ({
    url: absoluteUrl(cityPath(city.slug)),
    lastModified: portfolioUpdated,
    changeFrequency: "monthly",
    // Cities with completed work have real content behind them; the target
    // markets are thinner until a job finishes there.
    priority: city.hasCompletedWork ? 0.8 : 0.6,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const tagPages: MetadataRoute.Sitemap = getAllTags().map((tag) => ({
    url: absoluteUrl(`/blog/tag/${tag.slug}`),
    lastModified: latestPost,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...cityPages,
    ...postPages,
    ...tagPages,
  ];
}
