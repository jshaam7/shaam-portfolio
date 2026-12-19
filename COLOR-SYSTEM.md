# Portfolio color system

Copy [colors.css](public/colors.css) into the application stylesheet. The portfolio defaults to the system color preference. Set `data-theme="dark"` on the document element for dark mode. The portfolio remembers the visitor’s selection on their device.

| Purpose | Token | Light | Dark |
|---|---|---|---|
| Canvas | `--canvas` | #f7f6f2 | #10151e |
| Elevated card | `--surface` | #ffffff | #1a212d |
| Code and diagram layer | `--layer` | #eef0f3 | #242e3e |
| Decorative divider | `--border` | #d5dae2 | #364254 |
| Control outline | `--control` | #727c8b | #8291a8 |
| Primary text | `--ink` | #18212f | #f2f5fa |
| Secondary text | `--secondary` | #414d60 | #cbd3e0 |
| Muted text | `--muted` | #556174 | #acb9cd |
| Cobalt action | `--accent` | #204cc3 | #97b6ff |
| Action hover | `--hover` | #153897 | #bbd0ff |
| Action label | `--on-accent` | #ffffff | #101b33 |
| Translucent fill | `--tint` | #204cc310 | #97b6ff18 |
| Chart • blue | `--chart-1` | #326695 | #80b7e4 |
| Chart • orange | `--chart-2` | #af581d | #eead69 |
| Chart • teal | `--chart-3` | #147868 | #62c8b3 |
| Chart • plum | `--chart-4` | #895386 | #da9fd2 |

## Usage

Keep roughly 90% of interface area neutral. Preserve source colors in screenshots, photos and the simulated world.

- **Case-study metrics** use a surface card with a decorative border, one accent number with tabular figures and a secondary caption. Use the tint sparingly behind a selected metric or pill.
- **Code and architecture** use the layer background, ink labels and control outlines for meaningful boundaries. Pair the four chart colors with solid, dashed, dotted and dash-dot strokes or circle, square, triangle and diamond markers. Label series directly and separate touching fills with a canvas stroke. Use ink for small labels.
- **Consulting actions** use one filled accent button with the on-accent label. Change only its fill on hover. Give secondary actions text links and underline active tabs. Preserve a visible focus ring.
- **Contrast** run `node scripts/contrast.mjs` after changing tokens. Across canvas, surface and layer, normal text meets [WCAG AA](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) at 4.5:1 or better. Meaningful controls and chart marks meet [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) at 3:1 or better. The subtle border is decorative. Tests measure foreground/background pairs, not arbitrary series against each other or text inside photographs.
