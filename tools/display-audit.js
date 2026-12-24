const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

function loadPlaywright() {
  try { return require("playwright"); } catch (_) {}
  const npxRoot = path.join(process.env.LOCALAPPDATA || "", "npm-cache", "_npx");
  if (fs.existsSync(npxRoot)) {
    for (const dir of fs.readdirSync(npxRoot)) {
      const candidate = path.join(npxRoot, dir, "node_modules", "playwright");
      if (fs.existsSync(path.join(candidate, "package.json"))) return require(candidate);
    }
  }
  return null;
}

const playwright = loadPlaywright();
if (!playwright) {
  console.log("display-audit: Playwright not available; skipping rendered display checks.");
  process.exit(0);
}

const root = path.join(__dirname, "..");
const url = pathToFileURL(path.join(root, "index.html")).href;
const data = require("../data.js");
const assert = require("node:assert/strict");
const byDec = new Map(Object.values(data.values).map(v => [v.dec, v]));

async function checkMode(page, mode) {
  await page.goto(url + "#" + mode, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const report = await page.evaluate(function ({ sourceByDec, mode }) {
    const problems = [];
    const sub = "\u2081\u2081";
    const after = el => getComputedStyle(el, "::after").content;
    const text = document.body.innerText;

    if (mode === "decimal" && text.includes(sub)) problems.push("subscript present in decimal mode text");
    if (mode === "decimal" && document.querySelector("sub")) problems.push("<sub> element present in DOM");

    for (const el of document.querySelectorAll(".num, .b11-static, .b11-value")) {
      const revealed = el.dataset.revealed === "true";
      const isB11 = el.matches(".b11-static, .b11-value") || (mode === "base11" && !revealed) || (mode === "decimal" && revealed);
      const hasSub = after(el).includes(sub);
      if (isB11 && !hasSub) problems.push("missing ₁₁ on " + el.className + " value=" + el.textContent.trim());
      if (!isB11 && hasSub) problems.push("unexpected ₁₁ on " + el.className + " value=" + el.textContent.trim());
    }

    const numRe = /(?:^|[^\w.,])[-−]?\d[\d,]*(?:\.(\d+))?/g;
    for (const match of text.replace(/\u2081\u2081/g, "").matchAll(numRe)) {
      if (match[1] && match[1].length > 8) problems.push(">8 fractional digits in visible text: " + match[0]);
    }
    for (const el of document.querySelectorAll("input")) {
      const m = el.value.replace(/,/g, "").match(/\d+\.(\d+)/);
      if (m && m[1].length > 8) problems.push(">8 fractional digits in input #" + el.id + ": " + el.value);
    }

    for (const el of document.querySelectorAll(".num, .b11-static")) {
      const valueEl = el.querySelector(".value");
      if (!valueEl) continue;
      const shown = valueEl.textContent.trim();
      const dec = el.dataset.dec;
      const entry = sourceByDec[dec];
      if (entry) {
        const expected = el.matches(".b11-static") || (mode === "base11" && el.dataset.revealed !== "true") || (mode === "decimal" && el.dataset.revealed === "true")
          ? entry.b11
          : (el.dataset.decDisplay || entry.dec);
        if (shown !== expected) problems.push("slot mismatch on " + (el.id || el.className) + ": " + shown + " vs " + expected);
        if (/^[0-9vV.−…]+$/.test(expected) && !/^[0-9vV.−…]+$/.test(shown)) problems.push("decimal digits in base-11 slot: " + shown);
        if (/^[0-9.,−… ×⁻¹¹]+$/.test(expected) && !/^[0-9.,−… ×⁻¹¹]+$/.test(shown)) problems.push("base-11 digits in decimal slot: " + shown);
      }
    }
    return { problems, text };
  }, { sourceByDec: Object.fromEntries(byDec), mode });
  assert.deepEqual(report.problems, [], mode + " mode display bugs:\n- " + report.problems.join("\n- "));
  return report.text;
}

(async function () {
  const browser = await playwright.chromium.launch();
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, colorScheme: "light" });
  const page = await context.newPage();

  for (const vp of [{ width: 375, height: 812 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(vp);
    for (const mode of ["decimal", "base11"]) {
      const text = await checkMode(page, mode);
      if (vp.width === 375) {
        if (mode === "decimal") {
          assert.ok(text.includes("0.09090909\u2026"), "one eleventh decimal must show 0.09090909…");
          assert.ok(text.includes("0.33333333\u2026"), "one third decimal must show 0.33333333…");
          assert.ok(text.includes("1.73114153"), "G decimal mantissa must be labelled decimal");
          assert.ok(text.includes("(decimal mantissa; base-eleven exponent)"), "G decimal label missing");
          assert.ok(!text.includes("1.80517090"), "base-11 mantissa must not appear in decimal mode");
          await page.locator("#conv-dec").fill("0.1");
          assert.equal((await page.locator("#conv-b11-value").textContent()).trim(), "0.11111111\u2026");
          await page.locator("#conv-dec").fill("10");
        } else {
          assert.ok(text.includes("0.37373737\u2026"), "one third base-11 must show 0.37373737…");
          assert.ok(text.includes("0.11111111\u2026"), "one tenth base-11 must show 0.11111111…");
          assert.ok(text.includes("0.1"), "one eleventh base-11 must show 0.1");
          assert.ok(text.includes("1.80517090"), "G base-11 mantissa must be 1.80517090");
          assert.ok(text.includes("(base-eleven mantissa and exponent)"), "G base-11 label missing");
          await page.locator("#conv-dec").fill("0.1");
          assert.equal((await page.locator("#conv-b11-value").textContent()).trim(), "0.11111111\u2026");
          await page.locator("#conv-dec").fill("10");
        }
      }
    }
  }

  await browser.close();
  console.log("display-audit: rendered display checks passed in both modes at 375px and 1280px");
})().catch(err => { console.error(err); process.exit(1); });
