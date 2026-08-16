# cvijay.dev — Design Brief & Site Spec (v2)

> **How to use this:** paste this whole file into Claude Code at the start of the build, with the `frontend-design` skill (and your UI skill) enabled. It's written to be executed, not admired — every section is a decision. Where it says **[FILL]**, that's an input only Chirag can provide.

---

## 0. The one-line job of this site

Convince a hiring manager for an AI/ML Engineer role, in under 30 seconds of skimming and 3 minutes of digging, that Chirag builds real, evaluated, production-shaped AI systems — and has the taste (and a little charm) to ship them well.

Two readers, two speeds:
- **Recruiter (skims):** lands, gets "AI/ML engineer, ships RAG + document-AI systems, here's proof," leaves impressed. No fake loaders, no waiting.
- **Hiring manager / eng lead (digs):** clicks a project, finds architecture, real eval numbers, and clear writing about trade-offs.

Design serves those two jobs. Anything that doesn't, cut. The "cute" lives in *how it feels* — never at the cost of the two jobs above.

---

## 1. Subject & audience

- **Who:** Chirag Vijay — AI/ML Engineer (~3 yrs), currently at TCS iON, Kolkata; open to relocating to Bangalore.
- **What he builds:** LLM/RAG pipelines, document intelligence (layout detection, OCR), computer vision, Java backends. Core stack: Python, LangChain, FastAPI, Azure OpenAI, ChromaDB, Docker.
- **Flagship work:** Lexora (legal RAG) and DocLayout-YOLO (document layout CV). Meridian comes later.
- **The world to draw from:** retrieval, embeddings, citations, evaluation, document structure. Distinctive design cues come from *this* world, not from generic "tech portfolio" tropes.

---

## 2. Two references → one direction (the synthesis)

Chirag sent two references that pull in different directions, and asked for something "a lil cute and aesthetic":

- **Reference A** — dark, editorial: Instrument Serif italic over near-black, restrained blue accent. *Refined, serious, hireable.*
- **Reference B** — "Orbis.Nft," dark space theme: liquid-glass UI, neon-green accent, Anton + Condiment, video backgrounds everywhere. *Playful, glossy, maximalist, crypto-flavored.*

Blending them wholesale = mush. So we take **A as the foundation** and **steal exactly three things from B**, and reject the rest.

**Foundation (from A):** near-black editorial base, Instrument Serif italic display + Inter body, steel-blue accent, restraint.

**Steal from B (this is where "cute + aesthetic" comes from):**
1. **Liquid-glass surfaces** — the frosted, inner-lit glass treatment on nav, cards, and overlays. This is the single biggest "aesthetic" win and it sits beautifully on a dark base.
2. **A subtle grain/texture overlay** — a fine film-grain layer at low opacity for warmth and depth. (Not the crypto `mix-blend-lighten` PNG; a tasteful grain.)
3. **A soft glow/bloom** on the accent and the signature object — the gentle light that makes B feel alive.

**Reject from B (do NOT port these):**
- Neon green `#6FFF00`. Reads crypto, clashes with hireable. Keep steel-blue (a soft glow is allowed).
- Anton for headings. It's a poster/condensed face that screams NFT drop. Instrument Serif stays.
- Video backgrounds on every section (CloudFront/Mux). Heavy, costly, not his assets, performance hit. The only motion-video-like moment is the contained 3D signature (§4).
- NFT framing, "rarity score" cards, purple gradient buttons, Condiment cursive.

**Where "cute" actually comes from:** the liquid glass, the soft glow, the interactive 3D object, warm/playful copy, springy micro-interactions, and *one* small handwritten-script accent (§3). Not from emojis, not from childishness, not from dumbing down the substance. Cute in feel, serious in content.

---

## 3. Design tokens

### Color
```
--ink        0 0% 4%     /* base background, near-black */
--surface    0 0% 8%     /* raised areas under the glass */
--hairline   0 0% 14%    /* borders, dividers */
--text       0 0% 96%    /* primary text */
--muted      0 0% 55%    /* secondary text, labels */
--steel      #5E86B0     /* accent — desaturated steel-blue, used with restraint */
--glow       #7FA3C4     /* soft bloom on accent + signature (low-opacity, blurred) */
```
Accent + glow appear on **≤3 element types total**. Everywhere = decoration, not signature. **No neon green.**

