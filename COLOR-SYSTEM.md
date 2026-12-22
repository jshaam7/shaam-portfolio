# Portfolio Color System (Hallmark Console)

Defined in [public/colors.css](public/colors.css) and verified with `node scripts/contrast.mjs` (WCAG AA >= 4.5:1 for text, >= 3:1 for controls and chart marks across canvas, surface, and layer).

| Purpose | Token | Light (`paper`) | Dark (`graphite`) |
|---|---|---|---|
| Canvas | `--canvas` | `#f7f6f2` | `#13161b` |
| Elevated surface | `--surface` | `#ffffff` | `#1b1f26` |
| Recessed / code layer | `--layer` | `#eeede7` | `#232832` |
| Hairline rule | `--border` | `#d7d5cc` | `#2f3642` |
| Control outline | `--control` | `#5f6672` | `#8c96a8` |
| Primary text | `--ink` | `#171a20` | `#f1f3f7` |
| Secondary text | `--secondary` | `#3a404c` | `#cbd2de` |
| Muted text | `--muted` | `#525966` | `#9ea8b8` |
| Primary accent (amber) | `--accent` | `#9a4708` | `#e5a04b` |
| Accent hover | `--hover` | `#733404` | `#f2bb72` |
| Label on accent | `--on-accent` | `#ffffff` | `#181209` |
| Subtle accent tint | `--tint` | `#9a470812` | `#e5a04b18` |
| Secondary instrument accent | `--cool` | `#1e56a0` | `#85b4e8` |
| Chart 1–4 | `--chart-1..4` | `#24578a`, `#9a4708`, `#176b5a`, `#764473` | `#85b4e8`, `#e5a04b`, `#5ec4ad`, `#d49bcb` |
