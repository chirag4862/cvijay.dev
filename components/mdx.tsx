import Image from "next/image";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { StackChips } from "./ui";

// Lazy so Recharts (~150kB) only ships on pages whose MDX actually renders a <Chart>.
const Chart = dynamic(() => import("./Chart").then((m) => m.Chart));

/* ------------------------------------------------------------------ *
 * Drop-in MDX components. Authored once, used in any .mdx with props. *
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
    <div className="glass glass-rim rounded-card p-5">
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-2xl text-text">{value}</span>
        {baseline && (
          <span className="font-mono text-2xs text-muted line-through decoration-hairline">
            {baseline}
          </span>
        )}
      </div>
      <div className="mt-1.5 text-2xs uppercase tracking-wider text-muted">
        {label}
      </div>
      {source && <div className="mt-3 font-mono text-2xs text-steel">{source}</div>}
    </div>
  );
}

export function MetricGrid({ children }: { children: ReactNode }) {
  return (
    <div className="my-8 grid grid-cols-2 gap-4 sm:grid-cols-3">{children}</div>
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
    note: { badge: "i", color: "text-steel", ring: "border-steel/30" },
    tip: { badge: "+", color: "text-cyan", ring: "border-cyan/30" },
    warning: { badge: "!", color: "text-ember", ring: "border-ember/40" },
  }[type];
  return (
    <div
      className={`glass glass-rim my-6 flex gap-4 rounded-card border ${tone.ring} p-5`}
    >
      <span
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${tone.ring} font-mono text-sm ${tone.color}`}
        aria-hidden
      >
        {tone.badge}
      </span>
      <div className="text-sm leading-relaxed text-text/85 [&>p]:m-0">
        {children}
      </div>
    </div>
  );
}

export function GlassBox({ children }: { children: ReactNode }) {
  return <div className="glass glass-rim my-6 rounded-card p-6">{children}</div>;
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
    <ol className="my-8 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0">
      {items.map((s, i) => (
        <li key={s.label} className="flex items-stretch sm:flex-1">
          <div className="glass glass-rim flex w-full flex-col justify-center gap-1 rounded-card px-4 py-3.5">
            <span className="font-mono text-2xs text-steel">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-sm text-text">{s.label}</span>
            {s.desc && <span className="text-2xs text-muted">{s.desc}</span>}
          </div>
          {i < items.length - 1 && (
            <div
              aria-hidden
              className="flex items-center justify-center px-1 text-muted sm:px-2"
            >
              <span className="sm:hidden">↓</span>
              <span className="hidden sm:inline">→</span>
            </div>
          )}
        </li>
      ))}
    </ol>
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
      <div className="glass-rim overflow-hidden rounded-card">
        <Image
          src={src}
          alt={alt ?? caption ?? ""}
          width={width}
          height={height}
          className="h-auto w-full"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-2xs text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}

/* ---- Prose defaults, shared by every MDX surface ---- */
const prose = {
  h2: (p: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="mt-12 font-display text-[1.7rem] italic leading-tight text-text" {...p} />
  ),
  h3: (p: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mt-8 text-lg font-medium text-text" {...p} />
  ),
  p: (p: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mt-5 text-base leading-relaxed text-text/85" {...p} />
  ),
  ul: (p: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mt-5 flex flex-col gap-2 pl-5" {...p} />
  ),
  ol: (p: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="mt-5 flex list-decimal flex-col gap-2 pl-5" {...p} />
  ),
  li: (p: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="list-disc text-base leading-relaxed text-text/85" {...p} />
  ),
  strong: (p: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-text" {...p} />
  ),
  a: (p: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-steel underline underline-offset-4 hover:text-glow" {...p} />
  ),
  code: (p: React.HTMLAttributes<HTMLElement>) => (
    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-steel" {...p} />
  ),
  hr: () => <hr className="my-10 border-hairline" />,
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