### Liquid glass (the aesthetic layer — port this from Reference B, retuned)
Frosted panel with a faint inner top/bottom light edge:
- `background: rgba(255,255,255,0.02)` · `backdrop-filter: blur(8px)`
- inner highlight: `box-shadow: inset 0 1px 1px rgba(255,255,255,0.10)`
- a 1.4px gradient border-mask (bright at top/bottom, transparent mid) — the signature glass rim from B
- Used on: nav pill, project cards, card overlays, the contact bar. Keep it consistent; don't glass *everything* or the effect dies.

### Type
- **Display:** Instrument Serif, italic, 400 — hero name, section heads. Characterful, restrained.
- **Body:** Inter, 300–600 — everything readable.
- **Data/mono:** a mono (Geist Mono / JetBrains Mono) — metrics, eval scores, the citation/index motif. His substance *is* data; give it its own face.
- **Script accent:** one warm handwritten face (e.g. **Caveat**), used in **1–2 tiny spots only** (a hero aside, a footer sign-off). This is the whole "cute" typographic budget — spend it once, keep it small. (Not Condiment — too informal.)
- Load all via `next/font` (self-hosted, no layout shift).

### Scale, spacing, radius, motion
- Type ramp: ~12 / 14 / 16 / 20 / 32 / 56 / 96px; display sizes for hero + section heads only.
- Generous vertical rhythm — minimal direction lives or dies on spacing precision.
- One card radius (~20–24px), held everywhere; pills for nav/buttons.
- Motion: entrance blur-in + short y-translate (on view, once); springy hover micro-interactions ≤200ms; the 3D object is the one ambient motion. **No** scroll-jacking, **no** parallax gallery, **no** load counter. Respect `prefers-reduced-motion` fully (freeze the 3D object to a static pose).

---

## 4. Signature element — the interactive 3D object

