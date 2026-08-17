# cvijay.dev

Personal site for Chirag Vijay — AI/ML Engineer. Next.js (App Router) + Tailwind + MDX, deployed on Vercel.

## Editing content (no admin panel needed)

Everything on the site is a file in `content/`. To add or change a project or a post, **edit the `.mdx` file directly in GitHub's web editor** (press `.` on the repo, or click a file → the pencil icon), write, and commit. Vercel auto-deploys on push. There is no database, no login, and no admin panel to maintain — GitHub owns the auth.

```
content/
  work/            # one file per case study — filename is the URL slug
    lexora.mdx     → /work/lexora
    doclayout-yolo.mdx
  log/             # one file per writing post
    shipping-lexora-v1.mdx  → /log/shipping-lexora-v1
```

Adding a file automatically adds it to the site — `/work` and `/log` list every file in their folder. Delete a file to remove it. Order the work grid with the `order` field.

### Project frontmatter (`content/work/*.mdx`)

```yaml
---
index: "[LEX-01]"          # reference-index tag shown on the card + page
title: Lexora
oneLiner: "One sentence describing the project."
stack: ["FastAPI", "BGE embeddings", "RAGAS"]
demo: "https://..."         # optional — shows a "Live demo" button
github: "https://..."       # optional — shows a "GitHub" button
status: "V1 live"           # short status label
order: 1                    # lower = earlier in the grid
---
```

The body below the frontmatter is MDX — plain markdown plus the components below.

### Post frontmatter (`content/log/*.mdx`)

```yaml
---
title: "Post title"
date: "2026-08-14"          # YYYY-MM-DD, used for sorting + display
summary: "One-line teaser shown in the feed."
---
```

## Authoring components (drop them into any `.mdx`, no import needed)

> **Note on array props:** for `Chart` and `ArchDiagram`, pass the data as a **single-quoted JSON string** (as shown below), not a JS array literal. `next-mdx-remote` v6 doesn't pass object-array JSX expression props (`data={[…]}`) through, so a JSON string is the reliable form. `MetricBox`, `StackChips`, and `Callout` take normal props/children.

These are registered globally, so you just write the tag with props:

| Component | Example |
|-----------|---------|
| `MetricBox` | `<MetricBox label="Faithfulness" value="0.93" baseline="0.84" source="RAGAS" />` — shows the delta when `baseline` is given |
| `MetricGrid` | wrap several `MetricBox`es: `<MetricGrid> … </MetricGrid>` |
| `StackChips` | `<StackChips items={["FastAPI", "ONNX", "PaddleOCR"]} />` |
| `Chart` | `<Chart type="bar" title="RAGAS" data='[{"name":"Faithfulness","baseline":0.84,"V1":0.93}]' />` (`type`: `bar` \| `line` \| `area`; every numeric key becomes a series) |
| `Callout` | `<Callout type="note">…</Callout>` (`type`: `note` \| `tip` \| `warning`) |
| `GlassBox` | `<GlassBox>…</GlassBox>` — generic glass container |
| `ArchDiagram` | `<ArchDiagram steps='[{"label":"Query","desc":"user question"}]' />` — boxes-and-arrows flow |
| `Figure` | `<Figure src="/img/x.png" caption="…" />` — image via next/image; put the file in `public/` |

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-check + lint + static export of all routes)
npm run start    # serve the production build
```

## Design system

Tokens live as CSS variables in `app/globals.css` (`--ink`, `--steel`, `--ember`, …) and are mapped to Tailwind in `tailwind.config.ts`. The animated aurora background is pure CSS (`components/Aurora.tsx` + `.aurora*` classes); it freezes under `prefers-reduced-motion`.
