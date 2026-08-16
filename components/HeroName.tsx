"use client";

import { useEffect, useState } from "react";
import ScatterText from "./originkit/ScatterText";

// Hero signature: the name as proper-case dots (samples real type, so "CHIRAG
// VIJAY" renders in caps). Static until the cursor comes near, then it scatters
// and settles. Mount-gated so SSR + first client render show the serif name
// (no hydration mismatch, clean no-JS/SEO fallback), then swap to the scatter.
export function HeroName() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="mx-auto flex h-[clamp(140px,26vw,320px)] w-full max-w-4xl items-center justify-center">
      {mounted ? (
        <ScatterText text="CHIRAG VIJAY" color="#F5F5F5" cursorRadius={95} />
      ) : (
        <span className="font-display text-[clamp(3rem,10vw,7rem)] italic leading-none text-text">
          Chirag Vijay
        </span>
      )}
    </div>
  );
}
