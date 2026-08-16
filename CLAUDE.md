# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

The site is **scaffolded and building green** (Next.js 14 App Router). `cvijay-dev-design-brief.md` remains the authoritative spec (design tokens, copy, project data) — read it before changing content or visual direction, and do not invent content, metrics, or projects beyond what it specifies. A stub `pyproject.toml` / `.venv/` from environment init are unrelated leftovers — the project is TypeScript/Next, not Python.

## Commands

```bash
npm run dev      # local dev server on :3000
npm run build    # production build (also runs lint + type-check + static gen)
npm run lint     # ESLint (next/core-web-vitals)
npm run start    # serve the production build
```
There is no test suite yet. `npm run build` is the validation gate — it type-checks and lints. All routes are static/SSG (no runtime server needed); deploy target is Vercel.

## What this project is

A personal portfolio site for Chirag Vijay (AI/ML Engineer) at cvijay.dev, targeted at recruiters and hiring managers evaluating his AI/ML work.

**Stack (locked):** Next.js 14 App Router · React 18 · Tailwind 3.4 · Framer Motion 11 (light) · MDX via `next-mdx-remote/rsc` + `gray-matter` · Recharts 2 (themed charts in MDX). Fonts via `next/font`: Instrument Serif (display italic), Inter (body), **JetBrains Mono** (metrics + the `§`/`[LEX-01]` reference-index), Caveat (one small script accent).

Versions are pinned deliberately to React 18 to avoid peer-dependency churn — do not bump to React 19 without re-verifying. **React Three Fiber / three were removed** (the v1 3D hero was cut as gimmicky); the hero background is now a pure-CSS animated aurora. Do not reintroduce a WebGL/3D dependency without asking.

## Site architecture (per the brief, §5)

Four surfaces — don't add a fifth without checking with the user:
```
Home (/)              → who + thesis + featured work + latest writing + contact
Work (/work)          → all projects as case-study cards
  └ /work/lexora
  └ /work/doclayout-yolo
Writing (/log)        → MDX posts
  └ /log/[slug]
About                 → a section on Home for v1 (not a separate route)
```

Both case studies use the **same structure** so they read as a system (index tag, one-liner, problem, stack chips, architecture prose + diagram, real evidence/metrics, links). A third project, Meridian, is **not ready** — do not scaffold a placeholder for it.

## Where things live — content is MDX, edited in the GitHub web UI

**All content is file-based MDX under `content/` — there is no CMS, admin panel, or `lib/projects.ts` anymore.** Adding a file adds the entry; filename = slug. See `README.md` for the full authoring flow (the intended way Chirag edits the site: GitHub web editor → commit → Vercel deploy).

- **`content/work/*.mdx`** — one case study per file. Frontmatter `{index, title, oneLiner, stack[], demo?, github?, status, order}`; body is MDX using the components below. Read by **`lib/work.ts`** (`getAllWork`, `getWork`). Powers home cards, `/work`, and `/work/[slug]` (auto static route via `generateStaticParams`).
- **`content/log/*.mdx`** — one post per file. Frontmatter `{title, date: "YYYY-MM-DD", summary}`. Read by **`lib/log.ts`**.
- **`components/mdx.tsx`** — the drop-in MDX component library (`MetricBox`, `MetricGrid`, `StackChips`, `Chart`, `Callout`, `GlassBox`, `ArchDiagram`, `Figure`) plus prose styling, exported as `mdxComponents` and passed to `MDXRemote` on both `/work/[slug]` and `/log/[slug]`. Author new boxes here once; then use them in any `.mdx` with no import. `Chart` (Recharts) is lazy-loaded so its weight only ships on pages that render one.
- **`app/globals.css`** — the design system: tokens as CSS vars (`--ink`, `--steel`, `--glow`, `--cyan`, `--ember`), the liquid-glass utilities (`.glass`, `.glass-nav`, `.glass-rim`, `.grain`, `.glow-steel`), and the **aurora** (`.aurora`, `.aurora-blob`, `.aurora-1..4`, drift keyframes) + the `.accent-word` gradient sweep. Tailwind theme in `tailwind.config.ts` maps the same tokens.
- **Hero background** — `components/Aurora.tsx` (pure-CSS blob mesh, no JS/deps) rendered once in `layout.tsx` at `z-0` behind everything; frozen under `prefers-reduced-motion` via the global media query. This replaced the removed R3F field. **Perf rule:** the blobs animate `transform` only (blur is static) — never animate `filter`/`box-shadow` here, it re-rasterizes every frame and lags.
- **Hero text effects** — two vendored Originkit components in `components/originkit/` (`ScatterText` = dot-matrix name, `GlitchCharReveal` = eyebrow scramble). Used via mount-gated client wrappers `components/HeroName.tsx` and `components/HeroEyebrow.tsx` — the mount gate + text fallback is required to avoid React hydration errors (#418/#423) and gives a no-JS/SEO fallback (the real `<h1>` is `sr-only` in `page.tsx`). ScatterText only animates on cursor proximity (no idle loop); the glitch runs once on load, hover disabled. Exactly two effects on the site by design — don't stack more. The **Originkit MCP** is configured (user scope) but only loads its tools on a fresh Claude Code session.

## Design system constraints (per the brief, §2–3)

Near-black editorial base (Instrument Serif italic + Inter + steel-blue) with liquid glass, grain, and glow. The v2 pass (per the user's direction correction) raised the energy: a **living CSS aurora** replaces the flat background, and a **warm amber-ember accent (`--ember #E8915B`)** drifts through the otherwise-cold steel/cyan field — "one warm signal in a cold retrieval space." Steel stays the primary UI accent (CTAs, links); ember lives mostly in the aurora + the availability pulse; the hero headline's accent word uses a steel→glow→ember gradient sweep (`.accent-word`). Still rejected: neon green, Anton, video backgrounds, NFT framing. **Instrument Serif is kept intentionally** even though the loaded taste skills flag it as an AI-default — the brief names it and the user confirmed it; do not "fix" it away.

## Quality floor (per the brief, §8) — already wired, keep it intact

Responsive to 375px, visible keyboard focus (`:focus-visible` in `globals.css` + a skip link in `layout.tsx`), semantic HTML, and full `prefers-reduced-motion` support are implemented across two layers: the global CSS media query (which freezes the aurora + accent-word sweep) and `useReducedMotion()` in `components/Reveal.tsx` (entrance animations). When adding motion, respect reduced-motion the same way. LCP budget ~2s; the aurora is pure CSS and Recharts is lazy, so the home route ships no heavy JS. Lighthouse target is 95+ Performance and Accessibility.

## Not yet done

Lighthouse hasn't been run against a real deployment. Meridian is intentionally absent. `lexora.cvijay.dev` and the DocLayout links are treated as live per the brief/user — verify before relying on them.
