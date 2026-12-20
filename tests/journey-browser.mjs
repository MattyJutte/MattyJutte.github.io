import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
const url = process.env.PORTFOLIO_URL || "http://127.0.0.1:3107";
const output = process.env.QA_OUTPUT || "/tmp/portfolio-journey";
mkdirSync(output, { recursive: true });
const axeScript = readFileSync(
  process.env.AXE_SCRIPT ||
    new URL("../node_modules/axe-core/axe.min.js", import.meta.url),
  "utf8",
);
const browser = await chromium.launch({ headless: true });
const errors = [];
const audits = [];
let checks = 0;
function check(name, value) {
  assert.ok(value, name);
  checks++;
  console.log(`PASS ${name}`);
}

async function geometry(page, label) {
  const measured = await page.locator(".journey").evaluate((root) => {
    const scale = root.querySelector(".journey-scale").getBoundingClientRect();
    const bars = [...root.querySelectorAll(".journey-stop")].map((row) => {
      const rect = row
        .querySelector(".journey-duration-bar")
        .getBoundingClientRect();
      const track = row
        .querySelector(".journey-range-drawing")
        .getBoundingClientRect();
      const bar = row.querySelector(".journey-duration-bar");
      return {
        id: row.dataset.step,
        left: rect.x - track.x,
        width: rect.width,
        trackX: track.x,
        trackWidth: track.width,
        start: +bar.dataset.start,
        end: +bar.dataset.end,
        ongoing: bar.dataset.current === "true",
      };
    });
    return {
      height: root.getBoundingClientRect().height,
      scaleX: scale.x,
      scaleWidth: scale.width,
      bars,
      viewport: innerWidth,
      pageWidth: document.documentElement.scrollWidth,
    };
  });
  check(`${label}: no page overflow`, measured.pageWidth <= measured.viewport);
  check(
    `${label}: all five rows use the same year axis`,
    measured.bars.length === 5 &&
      measured.bars.every(
        (b) =>
          Math.abs(b.trackX - measured.scaleX) < 1 &&
          Math.abs(b.trackWidth - measured.scaleWidth) < 1,
      ),
  );
  const school = measured.bars.find((b) => b.id === "education-1");
  const uithof = measured.bars.find((b) => b.id === "work-2");
  check(
    `${label}: five years is ten times six months`,
    Math.abs(school.width / uithof.width - 10) < 0.06,
  );
  const unit = school.width / 5;
  check(
    `${label}: all intervals have proportional widths`,
    measured.bars.every(
      (b) => Math.abs(b.width - (b.end - b.start) * unit) < 0.08,
    ),
  );
  return measured;
}
async function audit(page, name) {
  await page.addScriptTag({ content: axeScript });
  const result = await page.evaluate(async () => {
    const r = await window.axe.run("#ervaring", {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
    });
    return {
      violations: r.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
      incomplete: r.incomplete.map((v) => ({
        id: v.id,
        count: v.nodes.length,
      })),
    };
  });
  audits.push({ name, ...result });
  check(
    `${name}: no automated accessibility violations`,
    result.violations.length === 0,
  );
}
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1100 },
    reducedMotion: "reduce",
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.locator("#ervaring").scrollIntoViewIfNeeded();
  await page.locator(".journey-year").first().waitFor();
  const forward = await geometry(page, "desktop");
  check(
    "desktop: complete closed timeline stays under 850px",
    forward.height < 850,
  );
  check(
    "all five cards start collapsed",
    (await page.locator(".journey-card[open]").count()) === 0,
  );
  check(
    "calendar years and present endpoint are visible",
    (await page.locator(".journey-scale").innerText()).includes("2019") &&
      (await page.locator(".journey-now").innerText()) === "Nu",
  );
  check(
    "all three current periods end together",
    forward.bars.filter((b) => b.ongoing).length === 3 &&
      forward.bars
        .filter((b) => b.ongoing)
        .every((b) => Math.abs(b.left + b.width - b.trackWidth) < 0.1),
  );
  await audit(page, "desktop-dark");
  await page
    .locator(".journey")
    .screenshot({ path: `${output}/desktop-dark.png` });
  const school = page.locator('[data-step="education-1"] summary');
  await school.focus();
  await page.keyboard.press("Enter");
  check(
    "keyboard opens the school description",
    (await page
      .locator('[data-step="education-1"] details')
      .getAttribute("open")) !== null &&
      (await page.getByText("Gemiddeld eindexamencijfer: 7,7").isVisible()),
  );
  await page.keyboard.press("Enter");
  check(
    "keyboard collapses without losing focus",
    (await page.locator(".journey-card[open]").count()) === 0 &&
      (await school.evaluate((el) => el === document.activeElement)),
  );
  await page.getByRole("button", { name: "Keer de tijd om" }).click();
  const reversed = await geometry(page, "reversed");
  check(
    "reverse mirrors endpoints and retains bar lengths",
    reversed.bars.every((b) => {
      const old = forward.bars.find((v) => v.id === b.id);
      return (
        Math.abs(b.width - old.width) < 0.1 &&
        Math.abs(b.left - (old.trackWidth - old.left - old.width)) < 0.1
      );
    }),
  );
  check(
    "reversed work list begins with the internship",
    (await page
      .locator('[data-side="work"] .journey-stop')
      .first()
      .getAttribute("data-step")) === "work-0",
  );
  await page.locator(".theme-button").click();
  await audit(page, "desktop-light-reversed");
  await page
    .locator(".journey")
    .screenshot({ path: `${output}/desktop-light-reversed.png` });
  await page.getByRole("button", { name: "Keer de tijd om" }).click();
  await page.getByRole("button", { name: "Switch to English" }).click();
  check(
    "English describes the same five years",
    (
      await page.locator('[data-step="education-1"] summary').innerText()
    ).includes("5 years") &&
      (await page.locator(".journey-now").innerText()) === "Now",
  );
  await page.locator('[data-step="work-0"] summary').click();
  check(
    "internship detail link remains available",
    await page
      .getByRole("link", { name: "More about my internship" })
      .isVisible(),
  );
  await page.locator('[data-step="work-0"] summary').click();
  for (const width of [768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await geometry(page, `${width}px`);
    const labels = await page.locator(".journey-year").evaluateAll((nodes) =>
      nodes
        .map((n) => n.getBoundingClientRect())
        .sort((a, b) => a.x - b.x)
        .map((r) => ({ left: r.x, right: r.right })),
    );
    check(
      `${width}px: year labels do not overlap`,
      labels.every((r, i) => i === 0 || r.left >= labels[i - 1].right),
    );
    if (width === 320) await audit(page, "mobile-light-en");
    await page
      .locator(".journey")
      .screenshot({ path: `${output}/timeline-${width}.png` });
  }
  const noJs = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 1000 },
  });
  await noJs.goto(url);
  await noJs.locator('[data-step="education-1"] summary').click();
  check(
    "native detail cards still work without JavaScript",
    await noJs.getByText("Gemiddeld eindexamencijfer: 7,7").isVisible(),
  );
  check("no hydration or runtime errors", errors.length === 0);
} finally {
  writeFileSync(
    `${output}/results.json`,
    JSON.stringify({ checks, errors, audits }, null, 2),
  );
  await browser.close();
}
console.log(`Completed ${checks} timeline browser checks.`);
