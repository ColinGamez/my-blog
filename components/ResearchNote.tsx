export default function ResearchNote({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-2.5 border border-hatena-border rounded-mii overflow-hidden">
      <div className="bg-stone-50 border-b border-hatena-border px-2.5 py-1">
        <span className="text-2xs font-bold text-stone-500">
          ※ {title || "補足メモ"}
        </span>
      </div>
      <div className="px-2.5 py-1.5 text-2xs leading-relaxed text-hatena-text font-mono bg-white">
        {children}
      </div>
    </div>
  );
}
