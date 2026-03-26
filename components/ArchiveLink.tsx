export default function ArchiveLink({
  url,
  label,
  date,
}: {
  url: string;
  label?: string;
  date?: string;
}) {
  return (
    <div className="my-2 flex items-start gap-1.5 px-2 py-1.5 border border-hatena-border bg-stone-50/50 rounded-mii text-2xs">
      <span className="text-stone-400 flex-shrink-0 mt-px">🔗</span>
      <div className="min-w-0">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-hatena-link break-all"
          style={{ borderBottom: "1px dotted #a0bcc8" }}
        >
          {label || url}
        </a>
        {date && (
          <span className="text-hatena-muted ml-1">（{date} 時点）</span>
        )}
      </div>
    </div>
  );
}
