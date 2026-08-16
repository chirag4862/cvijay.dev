import { StackChips } from "./ui";

const CORE_STACK = [
  "Python",
  "LangChain",
  "FastAPI",
  "Azure OpenAI",
  "ChromaDB",
  "Docker",
];

const LINKS = [
  { label: "Email", href: "mailto:chiragrvijay@gmail.com", text: "chiragrvijay@gmail.com" },
  { label: "GitHub", href: "https://github.com/chirag4862", text: "chirag4862" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/chirag-vijay-b55b361a5",
    text: "chirag-vijay",
  },
];

export function ContactBar() {
  return (
    <div className="glass glass-rim rounded-card p-7 sm:p-9">
      <div className="grid gap-10 sm:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="max-w-lg text-base leading-relaxed text-text/90">
            I build AI systems that have to survive real users, not just a
            demo. Lately that means retrieval pipelines that cite their sources
            (Lexora) and vision models that turn messy documents into clean,
            structured data (DocLayout-YOLO). I like the unglamorous parts —
            evals, latency, the numbers that decide whether a model actually
            works. Currently an AI/ML Engineer at TCS iON.
          </p>
          <div className="mt-6">
            <span className="ref-index">CORE STACK</span>
            <div className="mt-3">
              <StackChips items={CORE_STACK} />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8">
          <ul className="flex flex-col gap-3">
            {LINKS.map((l) => (
              <li key={l.label} className="flex items-baseline justify-between gap-4">
                <span className="text-2xs uppercase tracking-wider text-muted">
                  {l.label}
                </span>
                <a
                  href={l.href}
                  className="font-mono text-sm text-text underline-offset-4 transition-colors hover:text-steel hover:underline"
                >
                  {l.text}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-steel opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-steel" />
            </span>
            <span className="text-sm text-text">
              Available for full-time roles
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
