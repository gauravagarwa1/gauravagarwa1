import { chromium } from "playwright";
import fs from "node:fs/promises";

const output = "docs/screenshots";
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 }, deviceScaleFactor: 1 });
await page.goto("https://github.com/gauravagarwa1", { waitUntil: "domcontentloaded", timeout: 120000 });
await page.waitForTimeout(2500);
await page.screenshot({ path: `${output}/01-github-profile-page.png`, fullPage: true });
await browser.close();
console.log("Captured the public GitHub profile page.");
