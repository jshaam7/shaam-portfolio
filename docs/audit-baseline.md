# Portfolio Baseline Audit (Phase 1 — Read-Only)

- **Date**: 2026-12-22
- **Branch**: `summer-27-coop-refresh` (branched from `main` @ `9cfb80a`)
- **Live URL Audited**: `https://shaampj.vercel.app/`
- **Target Goal**: Maximize interview conversion for **Summer 2027 (May–Aug)** co-ops in Data Science, Applied AI, ML Engineering, and Product/Tech Consulting.

---

## 1. UNSLOP Audit

### Provenance & Pinned Canon
- **MCP Server**: `unslop_unslop` (connected)
- **Canon Version**: `public-2026.11.06-1`
- **Index Checksum**: `2ff9cedd3abd8868acb8ea7c4fffa3b32cd6ed6971788ad3aca4a1a8d19ab78f`
- **Topics Loaded**: `copy`, `interface`, `process`
- **Detector**: `unslop/skills/audit/scripts/detect.mjs` (`360` raw hits across 15 rules; adversarially filtered below to exclude token definitions in `public/colors.css` and 3D WebGL material hex literals in `walk.ts` / `avenue.ts` / `venues.ts`).

### Recon Summary
- **Stack**: Next.js `16.5.3` (App Router, `next build --webpack`), React `19.3.1`, TypeScript `7.0.2`, Three.js `0.187.0` (dynamically imported via `import("./drive")` and `import("./walk")`), vanilla CSS.
- **Design System Source**: `public/colors.css` (imported by `src/app/theme.css`). Contrast checked via `scripts/contrast.mjs` (passes WCAG AA 4.5:1 text / 3:1 non-text for defined tokens).
- **Stylesheets**: 10 CSS files (~4,950 LOC total); 8 imported sequentially in `src/app/layout.tsx` (`style.css`, `theme.css`, `navigation.css`, `polish.css`, `refine.css`, `finish.css`, `editorial.css`, `orbit.css`), plus `stories.css` and `room-detail.css`.
- **Content Source**: `src/data/portfolio.ts`, `src/app/stories.tsx`, `src/app/evidence.tsx`, `src/app/page.tsx`, `src/app/portfolio-view.tsx`.

### Verified Findings (Detector + Canon Judgement)

| Severity | Rule ID | Mode | Location(s) | Verified Issue |
|---|---|---|---|---|
| **Red** | `DS-2a` / `US-004` | Detector + Canon | `src/app/style.css` (65), `polish.css` (19), `orbit.css` (13), `navigation.css` (12), `refine.css` (11), `finish.css` (7), `theme.css` (6), `stories.css` (1) | **134 hardcoded hex colors inside tokenized stylesheets**, plus three conflicting palettes: `COLOR-SYSTEM.md` specifies cobalt (`#204cc3`), `public/colors.css` uses burnt orange (`#b3370c` / `#ff875e`), and `orbit.css` hardcodes `--signal: #f4511e` and status green `#25bf94`. (`TOUCHES-DS`) |
| **Red** | `XP-23` / `DEC-5` | Judgement | `src/app/portfolio-view.tsx`, `src/data/portfolio.ts` | **Positioning omits verified differentiators**: Hero omits B+MM dual degree, target Summer '27 tracks, and any proof strip (`metrics` in `portfolio.ts:13` is unused). BC Gov experience card reduces 2,112 apps + Qwen3.5-2B/27B LoRA fine-tuning (71.9% → 100%) + 1,000-record synthetic pipeline to *"I compare application descriptions and flag possible overlaps."* |
| **Orange** | `J-10` | Detector | `editorial.css` (15), `navigation.css` (15), `orbit.css` (15), `style.css` (15), `refine.css` (13) | **No shared type scale**: 13–15 distinct literal `font-size` values per stylesheet. (`TOUCHES-DS`) |
| **Orange** | `J-5` | Detector | Across 9 CSS files (84 hits; e.g., `orbit.css`: 14, `refine.css`: 13, `navigation.css`: 11, `editorial.css`: 9) | **Text below 14px** on mobile/UI labels, down to `9px` on `.organization.org3 a` (`editorial.css:144`) and `11–13px` on nav/controls. |
| **Orange** | `C-6` | Detector | `orbit.css:402`, `editorial.css:42,112`, `navigation.css:178`, `orbit.css:48` | **Over-tight display tracking**: `letter-spacing: -0.055em` to `-0.058em` on `h1` and `-0.075em` on `.monogram`. |
| **Orange** | `KR-3` / `J-3a` | Canon + Detector | `orbit.css`, `editorial.css`, `page.tsx` (32 `J-3a` hits) | **Touch targets under 44px** verified in browser: 9 targets `<44px` at 375px (nav buttons `40px`, status pill `40px`, `Explore the project gallery →` `25.6px`, `Instagram` `26.4px`) and 14 at 768px (`View details →` `36px`). |
| **Orange** | `E-3` / `E-8` / `KR-5` | Detector + Canon | `orbit.css:233`, `stories.css:126`, `style.css:124,564` (4 `E-3`, 15 `E-8`) | **Mixed border + ad-hoc diffuse shadow** on cards (`border: 1px ...; box-shadow: 0 8px 18px #0001`) with no elevation tokens. |
| **Orange** | `G-5` / `G-6` | Detector | `finish.css:82`, `refine.css:209` | `finish.css:82` uses `0.65s` opacity transition (>300ms); `refine.css:209` animates layout `height` instead of `transform`. |
| **Orange** | `B-6a` | Detector | `src/app/feed.tsx:25` | `/api/repos` fetch has silent fallback snapshot with no visible loading/error indicator if GitHub is stale or unavailable. |
| **White** | `E-5` / `B-7` | Detector | `orbit.css:232`, `repositories.tsx:178` | Cards use bubbly `border-radius: 26px`; `repositories.tsx:178` uses inline hardcoded hex `backgroundColor` array instead of tokens. |
| **Info** | `I-2` | Detector | `README.md:67` | Attribution links to Unsplash URLs in `README.md` (not hotlinked in app code — verified clean on live site). |

