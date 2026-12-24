const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const core = require("../core.js");
const data = require("../data.js");
const ref = require("./reference.js");

let pass = 0, fail = 0;
const failures = [];
function test(name, fn) { try { fn(); pass++; console.log("PASS " + name); } catch (e) { fail++; failures.push(name + ": " + e.message); console.log("FAIL " + name + " - " + e.message); } }
function group(name) { console.log("\n== " + name + " =="); }
function b11(n) { return core.intToBase11(BigInt(n)); }
function r(s) { return core.parseDecimalString(s); }
function fmt(s, o) { return core.formatBase11(r(s), o).text; }
function sourceFor(entry) { return entry.ratio || entry.dec; }
function expectedFor(entry) {
  return ref.decToB11(sourceFor(entry), { approx: !!entry.approx, repeating: !!entry.repeating, maxFrac: entry.maxFrac || 8 }).text;
}
function runtimeValue(entry) {
  const value = entry.ratio ? core.rat(BigInt(entry.ratio[0]), BigInt(entry.ratio[1])) : entry.dec;
  const opts = { approx: !!entry.approx, repeating: !!entry.repeating, maxFrac: entry.maxFrac || 8 };
  return core.toBase11(value, opts).text;
}

group("Section 1: round trip");
test("integers 0..100000", () => {
  for (let n = 0; n <= 100000; n++) assert.equal(core.parseBase11String(b11(n)).n, BigInt(n));
});
test("negatives", () => {
  for (const n of [-1, -10, -11, -121, -299792458, -100000]) {
    assert.equal(core.parseBase11String(b11(n)).n, BigInt(n));
    assert.equal(core.parseBase11String(b11(n)).d, 1n);
  }
});
test("huge BigInts", () => {
  for (const n of [9007199254740993n, 123456789012345678901234567890n, -123456789012345678901234567890n]) {
    assert.equal(core.parseBase11String(core.intToBase11(n)).n, n);
  }
});

group("Section 2: reference table");
const table = [
  ["11","10"],["12","11"],["100","91"],["121","100"],["1000","82v"],["2026","1582"],["299792458","144252569"],
  ["9.80665","9.89671875"]
];
for (const [dec, expected] of table) test("decimal " + dec + " -> " + expected, () => assert.equal(fmt(dec), expected));
const irrationalTable = [
  ["3.141592653589793238462643383279502884197169", "3.16150702"],
  ["2.718281828459045235360287471352662497757247", "2.79v04008"],
  ["1.618033988749894848204586834365638117720309", "1.68866vv0"],
  ["1.414213562373095048801688724209698078569671", "1.46135565"]
];
for (const [dec, expected] of irrationalTable) test("irrational approx -> " + expected, () => assert.equal(fmt(dec, { approx: true }), expected));
test("0.1 -> 0.11111111…", () => assert.equal(fmt("0.1"), "0.11111111\u2026"));
test("one third -> 0.37373737…", () => assert.equal(core.formatBase11(core.rat(1n, 3n)).text, "0.37373737\u2026"));
test("one eleventh -> 0.1", () => assert.equal(core.formatBase11(core.rat(1n, 11n)).text, "0.1"));
test("G mantissa first 6 digits -> 1.80517", () => {
  const mantissa = core.ratMul(r("0.000000000066743"), core.rat(11n ** 10n, 1n));
  const out = core.formatBase11(mantissa, { maxFrac: 6 });
  assert.equal(out.text.slice(0, "1.80517".length), "1.80517");
});

group("Section 7: parser edge cases");
test("zero", () => { assert.deepEqual(core.parseDecimalString("0"), { n: 0n, d: 1n }); assert.deepEqual(core.parseBase11String("0"), { n: 0n, d: 1n }); });
test("-0", () => { assert.equal(core.parseDecimalString("-0").n, 0n); assert.equal(core.parseBase11String("-0").n, 0n); });
test("empty", () => { assert.throws(() => core.parseDecimalString("")); assert.throws(() => core.parseBase11String("")); });
test("lone dot", () => { assert.throws(() => core.parseDecimalString(".")); assert.throws(() => core.parseBase11String(".")); });
test("multiple dots", () => { assert.throws(() => core.parseDecimalString("1.2.3")); assert.throws(() => core.parseBase11String("1.2.3")); });
test("invalid characters", () => { assert.throws(() => core.parseDecimalString("12a")); assert.throws(() => core.parseBase11String("12z")); assert.throws(() => core.parseDecimalString("1e3")); });
test("uppercase V", () => assert.equal(core.parseBase11String("V").n, 10n));
test("leading/trailing whitespace", () => { assert.ok(core.ratEq(core.parseDecimalString("  1.5  "), core.rat(3n, 2n))); assert.equal(core.parseBase11String("  10  ").n, 11n); });
test("unicode minus", () => assert.ok(core.ratEq(core.parseDecimalString("\u22121.5"), core.rat(-3n, 2n))));
test("division by zero", () => assert.throws(() => core.ratDiv(core.rat(1n), core.rat(0n)), /zero/i));

