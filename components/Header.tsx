import Link from "next/link";

export default function Header() {
  return (
    <header>
      <div className="bg-hatena-header" style={{ height: "3px" }} />
      <div className="bg-white border-b border-hatena-border">
        <div className="max-w-blog mx-auto px-3 py-1.5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-mii bg-hatena-header flex items-center justify-center text-white text-2xs font-bold flex-shrink-0">
              C
            </div>
            <div>
              <Link href="/" className="no-underline">
                <h1 className="text-xs font-bold text-hatena-text tracking-wide leading-tight">
                  Colinの開発日記
                </h1>
              </Link>
              <p className="text-2xs text-hatena-muted leading-tight mt-px">
                Wii Uまわりのことをゆるく書いています
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