### Checked and Found Clean
- No fabricated metrics, fake urgency (`LK-01`), or agent service notes (`US-009`) on production pages.
- `public/colors.css` passes `scripts/contrast.mjs` WCAG AA ratios in both light and dark themes.
- 3D city does not mount WebGL on initial `/` load (`0` `<canvas>` elements until user enters `/city`).
- Strict security headers configured in `next.config.ts`.

---

## 2. Ponytail-Audit (Code Quality, Performance & Bloat)

**What this repo does:** Serves Shaam's personal portfolio as a client-routed Next.js App Router single-page shell (editorial portfolio + recruiter tour + case-study modals + optional 3D Three.js city) plus one `/api/repos` route that fetches and filters public GitHub repositories.
**Assumed load:** Low-to-moderate bursts (recruiter traffic, LinkedIn clicks, ~10–100 concurrent visitors) on Vercel Hobby.

### Must Fix
1. **Voice-control & accessibility name mismatches on primary nav/hero controls** (`src/app/portfolio-view.tsx:35-62,126-134`)
   - **What this is:** Header buttons set `aria-label` values that omit their visible text (`"Overview"` for `"Home"`, `"Experience"` for `"Work"`, `"Explore 3D city"` for `"SJ Explore city ↗"`, `"Contact Shaam · available May to August 2027"` for `"Available May–Aug ’27"`).
   - **Problem:** Fails WCAG 2.5.3 Label in Name (flagged by Lighthouse `label-content-name-mismatch`). Speech-recognition users saying "Click Work" cannot activate the button.
   - **Fix:** Match visible labels or drop redundant `aria-label` overrides where visible text is already clear.
   - **If we skip it:** Accessibility regression for assistive tech users and recurring Lighthouse warning.

2. **Modal `<dialog>` inside `<main role="presentation">` breaks dialog landmark semantics** (`src/app/city.tsx:358-360,625`)
   - **What this is:** When viewing the editorial portfolio (`!city`), the `<dialog>` element sits inside `<main className="city behind" role="presentation">`.
   - **Problem:** Automated ARIA checks (`getByRole('dialog')`) failed to detect open case-study modals while `.city` had `role="presentation"`.
   - **Fix:** Render `<dialog>` outside the hidden `.city` `<main>` container (or stop mounting the hidden `.city` tree until `city === true`).
   - **If we skip it:** Screen readers may misreport modal landmarks and the page keeps shipping unused hidden DOM nodes.

