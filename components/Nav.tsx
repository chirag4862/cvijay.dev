"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/log", label: "Writing" },
];

export function Nav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="glass-nav glass-rim glass-rim-nav flex items-center gap-1 rounded-full px-2 py-2"
      >
        <Link
          href="/"
          className="px-3 py-1.5 font-display text-lg italic leading-none text-text"
        >
          cvijay
          <span className="text-steel">.dev</span>
        </Link>
        <span className="mx-1 h-4 w-px bg-hairline" aria-hidden />
        <ul className="flex items-center gap-0.5">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-xs transition-colors duration-200 ${
                    active
                      ? "bg-white/[0.06] text-text"
                      : "text-muted hover:text-text"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
