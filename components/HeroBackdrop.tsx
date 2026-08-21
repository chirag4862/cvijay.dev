"use client";

import { useEffect, useState } from "react";
import BlackHole from "./originkit/BlackHole";

/**
 * Faint accretion-disk backdrop for the hero. Mount-gated (no SSR canvas) and
 * frozen under prefers-reduced-motion. A radial scrim keeps the headline legible.
 */
export function HeroBackdrop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 opacity-[0.55]">
        <BlackHole
          showCenter={false}
          particleCount={650}
          particleSize={2}
          colors={["#b9c8de", "#e5e2e3", "#85d3dc"]}
          outerRadius={92}
          trail={44}
          orbitSpeed={2.4}
          tilt={18}
          tiltSideway={150}
          style={{ background: "transparent" }}
        />
      </div>
      {/* Contrast scrim: darkens the center third behind the headline */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 62% at 50% 50%, rgba(19,19,20,0.78) 0%, rgba(19,19,20,0.25) 55%, transparent 82%)",
        }}
      />
    </div>
  );
}
