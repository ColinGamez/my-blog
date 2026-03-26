import Link from "next/link";
import Image from "next/image";
import { getAllTags, getArchiveMonths } from "@/lib/posts";

const TAG_ICONS: Record<string, string> = {};

export default function Sidebar() {
  const tags = getAllTags();
  const archives = getArchiveMonths();

  return (
    <aside className="w-full space-y-2">
      <div className="mii-card p-2.5">
        <h3 className="mii-section-header">プロフィール</h3>
        <div className="flex items-center gap-1.5 mb-1">
          <div className="w-8 h-8 rounded-mii overflow-hidden flex-shrink-0">
            <Image src="/my%20mii.png" alt="Colin" width={32} height={32} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-2xs font-bold text-hatena-text leading-tight">Colin</p>
            <p className="text-2xs text-hatena-muted leading-tight">id:colin</p>
          </div>
        </div>
        <p className="text-2xs text-hatena-muted leading-relaxed">
          Wii Uまわりのことをゆるく書いています。
        </p>
      </div>

      <div className="mii-card p-2.5">
        <h3 className="mii-section-header">カテゴリー</h3>
        <div className="flex flex-wrap gap-0.75">
          {tags.map(({ tag, count }) => (
            <Link
              key={tag}
              href={`/tag/${encodeURIComponent(tag)}`}
              className="mii-tag"
              title={`${tag} (${count})`}
            >
              {TAG_ICONS[tag] && <span className="text-2xs">{TAG_ICONS[tag]}</span>}
              {tag}
              <span className="text-hatena-muted text-2xs">{count}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mii-card p-2.5">
        <h3 className="mii-section-header">月別アーカイブ</h3>
        <ul className="space-y-px">
          {archives.map(({ year, month, count }) => (
            <li key={`${year}-${month}`}>
              <Link
                href={`/archive/${year}/${month}`}
                className="text-2xs text-hatena-link flex justify-between px-0.5 py-px rounded-sm hover:bg-hatena-tag-bg transition-colors"
              >
                <span>{year}年{month}月</span>
                <span className="text-hatena-muted">({count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mii-card p-2.5">
        <h3 className="mii-section-header">Roseverse</h3>
        <p className="text-2xs text-hatena-muted leading-relaxed mb-1">
          Miiverseの投稿が見れるサイトを作っています。
        </p>
        <div className="space-y-0.75">
          <a
            href="https://projectrose.cafe/"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-2xs text-hatena-link"
            style={{ borderBottom: "1px dotted #a0bcc8", paddingBottom: "1px" }}
          >
            → projectrose.cafe
          </a>
          <a
            href="https://discord.gg/xsKwCCb6gf"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-2xs text-hatena-link"
            style={{ borderBottom: "1px dotted #a0bcc8", paddingBottom: "1px" }}
          >
            → Discord
          </a>
        </div>
      </div>

      <div className="mii-card p-2.5">
        <h3 className="mii-section-header">このブログについて</h3>
        <p className="text-2xs text-hatena-muted leading-relaxed">
          思いついたことをメモがわりに書いています。
        </p>
      </div>
    </aside>
  );
}
