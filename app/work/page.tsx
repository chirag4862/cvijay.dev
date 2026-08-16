import type { Metadata } from "next";
import { getAllWork } from "@/lib/work";
import { WorkCard } from "@/components/WorkCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies: Lexora (RAG legal research) and DocLayout-YOLO (document layout detection). Architecture and real evaluation numbers.",
};

export default function WorkPage() {
  const work = getAllWork();
  return (
    <div className="mx-auto max-w-page px-5 pb-28 pt-32 sm:px-8 sm:pt-40">
      <Reveal>
        <p className="ref-index mb-6">§ WORK</p>
        <h1 className="max-w-3xl font-display text-[2.6rem] italic leading-[1.02] text-text sm:text-[4rem]">
          Things I&apos;ve built.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          Systems taken from idea to something real users touch. Every case
          study is the same shape: the problem, the architecture, and the
          evaluation numbers behind it.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {work.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <WorkCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
