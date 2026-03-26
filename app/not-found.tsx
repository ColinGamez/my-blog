import BlogLayout from "@/components/BlogLayout";
import Link from "next/link";

export default function NotFound() {
  return (
    <BlogLayout>
      <div className="mii-card p-4 text-center">
        <p className="text-xs text-hatena-text mb-1">
          お探しのページは見つかりませんでした。
        </p>
        <p className="text-2xs text-hatena-muted mb-2">
          削除されたか、URLが間違っているかもしれません。
        </p>
        <Link href="/" className="mii-read-more">
          ← トップに戻る
        </Link>
      </div>
    </BlogLayout>
  );
}
