import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";

import {
  formatDate,
  getAllPosts,
  getPost,
  tagLabel,
  tagSlug,
} from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const base = pageMetadata({
    title: post.title,
    description: post.description,
    path,
  });
  return {
    ...base,
    authors: [{ name: post.author }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

/** Tailwind isn't applied to raw MDX output, so map elements explicitly. */
const mdxComponents = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      className="mt-12 font-display text-2xl font-bold text-ink sm:text-3xl"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 className="mt-8 font-display text-xl font-bold text-ink" {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mt-5 leading-relaxed text-ink/75" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 text-ink/75" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol className="mt-5 list-decimal space-y-2 pl-6 text-ink/75" {...props} />
  ),
  li: (props: React.ComponentProps<"li">) => (
    <li className="leading-relaxed" {...props} />
  ),
  a: (props: React.ComponentProps<"a">) => (
    <a
      className="font-semibold text-ocean underline underline-offset-2"
      {...props}
    />
  ),
  strong: (props: React.ComponentProps<"strong">) => (
    <strong className="font-semibold text-ink" {...props} />
  ),
  em: (props: React.ComponentProps<"em">) => (
    <em className="italic text-ink/70" {...props} />
  ),
  hr: (props: React.ComponentProps<"hr">) => (
    <hr className="my-10 border-ink/15" {...props} />
  ),
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote
      className="mt-6 border-l-4 border-ocean/40 pl-5 italic text-ink/70"
      {...props}
    />
  ),
};

export default function BlogPostPage({ params }: Params) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path },
  ];

  const related = getAllPosts()
    .filter(
      (p) =>
        p.slug !== post.slug &&
        p.tags.some((t) => post.tags.map(tagSlug).includes(tagSlug(t))),
    )
    .slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
    url: absoluteUrl(path),
    keywords: post.tags.map(tagLabel).join(", "),
  };

  return (
    <>
      <JsonLd schema={[articleSchema, breadcrumbSchema(crumbs)]} />
      <Header />
      <main>
        <section className="sky-bg pb-14 pt-28 sm:pb-16 sm:pt-36">
          <div className="container-px">
            <div className="mx-auto max-w-3xl">
              <Breadcrumbs
                crumbs={[
                  { name: "Home", path: "/" },
                  { name: "Blog", path: "/blog" },
                  { name: post.title, path },
                ]}
              />
              <h1 className="section-heading mt-8">{post.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink/70">
                {post.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/60">
                <span>{post.author}</span>
                <span aria-hidden="true" className="text-ink/25">
                  ·
                </span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true" className="text-ink/25">
                  ·
                </span>
                <span>{post.readingMinutes} min read</span>
              </div>
            </div>
          </div>
        </section>

        <article className="bg-cream py-14 sm:py-16">
          <div className="container-px">
            <div className="mx-auto max-w-3xl">
              <MDXRemote source={post.content} components={mdxComponents} />

              {post.tags.length > 0 && (
                <ul className="mt-12 flex flex-wrap gap-2 border-t border-ink/10 pt-8">
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <a
                        href={`/blog/tag/${tagSlug(tag)}`}
                        className="inline-block rounded-full border border-ink/15 bg-white/70 px-4 py-1.5 text-sm font-medium text-ink/80 transition-colors hover:border-ocean hover:text-ocean"
                      >
                        {tagLabel(tag)}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="bg-cream pb-16 sm:pb-20">
            <div className="container-px">
              <h2 className="text-center font-display text-2xl font-bold text-ink">
                Related reading
              </h2>
              <div className="mx-auto mt-8 grid max-w-5xl gap-6 sm:grid-cols-3">
                {related.map((other) => (
                  <PostCard key={other.slug} post={other} />
                ))}
              </div>
            </div>
          </section>
        )}

        <CtaBand
          heading="Got a solar problem of your own?"
          body="Describe what's happening and we'll tell you what it likely is — and whether it needs us."
        />
      </main>
      <Footer />
    </>
  );
}