group("Section 3: equation values");
test("all equation values re-derived by reference", () => {
  for (const eq of data.equations) {
    const got = eq.checkKeys.map(function (key) { return data.values[key].b11; });
    assert.deepEqual(got, eq.b11Numbers, eq.id + " b11 numbers");
    eq.checkKeys.forEach(function (key) {
      const entry = data.values[key];
      assert.equal(expectedFor(entry), entry.b11, eq.id + " / " + key);
    });
  }
});
test("guide equation checks", () => {
  assert.deepEqual(["9", "15", "23"], [data.values.pyth9.b11, data.values.pyth16.b11, data.values.pyth25.b11]);
  assert.equal(data.values.force10.b11, "v");
  assert.deepEqual(["13", "37", "4", "v"], [data.values.quad14.b11, data.values.quad40.b11, data.values.root4.b11, data.values.root10.b11]);
});

group("Section 4: data.js integrity");
test("every value matches reference and flags", () => {
  for (const [key, entry] of Object.entries(data.values)) {
    assert.ok(entry.dec, key + " has decimal source");
    assert.ok(entry.b11, key + " has base 11 string");
    assert.equal(expectedFor(entry), entry.b11, key);
    if (entry.approx) assert.equal(!!entry.b11.includes("\u2248"), false, key + " approx flag");
    if (entry.repeating) assert.equal(entry.b11.endsWith("\u2026"), true, key + " repeat flag");
    else assert.equal(entry.b11.endsWith("\u2026"), false, key + " no false repeat");
  }
});

group("Section 5: runtime vs precomputed");
test("converter reproduces every data.js base 11 string", () => {
  for (const [key, entry] of Object.entries(data.values)) assert.equal(runtimeValue(entry), entry.b11, key);
});
test("decimal side reproduces every data.js decimal source", () => {
  for (const [key, entry] of Object.entries(data.values)) {
    const value = entry.ratio ? core.rat(BigInt(entry.ratio[0]), BigInt(entry.ratio[1])) : core.parseDecimalString(entry.dec);
    if (entry.ratio) {
      const digits = entry.dec.split(".")[1].length;
      assert.equal(core.formatDecimal(value, digits), entry.dec, key);
    } else {
      assert.equal(core.formatDecimal(value, 60), entry.dec, key);
    }
  }
});

group("Section 6: calculator");
function calc(expression) { return core.formatBase11(core.calculate(expression)).text; }
test("precedence: 2 + 3 \u00d7 4", () => assert.equal(calc("2+3\u00d74"), "13"));
test("parentheses: (v + 1) \u00d7 v", () => assert.equal(calc("(v+1)\u00d7v"), "v0"));
test("v + 1 = 10", () => assert.equal(calc("v+1"), "10"));
test("10 \u00d7 10 = 100", () => assert.equal(calc("10\u00d710"), "100"));
test("v \u00d7 v = 91", () => assert.equal(calc("v\u00d7v"), "91"));
test("negative result", () => assert.equal(calc("-v+1"), "\u22129"));
test("division gives repeating result", () => assert.equal(calc("1\u00f73"), "0.37373737\u2026"));
test("division by zero is a clear error", () => assert.throws(() => core.calculate("1\u00f70"), /zero/i));
test("invalid characters rejected", () => assert.throws(() => core.calculate("1+abc"), /unexpected/i));

