import BlogLayout from "@/components/BlogLayout";
import PostCard from "@/components/PostCard";
import { getPostsByMonth, getArchiveMonths } from "@/lib/posts";

interface Props {
  params: { year: string; month: string };
}

export async function generateStaticParams() {
  return getArchiveMonths().map(({ year, month }) => ({ year, month }));
}

export default function ArchivePage({ params }: Props) {
  const { year, month } = params;
  const posts = getPostsByMonth(year, month);

  return (
    <BlogLayout>
      <div className="mb-1.5">
        <h2 className="mii-section-header">
          {year}年{month}月の記事
        </h2>
      </div>
      <div className="space-y-1.5">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {posts.length === 0 && (
          <div className="mii-card p-4 text-center">
            <p className="text-2xs text-hatena-muted">
              {year}年{month}月の記事はありません。
            </p>
          </div>
        )}
      </div>
    </BlogLayout>
  );
}
