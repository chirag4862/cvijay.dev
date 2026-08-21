/** Citation header: a short rule + a mono section index (e.g. SECTION_01). */
export function SectionLabel({
  index,
  className = "",
}: {
  index: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="h-px w-12 bg-primary/40" />
      <span className="font-mono-label text-mono-label text-primary">{index}</span>
    </div>
  );
}

/** Sharp, 1px-bordered mono stack chips. */
export function StackChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li
          key={s}
          className="border border-primary/20 bg-surface-dim px-2.5 py-1 font-mono-data text-mono-data text-on-surface-variant"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}
