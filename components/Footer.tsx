const LINKS = [
  { label: "EMAIL", href: "mailto:chiragrvijay@gmail.com" },
  { label: "GITHUB", href: "https://github.com/chirag4862" },
  { label: "LINKEDIN", href: "https://linkedin.com/in/chirag-vijay-b55b361a5" },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-primary/20 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-margin py-section-gap max-md:px-gutter max-md:pb-28 md:flex-row md:items-center">
        <div className="font-mono-label text-mono-label text-on-surface-variant">
          COLOPHON: TYPESET IN INTER &amp; LITERATA. © {new Date().getFullYear()}
        </div>
        <nav className="flex gap-8" aria-label="Social">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="font-mono-label text-mono-label text-on-surface-variant underline underline-offset-4 transition-colors hover:text-secondary"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