### Should Fix
3. **8 overlapping global CSS layers with 64% unused CSS on landing** (`src/app/layout.tsx:3-10`, ~4,950 CSS lines)
   - **What this is:** `style.css`, `theme.css`, `navigation.css`, `polish.css`, `refine.css`, `finish.css`, `editorial.css`, and `orbit.css` all load globally and override each other across generations of redesigns.
   - **Problem:** Lighthouse reports `64.2%` unused CSS (`11.3 KiB` of `17.6 KiB`) on `/`, and any visual tweak risks fighting specificity chains across 6 files.
   - **Fix:** Consolidate shared tokens into one source and keep 3D-city/modal styles separated from core portfolio styles.
   - **If we skip it:** Phase 2 and Phase 3 styling work becomes fragile and slow to maintain.

4. **Hidden 3D city DOM + modals statically bundled into initial `/` load** (`src/app/city.tsx:10-21,358-624`)
   - **What this is:** `city.tsx` always mounts `<main className="city behind">` (including `/shaam.webp`, markers, radar SVG, and controls) and statically imports `Room`, `Gallery`, `Scorecards`, `Theatre`, and `Portrait`.
   - **Problem:** Contributes `58 KiB` of unused JavaScript on initial mobile load and mounts unnecessary hidden DOM nodes/images before anyone enters the 3D city.
   - **Fix:** Conditionally render the city shell only when `city === true` and lazy-load `Room`, `Gallery`, and `Portrait` via `next/dynamic` (or `React.lazy`).
   - **If we skip it:** Mobile JS parse/hydration stays heavier than needed for a static-feeling landing page.

5. **Oversized PNG logos & unsized images waste ~280 KiB on mobile** (`src/app/identity.tsx:66-68`, `public/org/*`, `public/speaking.webp`)
   - **What this is:** Organization graphics (`institute.png` 400×400 at 63 KB displayed at 61×61; `out.png` 1464×154 at 20 KB displayed at 42×27; `gov.png` 848×327 at 16 KB displayed at 54×62; `dsci.png` 150×150 at 26 KB) and card thumbnails lack explicit `width`/`height` and responsive WebP sizing.
   - **Problem:** Lighthouse flags `image-delivery-insight` (`280 KiB` savings) and `unsized-images`.
   - **Fix:** Resize/convert org images to WebP matching rendered dimensions (2× retina) and add explicit `width`/`height` attributes.
   - **If we skip it:** Slower mobile load and unnecessary bandwidth on cellular connections.

6. **Global `@fontsource-variable/montserrat` loaded but unused on main portfolio** (`src/app/layout.tsx:1`)
   - **What this is:** `layout.tsx` imports both Montserrat and Manrope variable fonts, while `orbit.css` forces `"Manrope Variable"` everywhere on the landing view (Montserrat only appears in `finish.css` for the optional particle splash and overridden rules).
   - **Problem:** Extra render-blocking font CSS/woff2 weight on first paint.
   - **Fix:** Drop Montserrat from `layout.tsx` (or use Manrope consistently across splash + portfolio).
   - **If we skip it:** Unneeded font bytes on every visitor load.

7. **Dead code & unreferenced media files in repo** (`src/data/portfolio.ts:13`, `public/`)
   - **What this is:** `export const metrics` in `portfolio.ts:13` has zero callers. Six files in `public/` (`documents.webp`, `reveal.webp`, `team.webp`, `cricket.webp`, `org/dsi.jpg`, `preview.png`) have no references in `src/`.
   - **Problem:** Dead assets inflate repo/deploy size and confuse future edits.
   - **Fix:** Reuse/replace `metrics` in Phase 2's hero proof strip; confirm and remove genuinely unused image files (after checking if any are externally linked).
   - **If we skip it:** Minor repo clutter.

8. **No automated test for `/api/repos` PII/BC-Gov redaction filter** (`src/app/api/repos/route.ts:27-31,73`)
   - **What this is:** Regex filters (`safe()` and `skip`) block phone numbers, emails, BC Gov keywords, and secrets from being scraped out of GitHub READMEs.
   - **Problem:** A broken regex edit could accidentally publish sensitive text on the live site with no test catching it.
   - **Fix:** Add one lightweight Node test (`node --test`) verifying `safe()` and `thumbnail()` rules.
   - **If we skip it:** Regressions in public redaction go unnoticed until spotted live.

