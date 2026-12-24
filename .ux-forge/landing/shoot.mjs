// Screenshots at 390 / 768 / 1440 in light and dark, local Playwright only (nothing leaves the project).
// Usage: node .ux-forge/landing/shoot.mjs <file-or-url> <out-dir> [--full] [--hidpi]
// URLs on localhost get /api/* mocked as signed out, so nothing reaches the database.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [target, out = ".ux-forge/landing/screenshots/now"] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const full = process.argv.includes("--full");
const hidpi = process.argv.includes("--hidpi");
const url = /^https?:/.test(target) ? target : pathToFileURL(resolve(target)).href;
mkdirSync(out, { recursive: true });

const sizes = [
  ["390", { width: 390, height: 844 }],
  ["768", { width: 768, height: 1024 }],
  ["1440", { width: 1440, height: 900 }],
];
const browser = await chromium.launch();
for (const scheme of ["light", "dark"]) {
  for (const [name, viewport] of sizes) {
    const ctx = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: hidpi ? 2 : 1, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.route("**/api/**", (route) =>
      route.fulfill({ status: 401, contentType: "application/json", body: JSON.stringify({ error: { code: "unauthenticated", message: "mocked" } }) }),
    );
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${out}/${name}-${scheme}.png`, fullPage: full });
    await ctx.close();
  }
}
await browser.close();
console.log("shots in", out);
