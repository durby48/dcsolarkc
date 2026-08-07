import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

/**
 * File-backed blog. Posts are MDX files in content/blog/ with YAML frontmatter:
 *
 *   ---
 *   title: "Why your roofer wants the solar off first"
 *   description: "One-sentence summary used for search results and previews."
 *   date: 2026-08-07
 *   tags: [removal-reinstall, roofing]
 *   author: Devon Durbin
 *   draft: false          # optional — true keeps it out of the build entirely
 *   ---
 *
 * Everything downstream (index, tag pages, RSS, sitemap) reads from here, so
 * adding a file is the whole publishing workflow.
 */

const BLOG_DIR = join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date string. */
  date: string;
  tags: string[];
  author: string;
  readingMinutes: number;
};

export type Post = PostMeta & { content: string };

export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "removal-reinstall" -> "Removal Reinstall", for display. */
export function tagLabel(tag: string): string {
  return tag
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function readPost(filename: string): Post | null {
  const raw = readFileSync(join(BLOG_DIR, filename), "utf8");
  const { data, content } = matter(raw);

  if (data.draft === true) return null;
  if (!data.title || !data.description || !data.date) {
    throw new Error(
      `content/blog/${filename}: frontmatter needs title, description and date.`,
    );
  }

  const words = content.trim().split(/\s+/).length;

  return {
    slug: filename.replace(/\.mdx?$/, ""),
    title: String(data.title),
    description: String(data.description),
    date: new Date(data.date).toISOString(),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    author: String(data.author ?? "DC Solar KC"),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    content,
  };
}

/** All published posts, newest first. */
export function getAllPosts(): Post[] {
  if (!existsSync(BLOG_DIR)) return [];
  return readdirSync(BLOG_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPost)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((p) => p.tags.some((t) => tagSlug(t) === tag));
}

/** Every tag in use, with its post count, most-used first. */
export function getAllTags(): Array<{ slug: string; label: string; count: number }> {
  const counts = new Map<string, { label: string; count: number }>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      const slug = tagSlug(tag);
      const existing = counts.get(slug);
      if (existing) existing.count += 1;
      else counts.set(slug, { label: tagLabel(tag), count: 1 });
    }
  }
  return Array.from(counts.entries())
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
