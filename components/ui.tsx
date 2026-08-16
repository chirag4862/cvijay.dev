export function RefIndex({ children }: { children: React.ReactNode }) {
  return <span className="ref-index">{children}</span>;
}

export function SectionHeading({
  index,
  title,
  className = "",
}: {
  index: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={`mb-10 flex items-baseline gap-4 ${className}`}>
      <RefIndex>§{index}</RefIndex>
      <h2 className="font-display text-xl italic text-text sm:text-[2.4rem] sm:leading-none">
        {title}
      </h2>
    </div>
  );
}

export function StackChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li
          key={s}
          className="rounded-full border border-hairline bg-surface/60 px-2.5 py-1 font-mono text-[0.7rem] text-muted"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