### Nice to Have
9. **TypeScript & `@types/*` in `dependencies` instead of `devDependencies`** (`package.json:13-20`)
   - **What this is:** `@types/node`, `@types/react`, `@types/react-dom`, and `typescript` are listed under `dependencies`.
   - **Problem:** Minor package hygiene inconsistency.
   - **Fix:** Move them to `devDependencies`.
   - **If we skip it:** No runtime impact on Vercel.

10. **Cyclistic thumbnail white letterboxing in dark mode** (`public/cyclistic.webp`, `src/app/portfolio-view.tsx:163`)
    - **What this is:** The Cyclistic card preview shows noticeable white top/bottom bars inside dark-mode cards (especially at 768px).
    - **Problem:** Looks unfinished next to dark-themed surfaces.
    - **Fix:** Crop/frame cleanly or use `object-fit: cover` / dark-friendly framing when moving Cyclistic to the secondary analysis row.
    - **If we skip it:** Visual rough edge in dark mode.

- **Verdict:** Core app is stable and fast (`LCP 0.9s`), but **copy/hierarchy severely undersells your Summer '27 credentials**, and **CSS sprawl + un-lazy modal/city scaffolding** are the main maintainability and bundle drags.
- **Lean:** ~1,500–2,000 CSS lines removable/consolidatable, `-1` font package (`@fontsource-variable/montserrat`), ~`280 KiB` image savings possible.
- **Not checked:** Internal Three.js geometry math inside `avenue.ts`, `venues.ts`, `life.ts`, and `portrait-scene.ts` (outside the main recruiter conversion path).

---

## 3. Ponytail-Debt Ledger

- **`shortcut:` / `ponytail:` grep scan**: **No shortcut debt. Clean ledger.** (`0` markers, `0` with no trigger.)
- **Other debt hotspots found**:
  - `src/data/portfolio.ts:11`: `ministry: "", // TODO optional photo, canonical URL, approved public work` (`no-trigger`)
  - `COLOR-SYSTEM.md`: Documents an older cobalt color system that no longer matches `public/colors.css` (`no-trigger`)
  - `.impeccable/critique/shaampj-portfolio-city.md`: Untracked internal review file in working tree (missing from `.gitignore`)

---

## 4. Lighthouse (Mobile) Baseline

Measured cleanly against `https://shaampj.vercel.app/` using Lighthouse CLI (`--form-factor=mobile`, headless Chrome):

| Category | Score |
|---|---|
| **Performance** | **99** |
| **Accessibility** | **100** |
| **Best Practices** | **100** |
| **SEO** | **100** |

**Core Web Vitals & Diagnostics:**
- First Contentful Paint (FCP): `0.9 s`
- Largest Contentful Paint (LCP): `0.9 s`
- Total Blocking Time (TBT): `110 ms` (Max Potential FID: `200 ms`)
- Cumulative Layout Shift (CLS): `0`
- Speed Index: `1.8 s`
- Time to Interactive (TTI): `2.6 s`
- Total Byte Weight: `1,587 KiB`
- **Diagnostic Warnings to Address in Phases 3–4**:
  - `image-delivery-insight`: Est. savings `280 KiB`
  - `unused-javascript`: Est. savings `58 KiB`
  - `unused-css-rules`: Est. savings `11 KiB` (`64.2%` unused)
  - `render-blocking-insight`: Est. savings `130 ms`
  - `unsized-images`: Images missing explicit `width`/`height`
  - `label-content-name-mismatch`: 5 controls whose `aria-label` excludes visible text
  - Missing JSON-LD `Person` schema; `sitemap.ts` only lists `/`

---

## 5. Responsive & Theme Visual Check (`375px`, `768px`, `1440px` × Dark & Light)

Verified live on `https://shaampj.vercel.app/` with zero console errors, zero 4xx/5xx network errors, and zero broken visible images:

