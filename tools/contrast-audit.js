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
  console.log("contrast-audit: Playwright not available; skipping rendered audit.");
  process.exit(0);
}

const root = path.join(__dirname, "..");
const url = pathToFileURL(path.join(root, "index.html")).href;
const docs = path.join(root, "docs");
fs.mkdirSync(docs, { recursive: true });

const browserAudit = `(() => {
  window.__auditChecks = [];
  function parseColor(s) {
    if (!s) return null;
    s = s.trim();
    if (s === "transparent") return [0, 0, 0, 0];
    let m = s.match(/^rgba?\\(\\s*([\\d.]+)[,\\s]+([\\d.]+)[,\\s]+([\\d.]+)(?:[,\\s/]+([\\d.]+))?\\s*\\)$/i);
    if (m) return [+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]];
    m = s.match(/^color\\(srgb\\s+([\\d.]+)[\\s]+([\\d.]+)[\\s]+([\\d.]+)(?:\\s*\\/\\s*([\\d.]+%?))?\\s*\\)$/i);
    if (m) {
      const a = m[4] == null ? 1 : (m[4].endsWith("%") ? parseFloat(m[4]) / 100 : +m[4]);
      return [+m[1] * 255, +m[2] * 255, +m[3] * 255, a];
    }
    return null;
  }
  function over(fg, bg) {
    return [fg[0] * fg[3] + bg[0] * (1 - fg[3]), fg[1] * fg[3] + bg[1] * (1 - fg[3]), fg[2] * fg[3] + bg[2] * (1 - fg[3]), 1];
  }
  function toHex(c) { return "#" + [0, 1, 2].map(i => Math.round(c[i]).toString(16).padStart(2, "0")).join(""); }
  function lum(c) {
    const v = [0, 1, 2].map(i => { const x = c[i] / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function ratio(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function visible(el) {
    let node = el;
    while (node && node.nodeType === 1) {
      const st = getComputedStyle(node);
      if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
      node = node.parentElement;
    }
    return el.getClientRects().length > 0;
  }
  function effectiveBg(el) {
    const chain = [];
    let node = el;
    while (node && node.nodeType === 1) { chain.unshift(node); node = node.parentElement; }
    let base = [255, 255, 255, 1];
    let img = false;
    const stops = [];
    for (const n of chain) {
      const st = getComputedStyle(n);
      const bg = parseColor(st.backgroundColor);
      if (bg && bg[3] > 0) base = over(bg, base);
      const bi = st.backgroundImage;
      if (bi && bi !== "none") {
        if (/url\\(/i.test(bi)) img = true;
        const colors = bi.match(/rgba?\\([^)]+\\)|color\\(srgb[^)]+\\)/gi) || [];
        for (const token of colors) {
          const c = parseColor(token);
          if (c) stops.push(over([c[0], c[1], c[2], c[3] == null ? 1 : c[3]], base));
        }
      }
    }
    return img ? { colors: [base], image: true } : { colors: stops.length ? stops.concat([base]) : [base], image: false };
  }
  function selector(el) {
    const tag = el.tagName.toLowerCase();
    const id = el.id ? "#" + el.id : "";
    const cls = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\\s+/).slice(0, 2).join(".") : "";
    return tag + id + cls;
  }
  let seq = 0;
  function record(el, label, fgStr, bgObj, min, pseudo) {
    if (!el || !visible(el)) return;
    const fg = parseColor(fgStr);
    if (!fg || fg[3] <= 0) return;
    for (const bgc of bgObj.colors) {
      const col = fg[3] < 1 ? over(fg, bgc) : fg;
      const r = ratio(col, bgc);
      if (!el.dataset.auditId) el.dataset.auditId = "a" + (++seq);
      window.__auditChecks.push({
        selector: selector(el) + (pseudo ? "::" + pseudo : ""),
        state: label,
        mode: document.documentElement.dataset.mode || "decimal",
        fg: toHex(col),
        bg: toHex(bgc),
        ratio: +r.toFixed(2),
        min,
        pass: !bgObj.image && r >= min,
        reason: bgObj.image ? "background image (unverifiable)" : (r >= min ? "pass" : "below " + min + ":1"),
        auditId: el.dataset.auditId,
      });
    }
  }
  function collectText(state, scope) {
    const nodes = document.createTreeWalker(scope || document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = nodes.nextNode())) {
      if (!n.nodeValue.trim()) continue;
      const el = n.parentElement;
      if (!el || !visible(el) || /^(script|style|title|meta)$/i.test(el.tagName)) continue;
      const st = getComputedStyle(el);
      const large = parseFloat(st.fontSize) >= 24 || (parseFloat(st.fontSize) >= 18.66 && parseInt(st.fontWeight, 10) >= 700);
      record(el, state, st.color, effectiveBg(el), large ? 3 : 4.5, "");
    }
    const all = scope ? [scope, ...scope.querySelectorAll("*")] : [document.body, ...document.body.querySelectorAll("*")];
    for (const el of all) {
      if (!visible(el)) continue;
      for (const p of ["::before", "::after"]) {
        const st = getComputedStyle(el, p);
        const content = st.content;
        if (!content || content === "none" || content === "normal" || content === '""' || content === "''") continue;
        const large = parseFloat(st.fontSize) >= 24 || (parseFloat(st.fontSize) >= 18.66 && parseInt(st.fontWeight, 10) >= 700);
        record(el, state, st.color, effectiveBg(el), large ? 3 : 4.5, p.slice(2));
      }
      if (el.matches("input[placeholder]")) {
        const ph = getComputedStyle(el, "::placeholder");
        if (ph.color) record(el, state, ph.color, effectiveBg(el), 4.5, "placeholder");
      }
    }
  }
  function collectBorders(state, scope) {
    const all = scope ? [scope, ...scope.querySelectorAll("*")] : [document.body, ...document.body.querySelectorAll("*")];
    for (const el of all) {
      if (!visible(el) || !el.matches("button, input, [role=switch], .switch, .num, .card, .badge, .calculator, .table-wrap, .callout, .hero-note")) continue;
      const st = getComputedStyle(el);
      const sides = ["Top", "Right", "Bottom", "Left"].map(s => ({ w: parseFloat(st["border" + s + "Width"]), c: st["border" + s + "Color"] }));
      const side = sides.find(s => s.w > 0 && parseColor(s.c) && parseColor(s.c)[3] > 0);
      if (side) record(el, state, side.c, effectiveBg(el.parentElement || document.body), 3, "border");
      if (st.outlineStyle !== "none" && parseFloat(st.outlineWidth) > 0) record(el, state, st.outlineColor, effectiveBg(el.parentElement || document.body), 3, "outline");
    }
  }
  window.__audit = { collectText, collectBorders };
  return true;
})()`;

