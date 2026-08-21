import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllWork, getWork } from "@/lib/work";
import { mdxComponents } from "@/components/mdx";

export function generateStaticParams() {
  return getAllWork().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const work = getWork(params.slug);
  if (!work) return {};
  return { title: work.title, description: work.oneLiner };
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const work = getWork(params.slug);
  if (!work) notFound();

  return (
    <article className="mx-auto max-w-7xl px-gutter md:px-margin pb-section-gap pt-32 sm:pt-40">
      <Link
        href="/work"
        className="mb-12 inline-flex items-center gap-2 font-mono-label text-mono-label text-on-surface-variant transition-colors hover:text-primary"
      >
        <span aria-hidden>←</span> BACK TO [01] WORK
      </Link>

      {/* Document header */}
      <header className="relative">
        <div className="grid grid-cols-1 items-end gap-gutter md:grid-cols-12">
          <div className="flex flex-col justify-end pb-4 font-mono-label text-mono-label text-primary md:col-span-3 md:border-r md:border-primary/20">
            <span className="mb-2 block">{work.index}</span>
            <span className="text-on-surface-variant">
              STATUS: {work.status.toUpperCase()}
            </span>
          </div>
          <div className="pb-4 md:col-span-9 md:pl-gutter">
            <h1 className="mb-4 font-display-lg text-display-lg text-primary">
              {work.title}
            </h1>
            <p className="font-headline-lg-italic text-headline-lg-italic italic text-on-surface-variant">
              {work.oneLiner}
            </p>
          </div>
        </div>

        {/* Stack strip */}
        <div className="mt-4 border-y border-primary/20 py-8">
          <span className="mb-4 block font-mono-label text-mono-label text-on-surface-variant">
            STACK
          </span>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono-data text-mono-data text-secondary">
            {work.stack.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-secondary" aria-hidden />
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Action links */}
        <div className="mt-8 flex flex-wrap gap-4">
          {work.demo && (
            <a
              href={work.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-secondary px-6 py-3 font-mono-label text-mono-label uppercase tracking-wider text-secondary transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              Live Demo <span aria-hidden>↗</span>
            </a>
          )}
          {work.github && (
            <a
              href={work.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 font-mono-label text-mono-label uppercase tracking-wider text-on-surface-variant transition-colors hover:text-primary"
            >
              View Source <span aria-hidden>↗</span>
            </a>
          )}
        </div>
      </header>

      {/* MDX body */}
      <div className="mx-auto mt-section-gap max-w-3xl">
        <MDXRemote source={work.content} components={mdxComponents} />
      </div>
    </article>
  );
}
