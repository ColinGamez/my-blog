import BlogLayout from "@/components/BlogLayout";
import PostCard from "@/components/PostCard";
import { getPostsByTag, getAllTags } from "@/lib/posts";

interface Props {
  params: { tag: string };
}

export async function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag: encodeURIComponent(tag) }));
}

export default function TagPage({ params }: Props) {
  const tag = decodeURIComponent(params.tag);
  const posts = getPostsByTag(tag);

  return (
    <BlogLayout>
      <div className="mb-1.5">
        <h2 className="mii-section-header">
          「{tag}」の記事
        </h2>
      </div>
      <div className="space-y-1.5">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {posts.length === 0 && (
          <div className="mii-card p-4 text-center">
            <p className="text-2xs text-hatena-muted">
              「{tag}」の記事はまだありません。
            </p>
          </div>
        )}
      </div>
    </BlogLayout>
  );
}
