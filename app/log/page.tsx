import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/log";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Build-in-public notes on shipping RAG and document-AI systems — evaluation, retrieval, and the trade-offs behind them.",
};

export default function LogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-28 pt-32 sm:px-8 sm:pt-40">
      <Reveal>
        <p className="ref-index mb-6">§ WRITING</p>
        <h1 className="font-display text-[2.6rem] italic leading-[1.02] text-text sm:text-[4rem]">
          The log.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          Notes from building in public — mostly about making AI systems
          measurable enough to improve on purpose.
        </p>
      </Reveal>

      {posts.length === 0 ? (
        <Reveal>
          <p className="mt-16 text-sm text-muted">
            First post is in progress. Check back soon.
          </p>
        </Reveal>
      ) : (
        <ul className="mt-14 flex flex-col divide-y divide-hairline border-y border-hairline">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * 0.06}>
              <Link href={`/log/${post.slug}`} className="group block py-7">
                <div className="flex items-baseline justify-between gap-6">
                  <h2 className="max-w-2xl text-lg text-text transition-colors group-hover:text-steel">
                    {post.title}
                  </h2>
                  <span className="shrink-0 font-mono text-2xs text-muted">
                    {formatDate(post.date)}
                  </span>
                </div>
                {post.summary && (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {post.summary}
                  </p>
                )}
              </Link>
            </Reveal>
          ))}
        </ul>
      )}
    </div>
  );
}
