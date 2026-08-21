import type { Metadata } from "next";
import Link from "next/link";
import { getAllWork } from "@/lib/work";
import { SectionLabel } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies: Lexora (RAG legal research) and DocLayout-YOLO (document layout detection). Architecture and real evaluation numbers.",
};

export default function WorkPage() {
  const work = getAllWork();

  return (
    <div className="mx-auto max-w-7xl px-gutter md:px-margin pb-section-gap pt-32 sm:pt-40">
      {/* Section header */}
      <div className="mb-section-gap">
        <SectionLabel index="SECTION_01 // INDEX" className="mb-8" />
        <h1 className="font-display-lg text-display-lg text-on-surface">
          [01] Selected_Works
        </h1>
        <p className="mt-8 max-w-2xl border-l border-primary/20 pl-6 font-body-lg text-body-lg text-on-surface-variant">
          Systems I&apos;ve built and evaluated end to end — each with the
          architecture and the real numbers behind it.
        </p>
      </div>

      {/* Project entries */}
      <div className="grid grid-cols-12 gap-gutter">
        {work.map((p, i) => (
          <Reveal
            as="article"
            key={p.slug}
            className="group relative col-span-12 border border-primary/20 bg-surface-container-lowest p-8 transition-colors duration-300 hover:bg-surface-container-low lg:col-span-10 lg:col-start-2"
          >
            <div className="absolute right-8 top-8 font-mono-label text-mono-label text-secondary opacity-70 transition-opacity group-hover:opacity-100">
              {p.index}
            </div>
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 md:col-span-8">
                <span className="mb-4 inline-block border border-primary/20 bg-surface-dim px-2 py-1 font-mono-data text-mono-data text-on-surface-variant">
                  STATUS: {p.status.toUpperCase()}
                </span>
                <h2 className="mb-6 font-headline-lg text-headline-lg text-on-surface">
                  <Link
                    href={`/work/${p.slug}`}
                    className="transition-colors hover:text-secondary"
                  >
                    {p.title}
                  </Link>
                </h2>
                <p className="mb-8 max-w-xl font-body-md text-body-md leading-relaxed text-on-surface-variant">
                  {p.oneLiner}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href={`/work/${p.slug}`}
                    className="inline-flex items-center gap-2 border border-secondary px-6 py-3 font-mono-label text-mono-label text-secondary transition-colors hover:bg-secondary hover:text-on-secondary"
                  >
                    [{String(i + 1).padStart(2, "0")}] READ_CASE_STUDY →
                  </Link>
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 font-mono-label text-mono-label text-primary transition-colors hover:text-secondary"
                    >
                      [LIVE_DEMO] <span aria-hidden>↗</span>
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 font-mono-label text-mono-label text-primary transition-colors hover:text-secondary"
                    >
                      [GITHUB] <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right column: metrics + stack */}
              <div className="col-span-12 flex flex-col gap-8 border-t border-primary/20 pt-8 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                {p.metrics && p.metrics.length > 0 && (
                  <div className="grid grid-cols-2 border border-primary/20">
                    {p.metrics.map((m, mi) => (
                      <div
                        key={m.label}
                        className={`flex flex-col gap-1 p-4 ${
                          mi === 0 ? "border-r border-primary/20" : ""
                        }`}
                      >
                        <span className="font-mono-label text-mono-label uppercase text-on-surface-variant">
                          {m.label}
                        </span>
                        <span className="font-mono-data text-mono-data text-secondary">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                <div>
                  <h3 className="mb-4 border-b border-primary/20 pb-2 font-mono-label text-mono-label text-primary/60">
                    STACK // ARCHITECTURE
                  </h3>
                  <ul className="flex flex-col gap-2 font-mono-data text-mono-data text-on-surface-variant">
                    {p.stack.slice(0, 5).map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 bg-secondary" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