group("Section 8: HTML consistency");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
test("data-dec / data-b11 pairs match reference", () => {
  const pairs = Array.from(html.matchAll(/data-dec="([^"]+)" data-b11="([^"]+)"/g));
  assert.ok(pairs.length > 100, "enough number pairs present");
  for (const match of pairs) {
    const tag = html.slice(match.index, html.indexOf(">", match.index) + 1);
    const ratio = (tag.match(/data-ratio="([^"]+)"/) || [])[1];
    const opts = { approx: tag.includes('data-approx="true"'), repeating: tag.includes('data-repeating="true"'), maxFrac: 8 };
    const expected = ref.decToB11(ratio || match[1], opts).text;
    assert.equal(expected, match[2], match[1] + " -> " + expected);
  }
});
test("no duplicate ids", () => {
  const ids = Array.from(html.matchAll(/id="([^"]+)"/g), function (m) { return m[1]; });
  assert.equal(new Set(ids).size, ids.length, "duplicate ids: " + ids.filter(function (id, i) { return ids.indexOf(id) !== i; }).join(", "));
});
test("all images have alt", () => {
  const imgs = Array.from(html.matchAll(/<img\b[^>]*>/gi), function (m) { return m[0]; });
  for (const img of imgs) assert.match(img, /\balt=/, img);
});

