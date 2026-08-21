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
    <div className="mx-auto max-w-7xl px-gutter md:px-margin pb-section-gap pt-32 sm:pt-40">
      {/* Header */}
      <header className="mb-24 grid grid-cols-12 gap-gutter">
        <div className="col-span-12 flex items-start border-t border-primary/20 pt-2 md:col-span-2">
          <span className="font-mono-label text-mono-label text-on-surface-variant">
            LOG_INDEX // {new Date().getFullYear()}
          </span>
        </div>
        <div className="col-span-12 border-t border-primary/20 pt-8 md:col-span-10">
          <h1 className="mb-6 font-display-lg text-display-lg text-primary">
            Log Archive
          </h1>
          <p className="max-w-3xl font-body-lg text-body-lg text-on-surface-variant">
            Notes from building in public — mostly about making AI systems
            measurable enough to improve on purpose.
          </p>
        </div>
      </header>

      {posts.length === 0 ? (
        <p className="font-body-md text-body-md text-on-surface-variant">
          First entry is in progress. Check back soon.
        </p>
      ) : (
        <div className="border-t border-primary/20">
          {posts.map((post, i) => (
            <Reveal
              as="article"
              key={post.slug}
              className="group grid grid-cols-12 gap-gutter border-b border-primary/20 py-8 transition-colors duration-300 hover:bg-surface-container-low"
            >
              <div className="col-span-12 flex flex-col gap-2 md:col-span-2">
                <span className="font-mono-label text-mono-label text-secondary">
                  {formatDate(post.date).toUpperCase()}
                </span>
                <span className="font-mono-label text-mono-label text-on-surface-variant">
                  [ENTRY_{String(posts.length - i).padStart(3, "0")}]
                </span>
              </div>
              <div className="col-span-12 md:col-span-10">
                <Link
                  href={`/log/${post.slug}`}
                  className="block transition-all duration-300 group-hover:md:pl-4"
                >
                  <h2 className="mb-4 font-headline-lg text-headline-lg text-primary transition-colors group-hover:text-secondary">
                    {post.title}
                  </h2>
                  {post.summary && (
                    <p className="max-w-3xl font-body-md text-body-md text-on-surface-variant">
                      {post.summary}
                    </p>
                  )}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
