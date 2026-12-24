const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..");
const url = pathToFileURL(path.join(root, "index.html")).href;
const docs = path.join(root, "docs");

function ratio(a, b) {
  const parse = function (s) { return s.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number); };
  const lum = function (s) {
    const c = parse(s).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const x = lum(a), y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

(async function () {
  require("node:fs").mkdirSync(docs, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, colorScheme: "light" });
  const page = await context.newPage();
  const requests = [];
  page.on("request", function (r) { requests.push(r.url()); });
  await page.goto(url, { waitUntil: "load" });
  await page.screenshot({ path: path.join(docs, "mobile-decimal.png"), fullPage: true });

  const overflow = await page.evaluate(function () { return document.documentElement.scrollWidth - window.innerWidth; });
  assert.ok(overflow <= 1, "horizontal overflow at 375px: " + overflow + "px");

  const tenth = page.locator(".count-grid .num").nth(10);
  assert.equal((await tenth.locator(".value").textContent()).trim(), "10");
  await page.locator("#mode-switch").click();
  assert.equal(await page.locator("html").getAttribute("data-mode"), "base11");
  assert.ok(page.url().endsWith("#base11"), "hash did not update");
  assert.equal((await tenth.locator(".value").textContent()).trim(), "v");
  await page.screenshot({ path: path.join(docs, "mobile-base11.png"), fullPage: true });

  await tenth.click();
  assert.equal((await tenth.locator(".value").textContent()).trim(), "10");
  assert.match(await tenth.getAttribute("aria-label"), /decimal$/);
  await tenth.press("Escape");
  assert.equal((await tenth.locator(".value").textContent()).trim(), "v");

  await page.locator("#conv-dec").fill("0.1");
  assert.equal((await page.locator("#conv-b11-value").textContent()).trim(), "0.11111111\u2026");
  await page.locator("#calc-expression").fill("v+1");
  await page.locator('.keypad button[data-key="="]').click();
  assert.equal((await page.locator("#calc-result .value").textContent()).trim(), "10");

  await page.goto(url + "#base11", { waitUntil: "load" });
  assert.equal(await page.locator("html").getAttribute("data-mode"), "base11");
  await page.goto(url + "#decimal", { waitUntil: "load" });
  assert.equal(await page.locator("html").getAttribute("data-mode"), "decimal");

  const external = requests.filter(function (r) { return !r.startsWith("file:") && !r.startsWith("data:"); });
  assert.deepEqual(external, [], "external requests: " + external.join(", "));

  const fontLoads = requests.filter(function (r) { return /\.woff2($|\?)/i.test(r); });
  assert.ok(fontLoads.length >= 2, "expected Montserrat woff2 files to load");

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.screenshot({ path: path.join(docs, "desktop.png"), fullPage: true });
  const fontFamily = await page.evaluate(function () { return getComputedStyle(document.body).fontFamily; });
  assert.match(fontFamily, /Montserrat/i, "body font family should include Montserrat: " + fontFamily);
  const bodyTabular = await page.evaluate(function () { return getComputedStyle(document.body).fontVariantNumeric; });
  assert.match(bodyTabular, /tabular-nums/i, "tabular numerals not enabled: " + bodyTabular);

  const light = await page.evaluate(function () {
    const b = getComputedStyle(document.body);
    const n = getComputedStyle(document.querySelector(".b11-value"));
    return { bg: b.backgroundColor, ink: b.color, accent: n.color };
  });
  assert.ok(ratio(light.ink, light.bg) >= 4.5, "light ink contrast " + ratio(light.ink, light.bg));
  assert.ok(ratio(light.accent, light.bg) >= 4.5, "light accent contrast " + ratio(light.accent, light.bg));

  const theme = await page.evaluate(function () {
    return {
      scheme: getComputedStyle(document.documentElement).colorScheme,
      meta: document.querySelector('meta[name="theme-color"]').content,
      digit: getComputedStyle(document.querySelector('.keypad button[data-key="7"]')).backgroundColor,
      vKey: getComputedStyle(document.querySelector('.keypad button[data-key="v"]')).backgroundColor,
      operator: getComputedStyle(document.querySelector('.keypad button[data-key="+"]')).backgroundColor,
    };
  });
  assert.equal(theme.scheme, "light", "color-scheme should be light");
  assert.equal(theme.meta, "#fff6e5", "theme-color should be cream");
  assert.notEqual(theme.digit, theme.vKey, "digit and v keys must differ");
  assert.notEqual(theme.digit, theme.operator, "digit and operator keys must differ");
  assert.notEqual(theme.vKey, theme.operator, "v and operator keys must differ");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("#mode-switch").click();
  const animation = await page.locator(".count-grid .num .value").first().evaluate(function (el) { return getComputedStyle(el).animationName; });
  assert.equal(animation, "none", "reduced motion animation not disabled");

  await browser.close();
  console.log("Browser checks passed; screenshots written to docs/");
})().catch(function (error) { console.error(error); process.exit(1); });
