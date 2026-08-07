import { formatDate, tagLabel, tagSlug, type PostMeta } from "@/lib/blog";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="card flex flex-col">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/60">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true" className="text-ink/25">
          ·
        </span>
        <span>{post.readingMinutes} min read</span>
      </div>

      <h2 className="mt-3 font-display text-xl font-bold text-ink">
        <a
          href={`/blog/${post.slug}`}
          className="transition-colors hover:text-ocean"
        >
          {post.title}
        </a>
      </h2>

      <p className="mt-3 flex-1 leading-relaxed text-ink/70">{post.description}</p>

      {post.tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag}>
              <a
                href={`/blog/tag/${tagSlug(tag)}`}
                className="inline-block rounded-full border border-ink/15 bg-white/60 px-3 py-1 text-xs font-medium text-ink/70 transition-colors hover:border-ocean hover:text-ocean"
              >
                {tagLabel(tag)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
