export default function MiiversePost({
  username,
  community,
  body,
  feeling,
  timestamp,
}: {
  username: string;
  community?: string;
  body: string;
  feeling?: "normal" | "happy" | "like" | "surprised" | "frustrated" | "puzzled";
  timestamp?: string;
}) {
  const feelingEmoji: Record<string, string> = {
    normal: "",
    happy: "※",
    like: "♡",
    surprised: "!",
    frustrated: "…",
    puzzled: "?",
  };

  return (
    <div className="my-2.5 border border-[#d0d8d0] bg-white rounded-mii overflow-hidden" style={{ maxWidth: "280px" }}>
      <div className="bg-[#6aaa4d] px-2 py-0.75">
        {community && (
          <span className="text-2xs text-white/90 font-bold">{community}</span>
        )}
      </div>

      <div className="p-2">
        <div className="flex items-start gap-1.5">
          <div className="w-7 h-7 rounded-mii bg-gray-50 border border-gray-200 flex items-center justify-center flex-shrink-0">
            <span className="text-2xs">☐</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-1">
              <span className="text-2xs font-bold text-hatena-text">{username}</span>
              {feeling && feeling !== "normal" && (
                <span className="text-2xs">{feelingEmoji[feeling]}</span>
              )}
            </div>
            <p className="text-2xs text-hatena-text mt-px leading-relaxed whitespace-pre-wrap">
              {body}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#d0d8d0] px-2 py-0.75 flex items-center justify-between bg-[#f8faf8]">
        <span className="text-2xs text-hatena-muted">{timestamp || "---"}</span>
        <div className="flex items-center gap-1.5 text-2xs text-hatena-muted">
          <span>♡ 共感</span>
          <span>→ 返信</span>
        </div>
      </div>
    </div>
  );
}