async function main() {
  const browser = await playwright.chromium.launch();
  const results = [];
  const failures = [];
  const seen = new Set();
  let failureShot = 0;

  function addChecks(list, viewport, mode) {
    for (const c of list) {
      const key = [c.selector, c.mode, c.state, c.fg, c.bg, c.min].join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      c.viewport = viewport;
      c.mode = mode;
      results.push(c);
      if (!c.pass) failures.push(c);
    }
  }
  async function collect(page, state, scopeSelector, kind, viewport, mode) {
    const list = await page.evaluate(function ({ state, sel, kind }) {
      const scope = sel ? document.querySelector(sel) : document.body;
      const start = window.__auditChecks.length;
      if (kind !== "border") window.__audit.collectText(state, scope);
      if (kind !== "text") window.__audit.collectBorders(state, scope);
      return window.__auditChecks.slice(start);
    }, { state, sel: scopeSelector || null, kind: kind || "both" });
    addChecks(list, viewport, mode);
  }

  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, colorScheme: "light" });
  const page = await context.newPage();
  await page.goto(url + "#decimal", { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(browserAudit);

  for (const viewport of [{ width: 375, height: 812 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const mode of ["decimal", "base11"]) {
      await page.goto(url + "#" + mode, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(browserAudit);
      await collect(page, "default (" + viewport.width + "px)", null, "both", viewport.width, mode);

      await page.keyboard.press("Tab");
      for (const sel of ["#mode-switch", ".count-grid .num", "#conv-dec", ".keypad button[data-key='7']", "#mode-badge", "#conv-b11-value"]) {
        const loc = page.locator(sel).first();
        if (!(await loc.count())) continue;
        await loc.focus();
        await collect(page, "keyboard focus (" + viewport.width + "px)", sel, "both", viewport.width, mode);
      }
      await page.evaluate(() => document.activeElement && document.activeElement.blur());

      for (const sel of [".switch", ".count-grid .num", ".keypad button[data-key='7']", "#conv-dec"]) {
        const loc = page.locator(sel).first();
        if (!(await loc.count())) continue;
        await loc.hover();
        await collect(page, "hover (" + viewport.width + "px)", sel, "both", viewport.width, mode);
      }
      await page.mouse.move(0, 0);

      if (viewport.width === 375) {
        const box = await page.locator(".keypad button[data-key='7']").first().boundingBox();
        if (box) {
          await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
          await page.mouse.down();
          await collect(page, "active/pressed (375px)", ".keypad button[data-key='7']", "both", viewport.width, mode);
          await page.mouse.up();
        }
        const revealNum = page.locator(".count-grid .num").nth(mode === "decimal" ? 10 : 0);
        await revealNum.click();
        await collect(page, "tap-to-reveal (375px)", ".count-grid .num.revealed", "both", viewport.width, mode);
        await collect(page, "tap-to-reveal note (375px)", "#reveal-note", "both", viewport.width, mode);
        await page.keyboard.press("Escape");

        const disabledSel = ".keypad button[data-key='clear']";
        await page.evaluate(s => { document.querySelector(s).disabled = true; }, disabledSel);
        await collect(page, "disabled key simulated (375px)", disabledSel, "both", viewport.width, mode);
        await page.evaluate(s => { document.querySelector(s).disabled = false; }, disabledSel);
      }
    }
  }

  let lastGroup = "";
  for (const c of failures) {
    const group = c.viewport + "|" + c.mode;
    if (group !== lastGroup) {
      await page.setViewportSize({ width: c.viewport, height: c.viewport === 375 ? 812 : 900 });
      await page.goto(url + "#" + c.mode, { waitUntil: "load" });
      await page.evaluate(browserAudit);
      lastGroup = group;
    }
    const el = await page.$('[data-audit-id="' + c.auditId + '"]');
    if (!el) continue;
    failureShot++;
    await page.evaluate(({ auditId, note }) => {
      document.querySelectorAll(".audit-fail").forEach(n => { n.classList.remove("audit-fail"); n.removeAttribute("data-audit-note"); });
      const target = document.querySelector('[data-audit-id="' + auditId + '"]');
      if (!target) return;
      target.classList.add("audit-fail");
      target.setAttribute("data-audit-note", note);
      if (!document.getElementById("audit-fail-style")) {
        const style = document.createElement("style");
        style.id = "audit-fail-style";
        style.textContent = '.audit-fail{outline:4px dashed #d90000 !important;outline-offset:2px !important;box-shadow:0 0 0 8px rgba(217,0,0,.2) !important;}';
        document.head.appendChild(style);
      }
    }, { auditId: c.auditId, note: c.selector + " " + c.ratio + ":1 (" + c.reason + ")" });
    await page.screenshot({ path: path.join(docs, "contrast-failure-" + String(failureShot).padStart(2, "0") + ".png"), fullPage: true });
  }
  await page.evaluate(() => document.querySelectorAll(".audit-fail").forEach(n => { n.classList.remove("audit-fail"); n.removeAttribute("data-audit-note"); }));

  await browser.close();

  const sorted = results.slice().sort((a, b) => (a.pass === b.pass ? a.ratio - b.ratio : (a.pass ? 1 : -1)));
  const table = [
    "# Rendered contrast audit",
    "",
    "Measured on the real rendered page at 375px and 1280px in Decimal and Base 11 modes with Playwright Chromium, walking ancestor backgrounds and blending transparency/gradients.",
    "",
    "- Checks: " + results.length + ", failures: " + failures.length,
    "- Thresholds: 4.5:1 normal text, 3:1 large text (>=24px or >=18.66px bold) and UI borders/focus rings.",
    "",
    "| Selector | Mode | State | Foreground | Background | Ratio | Pass/Fail |",
    "|---|---|---|---|---|---:|---|",
  ].concat(sorted.map(c => "| " + [c.selector, c.mode, c.state, c.fg, c.bg, c.ratio.toFixed(2) + ":1", c.pass ? "PASS" : "FAIL (" + c.reason + ")"].join(" | ") + " |"));
  fs.writeFileSync(path.join(docs, "contrast-report.md"), table.join("\n") + "\n");

  console.log("  contrast audit: " + results.length + " checks, " + failures.length + " failures; report at docs/contrast-report.md");
  if (failures.length) {
    console.log("  failures:");
    for (const c of failures.slice(0, 30)) console.log("  - " + c.selector + " [" + c.mode + ", " + c.state + "] " + c.fg + " on " + c.bg + " = " + c.ratio + ":1");
    process.exit(1);
  }
}

main().catch(err => { console.error(err); process.exit(1); });
