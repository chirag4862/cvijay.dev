import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost, formatDate } from "@/lib/log";
import { mdxComponents } from "@/components/mdx";
import { Reveal } from "@/components/Reveal";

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

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-5 pb-28 pt-32 sm:px-8 sm:pt-40">
      <Reveal>
        <Link
          href="/log"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
        >
          <span aria-hidden>←</span> Writing
        </Link>

        <p className="ref-index mb-4">{formatDate(post.date)}</p>
        <h1 className="font-display text-[2.4rem] italic leading-[1.05] text-text sm:text-[3rem]">
          {post.title}
        </h1>
      </Reveal>

      <div className="mt-4">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>
    </article>
  );
}
