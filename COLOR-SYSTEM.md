# Portfolio Color System — Ink-Black, Night-Bordeaux & Amber-Flame

Defined in [public/colors.css](public/colors.css) from the `ink-black`, `night-bordeaux`, `red-ochre`, `cayenne-red`, `deep-saffron`, and `amber-flame` scales and verified with `node scripts/contrast.mjs` (WCAG AA >= 4.5:1 text, >= 3:1 controls/charts). Pure flat surfaces with zero gradients.

| Purpose | Token | Light | Dark |
|---|---|---|---|
| Canvas | `--canvas` | `#f8f8fc` | `#030820` (`ink-black-950`) |
| Elevated surface | `--surface` | `#ffffff` | `#050b2e` (`ink-black-900`) |
| Recessed / schematic layer | `--layer` | `#e8ebfd` (`ink-black-50`) | `#09165d` (`ink-black-800`) |
| Hairline rule | `--border` | `#d1d7fa` (`ink-black-100`) | `#1d2d7a` |
| Control outline | `--control` | `#4e5988` | `#7487f1` (`ink-black-300`) |
| Primary text | `--ink` | `#050b2e` (`ink-black-900`) | `#fff8e5` (`amber-flame-50`) |
| Secondary text | `--secondary` | `#09165d` (`ink-black-800`) | `#d1d7fa` (`ink-black-100`) |
| Muted text | `--muted` | `#3c4673` | `#a2aff6` (`ink-black-200`) |
| Primary accent (amber/saffron) | `--accent` | `#955604` (`deep-saffron-700`) | `#ffc533` (`amber-flame-400`) |
| Accent hover | `--hover` | `#633903` (`deep-saffron-800`) | `#ffd466` (`amber-flame-300`) |
| Label on accent | `--on-accent` | `#ffffff` | `#241a00` (`amber-flame-950`) |
| Secondary accent (bordeaux/ochre) | `--cool` | `#8a0f3a` (`night-bordeaux-700`) | `#fd8668` (`red-ochre-300`) |
| Particle dots / edges | `--particle` / `--particle-line` | `#c94f03` / `#455eed` | `#ffc533` / `#7487f1` |
