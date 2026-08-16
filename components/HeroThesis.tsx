"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const TEXT = "I build AI that survives real users.";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DURATION_MS = 3000;

// The styled resting state — keeps the gradient accent on "survive".
function Styled({ className }: { className: string }) {
  return (
    <p className={className}>
      I build AI that{" "}
      <span className="accent-word font-display italic">survives</span> real
      users.
    </p>
  );
}

// One-time left-to-right scramble reveal, then the styled line. No Intersection
// or ResizeObserver, so it never re-fires on scroll/resize; runs exactly once.
export function HeroThesis() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [display, setDisplay] = useState(TEXT);
  const [done, setDone] = useState(false);
  const started = useRef(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || reduce || started.current) return;
    started.current = true;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      const eased = 1 - (1 - t) * (1 - t); // ease-out so the tail settles gently
      const revealed = Math.floor(eased * TEXT.length);
      let out = "";
      for (let i = 0; i < TEXT.length; i++) {
        const c = TEXT[i];
        out += i < revealed || c === " " || c === "." ? c : GLYPHS[(Math.random() * 26) | 0];
      }
      setDisplay(out);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mounted, reduce]);

  const cls =
    "mx-auto max-w-2xl text-center text-2xl font-light leading-[1.15] text-text/90 sm:text-[2.5rem]";

  if (!mounted || reduce || done) return <Styled className={cls} />;
  return (
    <p className={cls} aria-label={TEXT}>
      {display}
    </p>
  );
}
