import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="mii-card p-2.5">
      <div className="flex items-center gap-1 mb-0.75 flex-wrap">
        <time className="text-2xs text-hatena-muted" dateTime={post.publishedAt}>
          {post.date}
        </time>
        <span className="text-2xs text-hatena-border">|</span>
        {post.tags.map((tag) => (
          <Link
            key={tag}
            href={`/tag/${encodeURIComponent(tag)}`}
            className="mii-tag"
          >
            {tag}
          </Link>
        ))}
      </div>
      <h2 className="text-xs font-bold mb-0.75 leading-snug">
        <Link
          href={`/entry/${post.slug}`}
          className="text-hatena-text hover:text-hatena-link no-underline transition-colors"
        >
          {post.title}
        </Link>
      </h2>
      {post.description && (
        <p className="text-2xs text-hatena-muted leading-relaxed line-clamp-2">
          {post.description}
        </p>
      )}
      <div className="mt-1 text-right">
        <Link href={`/entry/${post.slug}`} className="mii-read-more">
          続きを読む
        </Link>
      </div>
    </article>
  );
}
