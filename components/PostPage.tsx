import Link from "next/link";
import type { Post } from "@/lib/posts";

export default function PostPage({ post }: { post: Post }) {
  return (
    <article className="mii-card overflow-hidden">
      <div className="bg-hatena-header" style={{ height: "2px" }} />
      <div className="px-3 pt-2 pb-1.5 border-b border-hatena-border">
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
        <h1 className="text-sm font-bold text-hatena-text leading-snug">
          {post.title}
        </h1>
      </div>

      <div
        className="post-content px-3 pt-2.5 pb-2"
        dangerouslySetInnerHTML={{ __html: post.htmlContent }}
      />

      <div className="px-3 py-1.5 border-t border-hatena-border bg-hatena-bg flex items-center justify-between">
        <Link href="/" className="mii-read-more">
          ← 記事一覧
        </Link>
        <time className="text-2xs text-hatena-muted" dateTime={post.publishedAt}>
          {post.date}
        </time>
      </div>
    </article>
  );
}
