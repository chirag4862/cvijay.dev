"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import LiquidGrid from "./originkit/LiquidGrid";

// A dull embedding-field texture: a faint steel dot-grid, fixed behind all content
// (above the aurora). Idle it holds still; it ripples softly under the cursor.
// Mount-gated (client only) + frozen under reduced motion.
export function BackgroundField() {
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => setMounted(true), []);

  if (!mounted || reduce) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_30%,transparent_85%)]"
    >
      <LiquidGrid
        mode="dots"
        background="rgba(0,0,0,0)"
        lineColor="rgba(94,134,176,0.22)"
        glowColor="#7FA3C4"
        cellSize={34}
        lineWidth={1}
        radius={70}
        intensity={45}
        collide={false}
        clickRipple={false}
      />
    </div>
  );
}
