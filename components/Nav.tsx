"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const links = [
  { href: "/work", label: "[01] Work", short: "Work", match: "/work" },
  { href: "/log", label: "[02] Writing", short: "Writing", match: "/log" },
  { href: "/#about", label: "[03] About", short: "About", match: "__about" },
];

const icons: Record<string, ReactNode> = {
  "/work": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <rect x="4" y="4" width="16" height="6" /><rect x="4" y="14" width="16" height="6" />
    </svg>
  ),
  "/log": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M6 4h9l3 3v13H6z" /><path d="M9 11h6M9 15h5" />
    </svg>
  ),
  "__about": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <circle cx="12" cy="8" r="3" /><path d="M6 20c0-3.3 2.7-5 6-5s6 1.7 6 5" />
    </svg>
  ),
};

export function Nav() {
  const pathname = usePathname();
  const isActive = (match: string) =>
    match !== "__about" && pathname.startsWith(match);

  return (
    <>
      {/* Top app bar — full wordmark + inline links on desktop, short wordmark on mobile */}
      <header className="fixed left-0 top-0 z-40 w-full border-b border-primary/20 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-margin py-gutter max-md:px-gutter max-md:py-4">
          <Link
            href="/"
            className="font-headline-lg uppercase tracking-tighter text-primary"
          >
            <span className="md:hidden">CHIRAG_VIJAY</span>
            <span className="hidden text-headline-lg md:inline">
              CHIRAG_VIJAY <span className="text-on-surface-variant">//</span> AI_ML_ENGINEER
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden gap-8 md:flex">
            {links.map((l) => {
              const active = isActive(l.match);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`font-mono-label text-mono-label transition-colors duration-200 ${
                    active
                      ? "border-b border-secondary pb-1 font-bold text-secondary"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Bottom nav bar — mobile primary navigation */}
      <nav
        aria-label="Primary mobile"
        className="fixed bottom-0 left-0 z-40 flex w-full items-center justify-around border-t border-primary/20 bg-background/95 py-3 backdrop-blur-sm md:hidden"
      >
        {links.map((l) => {
          const active = isActive(l.match);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-1 transition-colors duration-200 ${
                active ? "text-secondary" : "text-outline hover:text-primary"
              }`}
            >
              {icons[l.match]}
              <span className="font-mono-label text-[10px]">{l.short}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
