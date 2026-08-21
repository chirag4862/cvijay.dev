import Image from "next/image";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { StackChips } from "./ui";

// Lazy so Recharts (~150kB) only ships on pages whose MDX actually renders a <Chart>.
const Chart = dynamic(() => import("./Chart").then((m) => m.Chart));

/* ------------------------------------------------------------------ *
 * Technical Index MDX components. Authored once, used in any .mdx.    *
 * Flat, 1px-bordered, mono metadata — no gradients / blur / shadow.  *
 * ------------------------------------------------------------------ */

export function MetricBox({
  label,
  value,
  baseline,
  source,
}: {
  label: string;
  value: string;
  baseline?: string;
  source?: string;
}) {
  return (
    <div className="bg-surface-container-low p-6">
      <div className="mb-4 font-mono-label text-mono-label uppercase text-on-surface-variant">
        {label}
      </div>
      <div className="flex items-end gap-3">
        <span className="font-display-lg text-[3rem] leading-none text-secondary">
          {value}
        </span>
        {baseline && (
          <span className="pb-1 font-mono-data text-mono-data text-on-surface-variant">
            was {baseline}
          </span>
        )}
      </div>
      {source && (
        <div className="mt-4 border-t border-primary/10 pt-3 font-mono-data text-mono-data text-primary/60">
          {source}
        </div>
      )}
    </div>
  );
}

export function MetricGrid({ children }: { children: ReactNode }) {
  // gap-px over a primary/20 fill draws the 1px cell dividers of a bento grid.
  return (
    <div className="my-10 grid grid-cols-1 gap-px border border-primary/20 bg-primary/20 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
}

export function Callout({
  type = "note",
  children,
}: {
  type?: "note" | "tip" | "warning";
  children: ReactNode;
}) {
  const tone = {
    note: { badge: "i", color: "text-secondary", border: "border-l-secondary" },
    tip: { badge: "+", color: "text-secondary", border: "border-l-secondary" },
    warning: { badge: "!", color: "text-error", border: "border-l-error" },
  }[type];
  return (
    <div
      className={`my-8 flex gap-4 border border-primary/20 border-l-2 ${tone.border} bg-surface-container-low p-6`}
    >
      <span
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-primary/20 font-mono-data text-mono-data ${tone.color}`}
        aria-hidden
      >
        {tone.badge}
      </span>
      <div className="font-body-md text-body-md leading-relaxed text-on-surface-variant [&>p]:m-0">
        {children}
      </div>
    </div>
  );
}

export function GlassBox({ children }: { children: ReactNode }) {
  return (
    <div className="my-8 border border-primary/20 bg-surface-container-low p-6">
      {children}
    </div>
  );
}

export function ArchDiagram({
  steps,
}: {
  // Accept a JSON string too: next-mdx-remote v6 doesn't pass object-array JSX
  // expression props, so MDX authors pass steps='[{"label":"…"}]' instead.
  steps?: string | { label: string; desc?: string }[];
}) {
  const items: { label: string; desc?: string }[] =
    typeof steps === "string" ? JSON.parse(steps) : steps ?? [];
  if (!items.length) return null;
  return (
    <div className="my-10 border border-primary/20 bg-surface p-6">
      <ol className="flex flex-col items-stretch gap-0 sm:flex-row sm:items-center">
        {items.map((s, i) => (
          <li key={s.label} className="flex flex-1 items-stretch sm:items-center">
            <div className="flex w-full flex-col justify-center gap-1 border border-primary/30 bg-surface-container p-4 text-center">
              <span className="font-mono-data text-mono-data text-secondary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono-label text-mono-label text-on-surface">
                {s.label}
              </span>
              {s.desc && (
                <span className="font-mono-data text-[11px] text-on-surface-variant">
                  {s.desc}
                </span>
              )}
            </div>
            {i < items.length - 1 && (
              <div
                aria-hidden
                className="flex items-center justify-center px-2 text-primary/40"
              >
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Figure({
  src,
  caption,
  alt,
  width = 1600,
  height = 1000,
}: {
  src: string;
  caption?: string;
  alt?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="my-8">
      <div className="overflow-hidden border border-primary/20">
        <Image
          src={src}
          alt={alt ?? caption ?? ""}
          width={width}
          height={height}
          className="h-auto w-full"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 border-t border-primary/10 pt-3 font-mono-data text-mono-data text-on-surface-variant">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ---- Prose defaults, shared by every MDX surface ---- */
const prose = {
  h2: (p: React.HTMLAttributes<HTMLHeadingElement>) => (
    <div className="mb-6 mt-16 flex items-center gap-4">
      <div className="h-px w-8 shrink-0 bg-secondary" />
      <h2 className="font-headline-lg text-headline-lg text-primary" {...p} />
    </div>
  ),
  h3: (p: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mb-2 mt-10 font-headline-lg text-2xl text-on-surface" {...p} />
  ),
  p: (p: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mt-6 font-body-lg text-body-lg text-on-surface-variant" {...p} />
  ),
  ul: (p: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mt-6 flex flex-col gap-2 pl-5" {...p} />
  ),
  ol: (p: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="mt-6 flex list-decimal flex-col gap-2 pl-5" {...p} />
  ),
  li: (p: React.HTMLAttributes<HTMLLIElement>) => (
    <li
      className="list-disc font-body-lg text-body-lg text-on-surface-variant marker:text-secondary"
      {...p}
    />
  ),
  strong: (p: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-on-surface" {...p} />
  ),
  em: (p: React.HTMLAttributes<HTMLElement>) => (
    <em className="italic text-on-surface" {...p} />
  ),
  a: (p: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="text-secondary underline underline-offset-4 transition-colors hover:text-primary"
      {...p}
    />
  ),
  code: (p: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="border border-primary/20 bg-surface-container px-1.5 py-0.5 font-mono-data text-[0.85em] text-secondary"
      {...p}
    />
  ),
  pre: (p: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className="my-8 overflow-x-auto border border-outline-variant bg-surface-container-lowest p-4 font-mono-data text-mono-data text-on-surface-variant [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-on-surface-variant"
      {...p}
    />
  ),
  table: (p: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-8 overflow-x-auto border border-primary/20 bg-surface-container-low">
      <table className="w-full border-collapse text-left" {...p} />
    </div>
  ),
  thead: (p: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="border-b border-primary/20 bg-surface-container" {...p} />
  ),
  th: (p: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="p-4 font-mono-label text-mono-label font-normal text-primary"
      {...p}
    />
  ),
  td: (p: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className="border-b border-primary/10 p-4 font-mono-data text-mono-data text-on-surface-variant"
      {...p}
    />
  ),
  blockquote: (p: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-8 border-l-2 border-secondary pl-6 font-body-lg text-body-lg italic text-on-surface-variant"
      {...p}
    />
  ),
  hr: () => <hr className="my-12 border-primary/20" />,
};

export const mdxComponents = {
  ...prose,
  MetricBox,
  MetricGrid,
  StackChips,
  Callout,
  GlassBox,
  ArchDiagram,
  Figure,
  Chart,
};
