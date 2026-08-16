"use client";

// Canvas dot-scatter of arbitrary text (proper case, any font). Samples the
// rendered glyphs into dots, then runs a small particle loop: dots sit at their
// "home" pixels and only move when the cursor comes near, springing back after.
// Idle = no rAF (drawn once). Reduced motion = static dots, no interaction.
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type Pt = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number };

type Props = {
  text?: string;
  color?: string;
  cursorRadius?: number;
  fontWeight?: number;
  fontFamily?: string;
  style?: React.CSSProperties;
};

export default function ScatterText({
  text = "CHIRAG VIJAY",
  color = "#F5F5F5",
  cursorRadius = 95,
  fontWeight = 800,
  // Concrete stack — canvas ctx.font cannot resolve CSS variables like
  // var(--font-inter); a var() string silently falls back to 10px.
  fontFamily = "system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
  style,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion() ?? false;
  const ptsRef = useRef<Pt[]>([]);
  const sizeRef = useRef({ w: 0, h: 0 });
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d")!;

    const draw = () => {
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (const p of ptsRef.current) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const build = () => {
      const W = Math.max(1, wrap.clientWidth);
      const H = Math.max(1, wrap.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w: W, h: H };

      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const octx = off.getContext("2d")!;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      let fs = Math.min(H * 0.78, W * 0.5);
      const measure = () => {
        octx.font = `${fontWeight} ${fs}px ${fontFamily}`;
        return octx.measureText(text).width;
      };
      while (measure() > W * 0.92 && fs > 10) fs -= 3;
      octx.fillStyle = "#fff";
      octx.fillText(text, W / 2, H / 2);

      const data = octx.getImageData(0, 0, W, H).data;
      const step = Math.max(4, Math.round(fs / 20));
      const pts: Pt[] = [];
      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (data[(y * W + x) * 4 + 3] > 130) {
            pts.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, r: step * 0.34 });
          }
        }
      }
      ptsRef.current = pts;
      draw();
    };

    build();
    // Re-sample once fonts are ready so dots trace the real typeface, not fallback.
    (document as any).fonts?.ready?.then(build).catch(() => {});

    const ro = new ResizeObserver(build);
    ro.observe(wrap);

    if (reduce) {
      return () => ro.disconnect();
    }

    let raf = 0;
    let running = false;
    const R = cursorRadius;
    const R2 = R * R;

    const tick = () => {
      const pts = ptsRef.current;
      const m = mouseRef.current;
      let moving = false;
      for (const p of pts) {
        if (m.active) {
          const dx = p.x - m.x;
          const dy = p.y - m.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / R) * 5.5;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.vx += (p.hx - p.x) * 0.055;
        p.vy += (p.hy - p.y) * 0.055;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;
        if (
          Math.abs(p.vx) > 0.05 ||
          Math.abs(p.vy) > 0.05 ||
          Math.abs(p.x - p.hx) > 0.4 ||
          Math.abs(p.y - p.hy) > 0.4
        )
          moving = true;
      }
      draw();
      if (moving || m.active) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
      kick();
    };
    const onLeave = () => {
      mouseRef.current.active = false;
      kick();
    };
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [text, color, cursorRadius, fontWeight, fontFamily, reduce]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={text}
      style={{ position: "relative", width: "100%", height: "100%", ...style }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: "block", width: "100%", height: "100%", cursor: reduce ? "default" : "pointer" }}
      />
    </div>
  );
}