This replaces a headshot (Chirag's call) and is the one memorable thing. It's where "space + cute + aesthetic" and *his actual domain* meet.

**Direction:** a single interactive 3D object in the hero, rendered with React Three Fiber. Glossy/glass finish with the soft glow, gently floating/bobbing, and **cursor-reactive** (it leans, parallaxes, or ripples toward the pointer — the delightful, "a lil cute" moment). Lightweight; must not tank load or battery.

**Two grounded candidates (design agent picks/refines one):**
- **A soft glass object** — a rounded, liquid-glass form (blob/gem/orb) that catches the glow and reacts to the cursor. Maximum charm, on-theme with the glass system.
- **An embedding field** — a slow-drifting 3D point cloud (points = a vector/embedding space, which reads as "stars" *and* is literally what his RAG work is about). Aesthetic + subject-grounded.

Prefer the option that stays charming without a heavy asset. Whatever it is: one object, tasteful, cursor-aware, reduced-motion-safe. Not a generic spinning crypto rock.

Secondary structural motif (quiet, not competing): a mono **reference-index** on sections/projects (`§01`, `[LEX-01]`, `[DOC-01]`) echoing citation/retrieval — his domain. Structural, not decorative.

---

## 5. Site architecture

Four surfaces. Don't add a fifth until these are excellent.

```
Home (/)              → who + thesis + featured work + latest writing + contact
Work (/work)          → all projects as case-study cards
  └ /work/lexora      → full case study
  └ /work/doclayout-yolo → full case study
Writing (/log)        → changelog + build-in-public posts (MDX feed)
  └ /log/[slug]       → individual post
About                 → short bio, stack, certs, contact (a section on Home for v1)
```

### Home — ASCII wireframe
```
┌────────────────────────────────────────────┐
│            ◦ liquid-glass nav pill ◦        │
│                                              │
│   §00 · AI/ML ENGINEER      ┌────────────┐   │
│   Chirag Vijay              │ interactive│   │
│   builds {RAG systems /     │   3D glass │   │
│   document AI} — cycling    │   object   │   │
│   one-line thesis           │ (cursor-   │   │
│   [ See work ] [ Say hi ]   │  reactive) │   │
│   ~a lil script aside~      └────────────┘   │
├────────────────────────────────────────────┤
│  §01 · SELECTED WORK                          │
│  ┌───────────────┐  ┌───────────────┐        │
│  │[LEX-01] Lexora │  │[DOC-01]        │       │
│  │ glass card     │  │ DocLayout-YOLO │       │
│  │ stack chips    │  │ glass card     │       │
│  │ key metric →   │  │ key metric →   │       │
│  └───────────────┘  └───────────────┘        │
├────────────────────────────────────────────┤
│  §02 · WRITING   ▸ latest 3 log entries      │
├────────────────────────────────────────────┤
│  §03 · ABOUT / CONTACT (glass bar)            │
│  bio · stack · certs · email · GitHub · in   │
│  ● available for full-time roles              │
└────────────────────────────────────────────┘
```

Hero thesis rule: open with the most characteristic true thing (the 3D object + a tight sentence), not a big-number-and-gradient template. Write real copy — no lorem.

---

## 6. Project case studies (both real — use this data)

Every card/page uses the **same** structure so they read as a system: index tag · title + one-liner · problem · stack chips · architecture (short prose + simple boxes-and-arrows diagram) · **evidence (real metrics)** · links.

### [LEX-01] · Lexora
- **One-liner:** RAG-based legal research assistant for Indian law.
- **Problem:** legal research is slow, and answers are only useful if they're traceable to sources.
- **Stack:** FastAPI · BGE embeddings · cross-encoder reranking · RAGAS eval · Next.js / Vercel AI SDK · Docker · Langfuse · GCP Cloud Run.
- **Architecture:** FastAPI backend; BGE embeddings into a vector store; cross-encoder reranking on retrieved chunks; RAGAS for continuous evaluation; streaming chat frontend in Next.js. Observability via Langfuse, CI/CD via GitHub Actions, deployed on Cloud Run.
- **Evidence (RAGAS):** Faithfulness **0.93** · Context Precision **0.87** · Context Recall **0.89** — show the delta from **0.84 / 0.75 / 0.75**. The *improvement over time* is itself the signal.
- **Status:** V1 shipped (Aug 2026), live at cvijay.dev.

### [DOC-01] · DocLayout-YOLO
- **One-liner:** fine-tuned YOLOv8 model that detects the semantic layout of a document page and extracts its text.
- **Problem:** raw scanned/digital pages are unstructured; downstream document AI needs regions (titles, tables, figures, text) cleanly separated before anything else can work.
- **Stack:** YOLOv8 (fine-tuned) → ONNX Runtime · PaddleOCR · OpenCV · Streamlit.
- **Architecture:** fine-tuned YOLOv8 exported to ONNX for cross-platform CPU/CUDA inference; detects **11 region classes** (Title, Section-header, Text, Table, List-item, Caption, Page-header, Page-footer, Footnote, Picture, Formula); PaddleOCR extracts text per region; outputs structured JSON with bounding boxes, confidence, and text.
- **Evidence:** 11-class detection with per-region confidence (~80–96% on sample outputs); lightweight ONNX model; **live interactive demo**; open-source, MIT, v1.0.0 (Apr 2026).
- **Links:** GitHub github.com/chirag4862/doclayout-yolo · demo doclayout-yolo.streamlit.app.

> These two pair well: **DocLayout-YOLO structures documents, Lexora reasons over them** — a coherent document-AI story from raw page to grounded answer. Consider letting the /work page say that in one line.

### Meridian — later
Not ready. Do **not** scaffold a placeholder card on the live site; leave `/work` at two strong case studies. Add Meridian when Chirag provides one-liner, problem, stack, architecture, one metric, links.

---

## 7. Tech stack

- **Framework:** Next.js (App Router) — matches his Lexora frontend.
- **Styling:** Tailwind + the token system + the liquid-glass utility.
- **3D:** React Three Fiber (+ drei) for the hero object; keep it small and lazy-loaded, static fallback for reduced-motion / low-power.
- **Content:** MDX for `/log` (posts are markdown in the repo; write, commit, done). No CMS in v1; Notion-as-CMS only later if writing friction is the blocker.
- **Motion:** Framer Motion, light (entrance + hover). CSS for simple transitions.
- **Fonts:** `next/font` — Instrument Serif, Inter, a mono, Caveat.
- **Hosting:** Vercel.

**Drop from the reference dependency lists:** `hls.js` (no video), `react-router-dom` (Next routing), heavy GSAP + ScrollTrigger (parallax cut), Anton/Condiment, texture PNG blend. Keep the dependency surface small.

---

## 8. Quality floor (non-negotiable)

- Responsive to mobile — nav, hero (3D object gracefully scales/simplifies), and cards all work at 375px.
- Visible keyboard focus; semantic HTML; alt text everywhere.
- `prefers-reduced-motion` respected (freeze 3D object, disable entrance/hover motion).
- Performance budget: LCP under ~2s on a mid-tier phone; 3D object lazy-loaded so it never blocks first paint. No autoplay video, no blocking fonts, no loader screen. `next/image` for all images.
- Lighthouse target 95+ Performance and Accessibility. For an *engineer's* site, a weak score is a credibility hit — treat it as part of the portfolio.

---

## 9. Copy & voice

- Plain, specific, confident — with a little warmth. Active voice, sentence case.
- A *touch* playful is on-brief (the script aside, a friendly empty state, a human sign-off) — but the case studies and metrics stay straight.
- **No fake numbers** (no "20+ years," no "200% satisfied clients," no invented logos/clients).
- **No freelance framing.** Status line: "Available for full-time roles," not "for projects."
- Metrics stated plainly with their source (RAGAS; per-region confidence). The design agent writes real copy for every surface — no lorem.

---

## 10. Build order (for Claude Code)

1. **Brainstorm pass** (in thinking): finalize exact hexes, the glass tuning, type pairing, and lock the 3D signature (which candidate + interaction). Critique against §2's reject-list and the near-black-default warning *before* writing code. Report the plan, then build.
2. **Skeleton:** Next.js + Tailwind + tokens + glass utility + fonts + glass nav + routes. No content.
3. **Hero:** the 3D object (with static fallback) + real copy + CTAs.
4. **Home:** work cards (glass) → writing teaser → contact bar.
5. **Work pages:** Lexora + DocLayout-YOLO, both from §6 real data, each with a simple architecture diagram.
6. **Writing:** MDX pipeline + one seed post (e.g. "Shipping Lexora V1: what took RAGAS faithfulness from 0.84 to 0.93").
7. **Polish:** motion, responsive, reduced-motion, Lighthouse, screenshot critique — then remove one accessory.

Do phase 1 and report the plan before building the rest.

---

## 11. Kickoff prompt to paste into Claude Code

> Build my personal site at cvijay.dev per the attached brief (`cvijay-dev-design-brief.md`). Use the frontend-design skill. Start with the brainstorm pass: give me the finalized tokens, the tuned liquid-glass values, the type pairing, and the locked 3D signature (which candidate + interaction), and critique it against the reject-list in §2 — don't write code until I approve that plan. Then build in the §10 order. Stack: Next.js App Router + Tailwind + React Three Fiber + Framer Motion (light) + MDX, deploy to Vercel. Use only the real content in §6; do not scaffold Meridian; never invent details.

---

## 12. Inputs — status

- ✅ **Contact:** email `chiragrvijay@gmail.com` · LinkedIn `linkedin.com/in/chirag-vijay-b55b361a5` · GitHub `chirag4862`.
- ✅ **Headshot:** none — interactive 3D object instead (§4).
- ✅ **Projects for v1:** Lexora + DocLayout-YOLO (both real, §6).
- ⏳ **Meridian:** add later.
- ⚪ **(Optional) one reference for the case-study *page* layout.** The two templates nail the vibe but show nothing about presenting a technical case study. If you see an engineer/technical project page whose layout you like, send that one — otherwise §6's structure stands.
