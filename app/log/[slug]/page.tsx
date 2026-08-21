import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost, formatDate } from "@/lib/log";
import { mdxComponents } from "@/components/mdx";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const mins = readingTime(post.content);

  return (
    <div className="technical-bg">
      <article className="mx-auto grid max-w-7xl grid-cols-12 items-start gap-gutter px-gutter md:px-margin pb-section-gap pt-32 sm:pt-40">
        {/* Left citation column */}
        <aside className="col-span-2 hidden lg:block">
          <div className="sticky top-40 flex flex-col gap-8 border-l border-primary/20 pl-4">
            <Link
              href="/log"
              className="inline-flex items-center font-mono-label text-mono-label text-on-surface-variant transition-colors hover:text-primary"
            >
              <span aria-hidden className="mr-2">
                ←
              </span>
              BACK TO [02] WRITING
            </Link>
            <div className="flex flex-col gap-2">
              <span className="font-mono-label text-mono-label text-primary/60">
                DATE
              </span>
              <span className="font-mono-label text-mono-label text-on-surface">
                {formatDate(post.date).toUpperCase()}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono-label text-mono-label text-primary/60">
                READING_TIME
              </span>
              <span className="font-mono-label text-mono-label text-on-surface">
                {mins} MIN
              </span>
            </div>
          </div>
        </aside>

        {/* Article */}
        <div className="col-span-12 flex flex-col gap-12 lg:col-span-8">
          <header className="flex flex-col items-start gap-6 border-b border-primary/20 pb-12">
            <div className="flex items-center gap-4">
              <div className="h-px w-8 bg-secondary" />
              <span className="font-mono-label text-mono-label uppercase tracking-widest text-secondary">
                {formatDate(post.date)}
              </span>
            </div>
            <h1 className="max-w-4xl font-display-lg text-display-lg leading-tight text-on-background">
              {post.title}
            </h1>
            {/* Mobile meta */}
            <div className="flex flex-wrap gap-6 border-t border-primary/10 pt-6 lg:hidden">
              <span className="font-mono-label text-mono-label text-on-surface-variant">
                {mins} MIN READ
              </span>
            </div>
          </header>

          <div className="mdx-prose">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>
        </div>

        <div className="col-span-2 hidden lg:block" />
      </article>
    </div>
  );
}
