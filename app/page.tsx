import BlogLayout from "@/components/BlogLayout";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <BlogLayout>
      <div className="announcement-banner mb-2">
        <div className="flex items-start gap-1.5">
          <div>
            <p className="text-2xs text-hatena-text">
              Roseverseというサイトを作っています。Miiverseの投稿が見れます。まだ調整中ですが、少しずつ進めています。
            </p>
            <div className="flex gap-1.5 mt-1">
              <a
                href="https://projectrose.cafe/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xs text-hatena-link"
                style={{ borderBottom: "1px dotted #a0bcc8" }}
              >
                projectrose.cafe →
              </a>
              <a
                href="https://discord.gg/xsKwCCb6gf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xs text-hatena-link"
                style={{ borderBottom: "1px dotted #a0bcc8" }}
              >
                Discord
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mii-card p-2.5 mb-2">
        <h3 className="mii-section-header">最近のメモ</h3>
        <ul className="text-2xs text-hatena-muted leading-relaxed space-y-0.5">
          <li>・TVii JPの番組表まわりをもう少し調整中</li>
          <li>・Roseverseのお絵かき投稿表示を進めている</li>
          <li>・ブログも少しずつ書き足しています</li>
        </ul>
      </div>

      <div className="mb-1">
        <h2 className="mii-section-header">最新記事</h2>
      </div>
      <div className="space-y-1">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {posts.length === 0 && (
          <div className="mii-card p-4 text-center">
            <p className="text-2xs text-hatena-muted">
              まだ記事がありません。
            </p>
          </div>
        )}
      </div>

      <div className="mt-2 text-center">
        <p className="text-2xs text-hatena-muted">
          のんびり更新しています。
        </p>
      </div>
    </BlogLayout>
  );
}
