import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";

import { getAllPosts, getAllTags } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

export const metadata = {
  ...pageMetadata({
    title: "Solar Blog — Removal, Reinstall, Repair & Maintenance",
    description:
      "Practical writing on solar removal and reinstall, roof replacements, insurance claims, critter guard and system repair from DC Solar KC in Kansas City.",
    path: "/blog",
  }),
  alternates: {
    canonical: absoluteUrl("/blog"),
    types: { "application/rss+xml": absoluteUrl("/blog/rss.xml") },
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.name} blog`,
    url: absoluteUrl("/blog"),
    description:
      "Practical writing on solar removal and reinstall, roof replacements, insurance claims and system repair.",
    publisher: { "@type": "Organization", name: siteConfig.name },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      author: { "@type": "Person", name: post.author },
      url: absoluteUrl(`/blog/${post.slug}`),
    })),
  };

  return (
    <>
      <JsonLd schema={[blogSchema, breadcrumbSchema(crumbs)]} />
      <Header />
      <main>
        <PageHero
          eyebrow="Blog"
          title="Solar, roofs and the work in between"
          intro="What we've learned taking arrays down, putting them back up, and fixing systems other people installed. Written for homeowners, not for search engines."
          crumbs={crumbs}
        >
          {tags.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag.slug}>
                  <a
                    href={`/blog/tag/${tag.slug}`}
                    className="inline-block rounded-full border border-ink/15 bg-white/70 px-4 py-1.5 text-sm font-medium text-ink/80 transition-colors hover:border-ocean hover:text-ocean"
                  >
                    {tag.label}{" "}
                    <span className="text-ink/40">({tag.count})</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </PageHero>

        <section className="bg-cream py-16 sm:py-20">
          <div className="container-px">
            {posts.length === 0 ? (
              <p className="text-ink/70">
                No posts yet — the first one is on its way.
              </p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            )}

            <p className="mt-10 text-sm text-ink/60">
              Prefer a reader?{" "}
              <a
                href="/blog/rss.xml"
                className="font-semibold text-ocean underline-offset-2 hover:underline"
              >
                Subscribe via RSS
              </a>
              .
            </p>
          </div>
        </section>

        <CtaBand
          heading="Question we haven't written about?"
          body="Ask it directly — the answer is usually faster than a blog post, and it might become one."
        />
      </main>
      <Footer />
    </>
  );
}
