import Link from "next/link";
import { getAllWork } from "@/lib/work";
import { getAllPosts, formatMonthYear } from "@/lib/log";
import { SectionLabel } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { HeroBackdrop } from "@/components/HeroBackdrop";

const CORE_STACK = [
  "Python",
  "LangChain",
  "FastAPI",
  "Azure OpenAI",
  "ChromaDB",
  "Docker",
];

export default function Home() {
  const work = getAllWork();
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* ---- Hero ---- */}
      <section
        id="hero"
        className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden border-b border-primary/20 px-gutter md:px-margin pb-12 pt-24"
      >
        <HeroBackdrop />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 gap-gutter">
          <div className="col-span-12 md:col-span-2">
            <div className="font-mono-label text-mono-label leading-relaxed text-primary">
              [INIT_SEQUENCE]
              <br />
              VOL.01 // {new Date().getFullYear()}
            </div>
          </div>

          <div className="col-span-12 flex flex-col justify-center py-12 md:col-span-8">
            <Reveal as="h1" blur={false} delay={0.05} className="font-display-lg text-display-lg text-on-surface">
              I make machines that read, think, and (mostly) tell the truth.
            </Reveal>
            <Reveal blur={false} delay={0.2} className="mt-8 flex flex-col items-start gap-8 md:flex-row">
              <div className="mt-4 hidden h-px w-12 bg-primary/40 md:block" />
              <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
                I build AI systems that have to survive real users, not just a
                demo — retrieval that cites its sources (Lexora) and vision
                models that turn messy documents into clean, structured data
                (DocLayout-YOLO).
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 hidden items-end justify-end md:col-span-2 md:flex">
            <a
              href="#work"
              className="font-mono-label text-mono-label text-secondary transition-opacity hover:opacity-70"
            >
              [SCROLL_DOWN]
            </a>
          </div>
        </div>
      </section>

      {/* ---- [01] Selected Work ---- */}
      <section
        id="work"
        className="mx-auto w-full max-w-7xl border-b border-primary/20 px-gutter md:px-margin py-section-gap"
      >
        <div className="mb-16 grid grid-cols-12 gap-gutter">
          <SectionLabel index="SECTION_01" className="col-span-12 md:col-span-2" />
          <div className="col-span-12 md:col-span-10">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Selected Works
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-12">
          {work.map((p, i) => (
            <Reveal key={p.slug}>
              <div className="group grid grid-cols-12 gap-gutter border border-primary/20 bg-surface-container-low p-8 transition-colors duration-300 hover:border-secondary/50">
                <div className="col-span-12 flex justify-between md:col-span-3 md:flex-col">
                  <span className="font-mono-label text-mono-label text-on-surface-variant">
                    [ENTRY_{String(i + 1).padStart(2, "0")}]
                  </span>
                  <span className="font-mono-data text-mono-data text-secondary">
                    {p.index}
                  </span>
                </div>
                <div className="col-span-12 flex flex-col justify-between md:col-span-9">
                  <div>
                    <h3 className="mb-4 font-headline-lg-italic text-headline-lg-italic italic text-on-surface">
                      <Link
                        href={`/work/${p.slug}`}
                        className="transition-colors hover:text-secondary"
                      >
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mb-12 max-w-3xl font-body-lg text-body-lg text-on-surface-variant">
                      {p.oneLiner}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between gap-6 border-t border-primary/10 pt-8 md:flex-row md:items-center">
                    <span className="font-mono-data text-mono-data text-on-surface-variant">
                      {p.status}
                    </span>
                    <div className="flex gap-4">
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-primary px-4 py-2 font-mono-label text-mono-label text-primary transition-colors hover:bg-primary hover:text-background"
                        >
                          [LIVE DEMO]
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center font-mono-label text-mono-label text-on-surface-variant transition-colors hover:text-secondary"
                        >
                          [GITHUB] <span aria-hidden className="ml-1">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- [02] Log Archive ---- */}
      <section
        id="writing"
        className="mx-auto w-full max-w-7xl border-b border-primary/20 px-gutter md:px-margin py-section-gap"
      >
        <div className="mb-16 grid grid-cols-12 gap-gutter">
          <SectionLabel index="SECTION_02" className="col-span-12 md:col-span-2" />
          <div className="col-span-12 md:col-span-10">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Log Archive
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 md:col-span-2" />
          <div className="col-span-12 md:col-span-10">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/log/${post.slug}`}
                className="group flex flex-col justify-between border-b border-primary/10 py-8 transition-colors hover:border-secondary/50 md:flex-row md:items-center"
              >
                <div className="mb-4 md:mb-0">
                  <span className="mb-2 block font-headline-lg-italic text-headline-lg-italic italic text-on-surface transition-colors group-hover:text-secondary">
                    {post.title}
                  </span>
                  {post.summary && (
                    <p className="max-w-2xl font-body-md text-body-md text-on-surface-variant">
                      {post.summary}
                    </p>
                  )}
                </div>
                <div className="shrink-0 font-mono-data text-mono-data text-primary/60 md:text-right">
                  [{formatMonthYear(post.date)}]
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- [03] About ---- */}
      <section
        id="about"
        className="mx-auto w-full max-w-7xl px-gutter md:px-margin py-section-gap"
      >
        <div className="mb-16 grid grid-cols-12 gap-gutter">
          <SectionLabel index="SECTION_03" className="col-span-12 md:col-span-2" />
          <div className="col-span-12 md:col-span-10">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              About [CHIRAG]
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 md:col-span-2" />
          <div className="col-span-12 md:col-span-5">
            <p className="mb-8 font-body-lg text-body-lg text-on-surface-variant">
              I build AI systems that have to survive real users, not just a
              demo. Lately that means retrieval pipelines that cite their
              sources (Lexora) and vision models that turn messy documents into
              clean, structured data (DocLayout-YOLO). I like the unglamorous
              parts — evals, latency, the numbers that decide whether a model
              actually works. Currently an AI/ML Engineer at TCS iON.
            </p>
            <div className="mb-8">
              <div className="mb-4 font-mono-label text-mono-label text-primary">
                CORE STACK
              </div>
              <ul className="grid grid-cols-2 gap-2 font-mono-data text-mono-data text-on-surface-variant">
                {CORE_STACK.map((s) => (
                  <li key={s}>
                    <span className="mr-2 text-secondary">-</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center gap-2 font-mono-label text-mono-label text-secondary">
              <span className="block h-2 w-2 bg-secondary" /> Available for
              full-time roles.
            </div>
          </div>

          {/* Schematic node-graph figure */}
          <div className="relative col-span-12 aspect-square border border-primary/20 bg-surface-container p-4 md:col-span-4 md:col-start-9">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
              <div className="grid h-full w-full grid-cols-4 grid-rows-4 gap-1">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className={
                      i === 5
                        ? "border border-secondary bg-secondary/10"
                        : "border border-primary/30"
                    }
                  />
                ))}
              </div>
            </div>
            <div className="absolute bottom-4 right-4 font-mono-data text-mono-data text-primary/50">
              FIG. 1 // NODE GRAPH
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
