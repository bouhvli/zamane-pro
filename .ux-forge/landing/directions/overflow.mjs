// Lists elements wider than a 390 px viewport. Usage: node .ux-forge/landing/directions/overflow.mjs <file>
import { chromium } from "@playwright/test";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto(pathToFileURL(resolve(process.argv[2])).href, { waitUntil: "networkidle" });
console.log(await p.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > 391).slice(0, 8).map((e) => `${e.tagName}.${e.className.baseVal ?? e.className} right=${Math.round(e.getBoundingClientRect().right)}`)));
await b.close();
