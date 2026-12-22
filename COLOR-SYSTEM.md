# Portfolio Color System — Midnight Navy & Muted Gold

Defined in [public/colors.css](public/colors.css) and verified with `node scripts/contrast.mjs` (WCAG AA >= 4.5:1 for text, >= 3:1 for controls and chart marks across canvas, surface, and layer). Pure flat color surfaces with zero gradients.

| Purpose | Token | Light (`slate-paper`) | Dark (`midnight-navy`) |
|---|---|---|---|
| Canvas | `--canvas` | `#f6f7fa` | `#0b1220` |
| Elevated surface | `--surface` | `#ffffff` | `#121c2e` |
| Recessed / code layer | `--layer` | `#eaeef5` | `#1a2740` |
| Hairline rule | `--border` | `#cfd7e6` | `#273854` |
| Control outline | `--control` | `#52607a` | `#8499ba` |
| Primary text | `--ink` | `#0f172a` | `#f1f5fc` |
| Secondary text | `--secondary` | `#334155` | `#c5d1e5` |
| Muted text | `--muted` | `#4b5870` | `#93a5c2` |
| Primary accent (gold/amber) | `--accent` | `#945604` | `#e5b34c` |
| Accent hover | `--hover` | `#6e3f02` | `#f2ca74` |
| Label on accent | `--on-accent` | `#ffffff` | `#140f05` |
| Secondary accent (steel blue) | `--cool` | `#1e4ea8` | `#7eb5f7` |
| Particle dots / edges | `--particle` / `--particle-line` | `#945604` / `#5b6d8a` | `#e5b34c` / `#617a9e` |
