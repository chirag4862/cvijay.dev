import type { Config } from "tailwindcss";

/**
 * "Technical Index" design system (Stitch redesign).
 * Editorial-brutalist: Literata serif + Inter + JetBrains Mono, steel/cyan on
 * deep ink, sharp corners, 1px structural borders. No gradients, no glow.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#131314",
        surface: "#131314",
        "surface-dim": "#131314",
        "surface-bright": "#39393a",
        "surface-container-lowest": "#0e0e0f",
        "surface-container-low": "#1b1b1c",
        "surface-container": "#201f20",
        "surface-container-high": "#2a2a2b",
        "surface-container-highest": "#353436",
        "on-background": "#e5e2e3",
        "on-surface": "#e5e2e3",
        "on-surface-variant": "#c4c6cd",
        primary: "#b9c8de",
        "primary-container": "#94a3b8",
        "on-primary": "#233143",
        secondary: "#85d3dc",
        "secondary-container": "#026971",
        "on-secondary": "#00363b",
        tertiary: "#e1c19d",
        outline: "#8e9197",
        "outline-variant": "#44474c",
        error: "#ffb4ab",
      },
      fontFamily: {
        // Semantic families map onto the three loaded next/font faces.
        "display-lg": ["var(--font-literata)", "Georgia", "serif"],
        "headline-lg": ["var(--font-literata)", "Georgia", "serif"],
        "headline-lg-italic": ["var(--font-literata)", "Georgia", "serif"],
        "body-lg": ["var(--font-inter)", "system-ui", "sans-serif"],
        "body-md": ["var(--font-inter)", "system-ui", "sans-serif"],
        "mono-label": ["var(--font-jetbrains)", "ui-monospace", "monospace"],
        "mono-data": ["var(--font-jetbrains)", "ui-monospace", "monospace"],
        // Generic aliases for prose / fallbacks.
        display: ["var(--font-literata)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Fluid so headings scale down on small screens (≈36px phone → 72px desktop).
        "display-lg": [
          "clamp(2.25rem, 7vw, 72px)",
          { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        "display-sm": [
          "clamp(2rem, 5vw, 44px)",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        "headline-lg": [
          "clamp(1.75rem, 4vw, 40px)",
          { lineHeight: "1.2", fontWeight: "400" },
        ],
        "headline-lg-mobile": ["24px", { lineHeight: "1.25", fontWeight: "400" }],
        "headline-lg-italic": [
          "clamp(1.6rem, 3.5vw, 40px)",
          { lineHeight: "1.2", fontWeight: "400" },
        ],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "mono-label": [
          "13px",
          { lineHeight: "1.0", letterSpacing: "0.05em", fontWeight: "500" },
        ],
        "mono-data": ["14px", { lineHeight: "1.4", fontWeight: "400" }],
      },
      spacing: {
        unit: "4px",
        gutter: "24px",
        margin: "48px",
        "section-gap": "120px",
      },
      maxWidth: {
        "7xl": "80rem", // 1280px — the index column
      },
    },
  },
  plugins: [],
};

export default config;
