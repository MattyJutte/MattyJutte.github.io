// Optional production-browser audit; see COMPLIANCE_REVIEW.md for setup and limits.
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
const url = process.env.PORTFOLIO_URL || "http://127.0.0.1:3107";
const output = process.env.QA_OUTPUT || "/tmp/portfolio-compliance";
const axeScript = readFileSync(
  process.env.AXE_SCRIPT ||
    new URL("../node_modules/axe-core/axe.min.js", import.meta.url),
  "utf8",
);
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const audits = [];
const errors = [];
let checks = 0;
function check(description, condition) {
  assert.ok(condition, description);
  checks++;
  console.log(`PASS ${description}`);
}
async function audit(page, name) {
  await page.addScriptTag({ content: axeScript });
  const result = await page.evaluate(async () => {
    const r = await window.axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
    });
    return {
      violations: r.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
      incomplete: r.incomplete.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          reason: n.failureSummary,
        })),
      })),
    };
  });
  audits.push({ name, ...result });
  check(
    `${name}: no automated WCAG violations`,
    result.violations.length === 0,
  );
}
function luminance(hex) {
  let value = hex.trim().replace("#", "");
  if (value.length === 3) value = [...value].map((c) => c + c).join("");
  assert.match(value, /^[0-9a-f]{6}$/i);
  const rgb = value
    .match(/../g)
    .map((v) => parseInt(v, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
function contrast(a, b) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  const origins = new Set();
  page.on("request", (r) => origins.add(new URL(r.url()).origin));
  await page.goto(url, { waitUntil: "networkidle" });
  check(
    "privacy is linked from contact and footer",
    (await page.locator('a[href$="/privacy/"]').count()) >= 2,
  );
  check(
    "all content images have descriptive alternatives",
    await page
      .locator("img")
      .evaluateAll(
        (images) =>
          images.length > 0 &&
          images.every(
            (image) => (image.getAttribute("alt") || "").trim().length > 5,
          ),
      ),
  );
  check(
    "no contact forms or third-party frames",
    (await page.locator("form, iframe").count()) === 0,
  );
  for (const theme of ["dark", "light"]) {
    await page.evaluate(
      (theme) => (document.documentElement.dataset.theme = theme),
      theme,
    );
    await audit(page, `home-${theme}`);
    const palette = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return Object.fromEntries(
        [
          "--text",
          "--muted",
          "--subtle",
          "--accent",
          "--green",
          "--bg",
          "--surface",
          "--surface-raised",
          "--section-bg",
        ].map((key) => [key, style.getPropertyValue(key).trim()]),
      );
    });
    const pairs = [];
    for (const foreground of [
      "--text",
      "--muted",
      "--subtle",
      "--accent",
      "--green",
    ]) {
      for (const background of [
        "--bg",
        "--surface",
        "--surface-raised",
        "--section-bg",
      ]) {
        const ratio = contrast(palette[foreground], palette[background]);
        pairs.push({ foreground, background, ratio });
        assert.ok(
          ratio >= 4.5,
          `${theme}: ${foreground} on ${background}: ${ratio}`,
        );
      }
    }
    audits.push({ name: `${theme}-base-palette`, pairs });
    check(`${theme}: 20 base text/background pairs meet 4.5:1`, true);
  }
  check(
    "primary button text contrast meets 4.5:1 in both themes",
    contrast("#20173e", "#ad9ff9") >= 4.5 &&
      contrast("#ffffff", "#6950cc") >= 4.5,
  );
  await page.goto(`${url}/privacy/`, { waitUntil: "networkidle" });
  check(
    "privacy page title stays specific after hydration",
    (await page.title()).startsWith("Privacy & cookies"),
  );
  check(
    "contact retention is one year",
    (await page.locator("#privacy-email + p + p + p").textContent()).includes(
      "één jaar",
    ),
  );
  for (const theme of ["dark", "light"]) {
    await page.evaluate(
      (theme) => (document.documentElement.dataset.theme = theme),
      theme,
    );
    await audit(page, `privacy-${theme}-nl`);
  }
  await page.getByRole("button", { name: "Switch to English" }).click();
  check(
    "privacy language and description follow English selection",
    (await page.locator("html").getAttribute("lang")) === "en" &&
      (
        await page.locator('meta[name="description"]').getAttribute("content")
      ).startsWith("How my personal portfolio"),
  );
  await audit(page, "privacy-light-en");
  await page.evaluate(() => {
    localStorage.setItem("portfolio-theme", "light");
    localStorage.setItem(
      "portfolio-discoveries-v1",
      JSON.stringify({
        version: 1,
        found: ["golf"],
        golfBest: 5,
        reactionBest: 200,
      }),
    );
    localStorage.setItem("unrelated-app-data", "keep me");
  });
  const clear = page.getByRole("button", {
    name: "Clear saved site data",
    exact: true,
  });
  await clear.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  check(
    "confirmation reachable with keyboard",
    await page
      .getByRole("button", { name: "Yes, clear site data" })
      .evaluate((e) => e === document.activeElement),
  );
  await page.keyboard.press("Enter");
  check(
    "clear returns focus and announces result",
    (await clear.evaluate((e) => e === document.activeElement)) &&
      (await page.getByRole("status").textContent()).includes("cleared"),
  );
  const storage = await page.evaluate(() => ({ ...localStorage }));
  check(
    "only portfolio data is removed",
    storage["unrelated-app-data"] === "keep me" &&
      !Object.keys(storage).some((k) => k.startsWith("portfolio-")),
  );
  await page.reload({ waitUntil: "networkidle" });
  check(
    "cleared choices stay cleared on reload",
    (await page.locator("html").getAttribute("lang")) === "nl" &&
      (await page.locator("html").getAttribute("data-theme")) === "dark" &&
      (await page.evaluate(() =>
        localStorage.getItem("portfolio-discoveries-v1"),
      )) === null,
  );
  await page.setViewportSize({ width: 320, height: 740 });
  check(
    "privacy reflows at 320px",
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await audit(page, "privacy-mobile-dark-nl");
  await page.screenshot({
    path: `${output}/privacy-mobile.png`,
    fullPage: true,
  });
  check(
    "no external requests or cookies in the tested flows",
    [...origins].every((origin) => origin === new URL(url).origin) &&
      (await context.cookies()).length === 0,
  );

  const blockedContext = await browser.newContext();
  const blocked = await blockedContext.newPage();
  await blocked.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Blocked storage");
      },
    }),
  );
  await blocked.goto(`${url}/privacy/`);
  await blocked
    .getByRole("button", { name: "Wis opgeslagen sitegegevens", exact: true })
    .click();
  await blocked
    .getByRole("button", { name: "Ja, sitegegevens wissen", exact: true })
    .click();
  check(
    "blocked storage produces an honest failure message",
    (await blocked.getByRole("status").textContent()).includes(
      "Niet alles kon worden gewist",
    ),
  );

  const noJsContext = await browser.newContext({ javaScriptEnabled: false });
  const noJs = await noJsContext.newPage();
  const response = await noJs.goto(`${url}/privacy/`);
  check(
    "privacy text and contact work without JavaScript",
    response.status() === 200 &&
      (await noJs.locator("#privacy-rights").count()) === 1 &&
      (await noJs.locator('a[href^="mailto:"]').count()) >= 1,
  );
  check("no page JavaScript errors", errors.length === 0);
} finally {
  writeFileSync(
    `${output}/privacy-audit.json`,
    JSON.stringify({ checks, errors, audits }, null, 2),
  );
  await browser.close();
}
console.log(`Completed ${checks} privacy/accessibility checks.`);