| Viewport | Mode | Horizontal Overflow | Above-the-Fold Summary | Issues Observed |
|---|---|---|---|---|
| **375×812** | Dark & Light | None (`0px`) | 2-row sticky header, hero + avatar, 3-line bio, Email/Résumé/LinkedIn CTAs, 60s tour link, top of `AI Analyst Co-op` card | 9 interactive targets `<44px` (nav buttons `40px`, status pill `40px`, gallery link `25.6px`, Instagram `26.4px`); SRA photo credit wraps to 2 lines; no hero proof strip |
| **768×1024** | Dark & Light | None (`0px`) | 2-row header, hero + avatar, `AI Analyst Co-op` + `DSSG` cards visible | 14 targets `<44px` (`View details →` `36px`, org links `36px`); prominent white letterboxing bars on Cyclistic card in Dark Mode; SRA credit wraps to 2 lines |
| **1440×900** | Dark & Light | None (`0px`) | 1-row sticky header, hero + avatar, full `AI Analyst Co-op` card + top of `DSSG` card | 16 targets `<44px`; inner scroll container (`region "Portfolio"`) ignores window-level `Home`/`End` keys when focus is in header |

- **3D City Lazy Loading**: Verified `0` `<canvas>` elements on `/` across all viewports; clicking `Explore city` navigates to `/city` and mounts `1` WebGL `<canvas>` (`1440×826`).

---

## 6. Top 10 Problems Ranked by Recruiter Impact

1. **BC Gov Co-op card hides your strongest AI/ML achievements** — Currently reads like a clerical comparison task instead of 2,112 apps assessed (Python/PostgreSQL/Neo4j/Docker), Qwen3.5-2B/27B LoRA fine-tuning on NVIDIA DGX Spark (`71.9% → 100%`, `99.48%` on 192 held-out pairs), and a 1,000-record synthetic pipeline passing all 5 checks.
2. **No above-the-fold proof strip & incomplete hero positioning** — Recruiters skimming for 10 seconds miss B+MM, target roles (Data Science / Applied AI / ML Eng / Product & Consulting), and headline metrics (`2,112` apps, `71.9% → 100%`, `1.3M` records, `150+` club members).
3. **Featured Projects showcase older coursework instead of your best AI/data work** — Cyclistic, Deepfake CNN, and 2023 BOLT occupy the prime slots while BC Gov entity resolution, DSSG synthetic validation, and Outamation 200+ page mortgage RAG/OCR are missing or buried.
4. **Tech Stack misses core AI/ML hiring keywords and isn't grouped by role** — Missing LoRA fine-tuning, RAG/LlamaIndex, HuggingFace, Neo4j, LightGBM, R Shiny, Unsloth, and OCR; grouped generically instead of Applied AI/LLMs, Data & Statistics, and Engineering & Delivery.
5. **Inconsistent case-study structure & filler projects diluting signal** — Projects lack a scannable `Problem → What I built → Result → Tools → Link` structure; Flappy Bird, Java Hotel app, and an unexplained `citz-imb-ai` fork compete for attention with flagship work.
6. **Weak conversion paths in About & Contact** — About links personal Instagram instead of explaining the Statistics + Management fit; Contact footer omits GitHub and has no unobtrusive repeated/sticky CTA on mobile; tailored role résumés are buried inside the 60s tour.
7. **Fragmented CSS & inconsistent design tokens (`DS-2a`, `J-10`, `E-3`, `E-5`)** — 8 overlapping global CSS files, 134 hardcoded hex overrides, 3 conflicting palettes, 13–15 ad-hoc font sizes per file, and bubbly `26px` card radii with mixed border+shadow.
8. **Touch targets & accessibility gaps (`KR-3`, `label-content-name-mismatch`, `<dialog>` landmark)** — Mobile/tablet links and nav controls dip to `25–40px`, 5 primary controls fail WCAG Label-in-Name, and modals sit inside `<main role="presentation">`.
9. **Unnecessary initial payload & oversized images** — `280 KiB` image waste (oversized org PNGs), `58 KiB` unused JS (statically imported modals + hidden `.city behind` DOM), `64%` unused CSS, and an unused global Montserrat font.
10. **Missing structured SEO & recruiter click analytics** — No JSON-LD `Person` schema, `sitemap.ts` only lists `/`, and no privacy-friendly Vercel Analytics to see which projects recruiters actually click.