group("Section 9: forbidden APIs");
test("site files use no floating-point conversion APIs", () => {
  const forbidden = [
    ["toString(11)", /\.toString\(\s*11\s*\)/],
    ["parseFloat", /\bparseFloat\s*\(/],
    ["parseInt with radix 11", /\bparseInt\s*\([^)]*\b11\b/],
    ["Math.", /\bMath\./],
  ];
  for (const file of ["core.js", "script.js", "data.js"]) {
    const content = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    for (const [label, pattern] of forbidden) assert.doesNotMatch(content, pattern, file + " contains " + label);
  }
});

group("Section 10: no external resource URLs");
test("site files reference no external fonts/scripts/images", () => {
  const files = ["index.html", "style.css", "script.js", "core.js", "data.js", "favicon.svg"];
  for (const file of files) {
    const content = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    const refs = [];
    const attr = /(?:src|href)\s*=\s*"([^"]+)"/gi;
    let m;
    while ((m = attr.exec(content))) refs.push(m[1]);
    const cssUrl = /url\(([^)]+)\)/gi;
    while ((m = cssUrl.exec(content))) refs.push(m[1].replace(/["']/g, "").trim());
    for (const ref of refs) {
      if (/^(https?:)?\/\//i.test(ref)) {
        const isMeta = file === "index.html" && /og:|twitter:|canonical|theme-color/.test(ref) === false && /https:\/\/if-10-was-11\.vercel\.app/.test(ref);
        assert.ok(isMeta, file + " has external URL: " + ref);
      }
    }
    assert.doesNotMatch(content, /@import\s+url\((['"]?)https?:/i, file + " imports external URL");
  }
});

group("Section 11: palette and WCAG AA contrast");
function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map(function (c) { return c + c; }).join("") : h;
  return [0, 2, 4].map(function (i) { return parseInt(full.slice(i, i + 2), 16) / 255; });
}
function rgbToHex(rgb) {
  return "#" + rgb.map(function (v) { return Math.round(v * 255).toString(16).padStart(2, "0"); }).join("");
}
function mixRgb(a, b, p) {
  return [0, 1, 2].map(function (i) { return a[i] * p + b[i] * (1 - p); });
}
function hexLum(hex) {
  const c = hexToRgb(hex).map(function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  const x = hexLum(a), y = hexLum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
test("no hardcoded colors outside :root", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "style.css"), "utf8");
  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\}/);
  assert.ok(rootMatch, "root block missing");
  const stripped = css.replace(rootMatch[0], "");
  assert.doesNotMatch(stripped, /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/, "style.css has hardcoded colors outside :root");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const htmlColors = [...html.matchAll(/(?<!&)#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/g)].map(function (m) { return m[0]; });
  assert.deepEqual(htmlColors, ["#fff6e5"], "index.html has unexpected colors");
  assert.match(html, /<meta name="theme-color" content="#fff6e5">/, "theme-color must be cream");
  assert.doesNotMatch(css, /prefers-color-scheme/, "leftover prefers-color-scheme block");
  assert.match(css, /color-scheme:\s*light/, "color-scheme must be light");
});
test("style.css palette and all text/background and border pairs meet WCAG AA", () => {
  const css = fs.readFileSync(path.join(__dirname, "..", "style.css"), "utf8");
  const vars = {};
  const root = css.match(/:root\s*\{([\s\S]*?)\}/);
  for (const m of root[1].matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
  const exact = {
    bg: "#fff6e5", card: "#ffffff", ink: "#2b2255", base11: "#c4146f",
    blue: "#0b63c9", orange: "#b84a00", green: "#0a7a4a", white: "#ffffff",
  };
  for (const [k, v] of Object.entries(exact)) assert.equal(vars[k], v, "wrong --" + k);

  function resolve(value, base, section) {
    if (!value) return null;
    value = value.trim();
    if (value.startsWith("var(--")) {
      const name = value.slice(6, -1);
      return resolve(name === "section" ? section : vars[name], base, section);
    }
    if (value === "transparent") return base ? rgbToHex(base) : null;
    if (/^#[0-9a-fA-F]{3,8}$/.test(value)) return value.toLowerCase();
    const cm = value.match(/^color-mix\(\s*in srgb\s*,\s*var\(--([a-z0-9-]+)\)\s+(\d+(?:\.\d+)?)%\s*,\s*(var\(--[a-z0-9-]+\)|transparent)\s*\)$/);
    if (cm) {
      const p = Number(cm[2]) / 100;
      const a = resolve("var(--" + cm[1] + ")", base, section);
      const b = cm[3] === "transparent" ? base : resolve(cm[3], base, section);
      if (!a || !b) return null;
      return rgbToHex(mixRgb(hexToRgb(a), hexToRgb(b), p));
    }
    return null;
  }

  const sectionColors = {};
  for (const m of css.matchAll(/(#[a-z0-9-]+)\s*\{\s*--section:\s*var\(--([a-z0-9-]+)\)/g)) sectionColors[m[1]] = exact[m[2]];

  const checks = new Map();
  function add(label, fg, bg, min) {
    if (!fg || !bg) return;
    const key = label + "|" + fg + "|" + bg + "|" + min;
    checks.set(key, { label, fg, bg, min, ratio: contrast(fg, bg) });
  }

  const rolePairs = [
    ["body text on cream", exact.ink, exact.bg, 4.5],
    ["body text on card", exact.ink, exact.card, 4.5],
    ["base-11 on cream", exact.base11, exact.bg, 4.5],
    ["base-11 on card", exact.base11, exact.card, 4.5],
    ["white on base-11 filled", exact.white, exact.base11, 4.5],
    ["white on blue filled", exact.white, exact.blue, 4.5],
    ["white on orange filled", exact.white, exact.orange, 4.5],
    ["white on green filled", exact.white, exact.green, 4.5],
    ["white on ink filled", exact.white, exact.ink, 4.5],
    ["blue section heading/border on cream", exact.blue, exact.bg, 4.5],
    ["orange section heading/border on cream", exact.orange, exact.bg, 4.5],
    ["green section heading/border on cream", exact.green, exact.bg, 4.5],
    ["base-11 section heading/border on cream", exact.base11, exact.bg, 4.5],
    ["blue card border on cream", exact.blue, exact.bg, 3],
    ["orange card border on cream", exact.orange, exact.bg, 3],
    ["green card border on cream", exact.green, exact.bg, 3],
    ["base-11 card border on cream", exact.base11, exact.bg, 3],
  ];
  for (const [label, fg, bg, min] of rolePairs) add(label, fg, bg, min);

  const ruleRe = /([^{}]+)\{([^{}]+)\}/g;
  let m;
  while ((m = ruleRe.exec(css))) {
    const selector = m[1].trim();
    if (selector.startsWith("@")) continue;
    const decls = {};
    for (const d of m[2].matchAll(/(?:^|;)\s*([a-z-]+)\s*:\s*([^;]+)/g)) decls[d[1]] = d[2].trim();
    const id = (selector.match(/#[a-z0-9-]+/) || [])[0];
    const section = sectionColors[id] || null;
    const bgDecl = decls.background || decls["background-color"];
    const declaredBg = resolve(bgDecl, exact.bg, section);
    const opaqueBg = declaredBg && !/transparent|color-mix/.test(bgDecl || "");
    const ownBg = declaredBg || exact.bg;
    const isLarge = /h1|h2|h3|brand-mark|symbol|callout strong|calc-result-line|equation-main|constant-value/.test(selector);
    if (decls.color) {
      const fg = resolve(decls.color, ownBg, section);
      if (fg) {
        for (const [label, bg] of opaqueBg ? [["own background", declaredBg]] : [["page cream", exact.bg], ["card white", exact.card]]) {
          if (bg) add(selector + " text on " + label, fg, bg, isLarge ? 3 : 4.5);
        }
      }
    }
    const borderDecl = decls["border-color"] || decls.border || decls["border-bottom"] || decls.outline;
    if (borderDecl) {
      const borderToken = borderDecl.split(/\s+/).find(function (tok) { return resolve(tok, exact.bg, section); });
      const bc = borderToken && resolve(borderToken, exact.bg, section);
      if (bc) {
        for (const [label, bg] of [["page cream", exact.bg], ["card white", exact.card]]) {
          add(selector + " border on " + label, bc, bg, 3);
        }
      }
    }
  }

  console.log("  contrast ratio table:");
  for (const c of [...checks.values()].sort(function (a, b) { return a.ratio - b.ratio; })) {
    console.log("  - " + c.label + ": " + c.ratio.toFixed(2) + ":1 (min " + c.min + ":1)");
    assert.ok(c.ratio >= c.min, c.label + " " + c.ratio.toFixed(2) + ":1 < " + c.min + ":1");
  }
});

group("Section 12: display bugs");
test("subscript is presentational only, never in decimal text", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.doesNotMatch(html, /<sub>11<\/sub>/, "literal <sub>11</sub> must not be in the DOM");
  assert.doesNotMatch(html, /\u2081\u2081/, "subscript characters must not be in page text");
  const css = fs.readFileSync(path.join(__dirname, "..", "style.css"), "utf8");
  assert.match(css, /\[data-mode="base11"\]\s+\.num:not\(\[data-revealed="true"\]\)::after/, "base-11 subscript rule missing");
  assert.match(css, /content:\s*"\u2081\u2081"/, "presentational subscript missing");
});
test("no displayed number has more than 8 fractional digits", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const displayed = [...html.matchAll(/data-dec-display="([^"]+)"/g)].map(m => m[1])
    .concat([...html.matchAll(/<code[^>]*>([^<]+)<\/code>/g)].map(m => m[1]))
    .concat([...html.matchAll(/<p[^>]*>([^<]+)<\/p>/g)].map(m => m[1]));
  const bad = [];
  for (const text of displayed) {
    for (const m of text.replace(/,/g, "").matchAll(/\d+\.(\d+)/g)) {
      if (m[1].length > 8) bad.push(m[0] + " in " + text.slice(0, 60));
    }
  }
  assert.deepEqual(bad, [], "numbers with >8 fractional digits: " + bad.join("; "));
  const script = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
  assert.match(script, /formatDecimal\(value,\s*8\)/, "converter decimal display must cap at 8 digits");
});
test("repeating values truncate with ellipsis in both systems", () => {
  const data = require("../data.js");
  assert.equal(data.values.tenth.b11, "0.11111111\u2026");
  assert.equal(data.values.eleventh.b11, "0.1");
  assert.equal(data.values.third.b11, "0.37373737\u2026");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /data-dec-display="0\.09090909\u2026"/, "one eleventh decimal must repeat with ellipsis");
  assert.match(html, /data-dec-display="0\.33333333\u2026"/, "one third decimal must repeat with ellipsis");
  assert.match(html, /data-dec-display="0\.1"/, "one tenth decimal must end");
});
test("G scientific notation card labels mantissa and base-11 exponent", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /data-b11="1\.80517090"/, "base-11 mantissa must be 1.80517090");
  assert.match(html, /<sup>\u2212<span class="b11-static"[^>]*><span class="value">v<\/span>/, "base-11 exponent must be −v");
  assert.match(html, /\(decimal mantissa; base-eleven exponent\)/, "decimal mode needs explicit label");
  assert.match(html, /\(base-eleven mantissa and exponent\)/, "base-11 mode needs explicit label");
});
test("HTML number slots match data.js without mixing bases", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const data = require("../data.js");
  const byDec = new Map(Object.values(data.values).map(v => [v.dec, v]));
  for (const m of html.matchAll(/data-dec="([^"]+)" data-b11="([^"]+)" data-dec-display="([^"]+)"/g)) {
    const [, dec, b11, decDisplay] = m;
    if (!byDec.has(dec)) continue;
    const v = byDec.get(dec);
    assert.equal(b11, v.b11, "base-11 slot mismatch for " + dec);
    assert.ok(/^[0-9v.−\u2026]+$/.test(b11), "decimal digits leaked into base-11 slot: " + b11);
    assert.ok(/^[0-9.,\u2212\u2026 ×⁻¹¹]+$/.test(decDisplay), "base-11 digits leaked into decimal slot: " + decDisplay);
    if (!/×/.test(decDisplay)) assert.equal(decDisplay.split(".")[1] ? decDisplay.split(".")[1].replace(/\u2026/, "").length <= 8 : true, true, ">8 frac digits in " + decDisplay);
  }
});

console.log("\n" + pass + " passed, " + fail + " failed");
if (fail) { console.log("\nFailures:\n" + failures.join("\n")); process.exit(1); }
