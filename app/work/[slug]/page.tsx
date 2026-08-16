import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllWork, getWork } from "@/lib/work";
import { mdxComponents } from "@/components/mdx";
import { StackChips } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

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

  const links = [
    work.demo && { label: "Live demo", href: work.demo },
    work.github && { label: "GitHub", href: work.github },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <article className="mx-auto max-w-3xl px-5 pb-28 pt-32 sm:px-8 sm:pt-40">
      <Reveal>
        <Link
          href="/work"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
        >
          <span aria-hidden>←</span> Work
        </Link>

        <p className="ref-index mb-4">{work.index}</p>
        <h1 className="font-display text-[2.6rem] italic leading-[1.02] text-text sm:text-[3.5rem]">
          {work.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-snug text-muted">
          {work.oneLiner}
        </p>
        <div className="mt-6">
          <StackChips items={work.stack} />
        </div>
      </Reveal>

      <div className="mt-4">
        <MDXRemote source={work.content} components={mdxComponents} />
      </div>

      <section className="mt-14 flex flex-col gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-steel" aria-hidden />
          {work.status}
        </p>
        {links.length > 0 && (
          <ul className="flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass glass-rim inline-flex rounded-full px-4 py-2 text-sm text-text transition-transform duration-200 ease-spring hover:-translate-y-0.5"
                >
                  {l.label} <span aria-hidden className="ml-1 text-muted">↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
