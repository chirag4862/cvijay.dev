import Link from "next/link";
import { getAllWork } from "@/lib/work";
import { getAllPosts, formatDate } from "@/lib/log";
import { WorkCard } from "@/components/WorkCard";
import { ContactBar } from "@/components/ContactBar";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";
import { HeroName } from "@/components/HeroName";
import { HeroThesis } from "@/components/HeroThesis";

export default function Home() {
  const work = getAllWork();
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-page px-5 pb-28 sm:px-8">
      {/* ---- Hero: editorial poster over the living aurora ---- */}
      <section className="flex min-h-[100dvh] flex-col items-center justify-center pb-12 pt-28 text-center">
        <p className="ref-index mb-6 text-center">AI ENGINEER</p>

        <h1 className="sr-only">Chirag Vijay — AI/ML Engineer</h1>
        <HeroName />

        <div className="mt-6 w-full">
          <HeroThesis />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/work"
            className="group inline-flex items-center gap-3 rounded-full bg-steel py-2.5 pl-6 pr-2.5 text-sm font-medium text-ink transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
          >
            See work
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink/15 transition-transform duration-300 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              →
            </span>
          </Link>
          <a
            href="mailto:chiragrvijay@gmail.com"
            className="glass glass-rim rounded-full px-5 py-2.5 text-sm text-text transition-transform duration-300 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Say hi
          </a>
          <span className="glass glass-rim ml-1 inline-flex items-center gap-2 rounded-full px-4 py-2 text-2xs uppercase tracking-wider text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-steel opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-steel" />
            </span>
            Available
          </span>
        </div>

        <p className="mt-10 font-script text-2xl text-muted/80">
          I make machines that read, think, and (mostly) tell the truth.
        </p>
      </section>

      {/* ---- Selected work ---- */}
      <section className="pt-6 sm:pt-10">
        <Reveal>
          <SectionHeading index="01" title="Selected work" />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {work.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <WorkCard project={p} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
            Systems I&apos;ve built and evaluated end to end — each with the
            architecture and the real numbers behind it.
          </p>
        </Reveal>
      </section>

      {/* ---- Writing ---- */}
      <section className="pt-20 sm:pt-28">
        <Reveal>
          <SectionHeading index="02" title="Writing" />
        </Reveal>
        <ul className="flex flex-col divide-y divide-hairline border-y border-hairline">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 0.06}>
              <Link
                href={`/log/${post.slug}`}
                className="group flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <span className="max-w-xl text-base text-text transition-colors group-hover:text-steel">
                  {post.title}
                </span>
                <span className="shrink-0 font-mono text-2xs text-muted">
                  {formatDate(post.date)}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <Reveal>
          <Link
            href="/log"
            className="mt-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
          >
            All writing <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </section>

      {/* ---- About / contact ---- */}
      <section id="contact" className="pt-20 sm:pt-28">
        <Reveal>
          <SectionHeading index="03" title="About & contact" />
        </Reveal>
        <Reveal delay={0.06}>
          <ContactBar />
        </Reveal>
      </section>
    </div>
  );
}
