import Link from "next/link";
import type { WorkMeta } from "@/lib/work";
import { StackChips } from "./ui";

export function WorkCard({ project }: { project: WorkMeta }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="glass glass-rim glass-hover group block rounded-card p-6 sm:p-7"
    >
      <div className="mb-5 flex items-center justify-between">
        <span className="ref-index">{project.index}</span>
        <span className="text-muted transition-transform duration-200 ease-spring group-hover:translate-x-1 group-hover:text-text">
          →
        </span>
      </div>

      <h3 className="font-display text-xl italic text-text sm:text-[2rem] sm:leading-tight">
        {project.title}
      </h3>
      <p className="mb-6 mt-2 max-w-md text-sm leading-relaxed text-muted">
        {project.oneLiner}
      </p>

      <div className="mb-6">
        <StackChips items={project.stack.slice(0, 4)} />
      </div>

      <div className="flex items-center justify-between border-t border-hairline pt-4">
        <span className="flex items-center gap-2 text-2xs uppercase tracking-wider text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-steel" aria-hidden />
          {project.status}
        </span>
        <span className="font-mono text-2xs text-muted">Case study →</span>
      </div>
    </Link>
  );
}
