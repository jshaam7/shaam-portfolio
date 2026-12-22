# Portfolio Color System

Defined in [public/colors.css](public/colors.css) and verified with `node scripts/contrast.mjs` (WCAG AA >= 4.5:1 for text, >= 3:1 for controls and chart marks). Pure flat color surfaces with zero gradients.

| Purpose | Token | Light (`alabaster`) | Dark (`obsidian-teal`) |
|---|---|---|---|
| Canvas | `--canvas` | `#f4f7f6` | `#0b1116` |
| Elevated surface | `--surface` | `#ffffff` | `#111b23` |
| Recessed / code layer | `--layer` | `#e7efec` | `#17242f` |
| Hairline rule | `--border` | `#c8d6d1` | `#243646` |
| Control outline | `--control` | `#52635e` | `#7d96aa` |
| Primary text | `--ink` | `#0f1a18` | `#eef5f8` |
| Secondary text | `--secondary` | `#31423e` | `#bdd0dc` |
| Muted text | `--muted` | `#4b5e59` | `#8ea6b8` |
| Primary accent (teal/mint) | `--accent` | `#096850` | `#38d9a9` |
| Accent hover | `--hover` | `#064d3b` | `#63e6be` |
| Label on accent | `--on-accent` | `#ffffff` | `#062119` |
| Secondary accent (coral) | `--cool` | `#a8421a` | `#f29d63` |
| Particle dots / edges | `--particle` / `--particle-line` | `#096850` / `#52635e` | `#38d9a9` / `#6b8ba3` |
