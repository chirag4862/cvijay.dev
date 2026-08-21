import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const WORK_DIR = path.join(process.cwd(), "content", "work");

export type WorkMeta = {
  slug: string;
  index: string; // reference-index tag, e.g. "[LEX-01]"
  title: string;
  oneLiner: string;
  stack: string[];
  demo?: string;
  github?: string;
  status: string;
  order: number;
  /** Up to two headline metrics for the index card, mirrored from the body evidence. */
  metrics?: { label: string; value: string }[];
};

export type Work = WorkMeta & { content: string };

function readDir(): string[] {
  if (!fs.existsSync(WORK_DIR)) return [];
  return fs.readdirSync(WORK_DIR).filter((f) => f.endsWith(".mdx"));
}

function toMeta(file: string): WorkMeta {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(WORK_DIR, file), "utf8");
  const { data } = matter(raw);
  return {
    slug,
    index: String(data.index ?? ""),
    title: String(data.title ?? slug),
    oneLiner: String(data.oneLiner ?? ""),
    stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
    demo: data.demo ? String(data.demo) : undefined,
    github: data.github ? String(data.github) : undefined,
    status: String(data.status ?? ""),
    order: Number(data.order ?? 99),
    metrics: Array.isArray(data.metrics)
      ? data.metrics
          .slice(0, 2)
          .map((m: { label?: unknown; value?: unknown }) => ({
            label: String(m.label ?? ""),
            value: String(m.value ?? ""),
          }))
      : undefined,
  };
}

export function getAllWork(): WorkMeta[] {
  return readDir()
    .map(toMeta)
    .sort((a, b) => a.order - b.order);
}

export function getWork(slug: string): Work | null {
  const file = path.join(WORK_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { content } = matter(raw);
  return { ...toMeta(`${slug}.mdx`), content };
}
