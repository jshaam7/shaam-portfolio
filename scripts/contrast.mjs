import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const css = readFileSync(
  new URL("../public/colors.css", import.meta.url),
  "utf8",
);
function rgb(hex) {
  return hex.match(/../g).map((v) => parseInt(v, 16) / 255);
}
function luminance(channels) {
  return channels
    .slice(0, 3)
    .reduce(
      (a, c, i) =>
        a +
        [0.2126, 0.7152, 0.0722][i] *
          (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4),
      0,
    );
}
for (const [, name, body] of css.matchAll(/([^{}]+)\{([^}]+)\}/g)) {
  const c = Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*#(\w+)/g)].map(([, key, hex]) => [
      key,
      rgb(hex),
    ]),
  );
  const ratio = (a, b) => {
    const x = luminance(a) + 0.05,
      y = luminance(b) + 0.05;
    return Math.max(x / y, y / x);
  };
  const bases = [c.canvas, c.surface, c.layer];
  const tinted = bases.map((b) =>
    b.map((v, i) => v * (1 - c.tint[3]) + c.tint[i] * c.tint[3]),
  );
  console.log(name.trim());
  function test(key, against, min = 4.5) {
    const n = Math.min(...against.map((bg) => ratio(c[key], bg)));
    console.log(key, n.toFixed(2));
    assert(n >= min);
  }
  for (const k of ["ink", "secondary", "muted", "accent", "hover"])
    test(k, bases);
  test("accent", tinted);
  test("on-accent", [c.accent, c.hover]);
  for (const k of ["control", "chart-1", "chart-2", "chart-3", "chart-4"])
    test(k, bases, 3);
}
