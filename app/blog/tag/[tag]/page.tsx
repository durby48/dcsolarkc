import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";

import { getAllTags, getPostsByTag } from "@/lib/blog";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Params = { params: { tag: string } };

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag: tag.slug }));
}

function labelFor(slug: string): string | undefined {
  return getAllTags().find((t) => t.slug === slug)?.label;
}

export function generateMetadata({ params }: Params): Metadata {
  const label = labelFor(params.tag);
  if (!label) return {};
  return pageMetadata({
    title: `${label} — DC Solar KC Blog`,
    description: `Posts about ${label.toLowerCase()} from DC Solar KC — solar removal, reinstall, installation and repair across the Kansas City metro.`,
    path: `/blog/tag/${params.tag}`,
  });
}

export default function TagPage({ params }: Params) {
  const label = labelFor(params.tag);
  if (!label) notFound();

  const posts = getPostsByTag(params.tag);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: label, path: `/blog/tag/${params.tag}` },
  ];

  return (
    <>
      <JsonLd schema={breadcrumbSchema(crumbs)} />
      <Header />
      <main>
        <PageHero
          eyebrow="Topic"
          title={label}
          intro={`${posts.length} ${posts.length === 1 ? "post" : "posts"} on ${label.toLowerCase()}.`}
          crumbs={crumbs}
        />

        <section className="bg-cream py-16 sm:py-20">
          <div className="container-px">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            <p className="mt-10 text-sm text-ink/60">
              <a
                href="/blog"
                className="font-semibold text-ocean underline-offset-2 hover:underline"
              >
                ← All posts
              </a>
            </p>
          </div>
        </section>

        <CtaBand
          heading="Need this done rather than read about?"
          body="Tell us what you're dealing with and we'll give you a clear, itemized quote."
        />
      </main>
      <Footer />
    </>
  );
}
