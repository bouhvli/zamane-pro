// Contrast + oklch for the landing directions. Reads the binding tokens; no network.
// Usage (from project root): node .ux-forge/landing/directions/contrast.mjs
import { readFileSync } from "node:fs";
const css = readFileSync("src/client/styles/tokens.css", "utf8");
const block = (re) => Object.fromEntries([...css.match(re)[1].matchAll(/--([a-z-]+):(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
const light = block(/^:root\{([^}]*)\}/m);
const dark = block(/:root\[data-theme="dark"\]\{([^}]*)\}/);
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const L = (h) => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const oklch = (h) => {
  const [r, g, b] = rgb(h).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const Lk = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B); let H = (Math.atan2(B, A) * 180) / Math.PI; if (H < 0) H += 360;
  return `oklch(${(Lk * 100).toFixed(1)}% ${C.toFixed(3)} ${C < 0.005 ? 0 : H.toFixed(0)})`;
};
const pairs = [
  ["ink", "surface", 4.5], ["ink", "surface-raised", 4.5], ["ink-muted", "surface", 4.5], ["ink-muted", "surface-raised", 4.5],
  ["ink-muted", "surface-sunken", 4.5], ["on-majorelle", "majorelle", 4.5], ["majorelle", "surface", 4.5], ["majorelle", "surface-raised", 4.5],
  ["saffron-ink", "surface", 4.5], ["saffron-ink", "surface-raised", 4.5], ["on-saffron", "saffron", 4.5], ["terracotta-ink", "surface", 4.5],
  ["majorelle-ink", "majorelle-soft", 4.5], ["terracotta-ink", "terracotta-soft", 4.5], ["zellige-ink", "zellige-soft", 4.5],
  ["ink", "surface-sunken", 4.5], ["line-strong", "surface", 3], ["line-strong", "surface-raised", 3], ["majorelle", "surface", 3],
  ["terracotta", "surface", 3], ["saffron", "surface", 3], ["zellige", "surface", 3], ["line", "surface", 1],
];
for (const [name, t] of [["LIGHT", light], ["DARK", dark]]) {
  console.log(`\n${name}`);
  for (const [fg, bg, min] of pairs) {
    const r = ratio(t[fg], t[bg]);
    console.log(`${(fg + " / " + bg).padEnd(34)} ${r.toFixed(2).padStart(5)}:1  ${min > 1 ? (r >= min ? "ok " : "LOW") + " (need " + min + ")" : "decor"}`);
  }
}
console.log("\nOKLCH");
for (const k of ["surface", "surface-raised", "surface-sunken", "line", "line-strong", "ink", "ink-muted", "majorelle", "majorelle-soft", "saffron", "saffron-ink", "terracotta", "terracotta-soft", "zellige"])
  console.log(k.padEnd(16), light[k], oklch(light[k]).padEnd(24), "| dark", dark[k], oklch(dark[k]));
