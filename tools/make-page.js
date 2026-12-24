const fs = require("node:fs");
const path = require("node:path");
const c = require("../core.js");
const data = require("../data.js");

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
function decDisplayFor(v) {
  const r = v.ratio ? c.rat(BigInt(v.ratio[0]), BigInt(v.ratio[1])) : c.parseDecimalString(v.dec);
  const exact = c.formatDecimal(r, 8);
  const frac = (v.dec.split(".")[1] || "").length;
  return exact + (c.decimalRepeats(r) || (v.approx && frac > 8) ? "\u2026" : "");
}
function num(dec, b11, display) {
  const attrs = 'class="num" type="button" data-dec="' + esc(dec) + '" data-b11="' + esc(b11) + '" data-dec-display="' + esc(display || dec) + '"';
  return '<button ' + attrs + '><span class="value">' + esc(display || dec) + '</span></button>';
}
function numKey(key, display) {
  const v = data.values[key];
  const con = data.constants.find(function (x) { return x.key === key; });
  const shown = display || (con && con.displayDec) || decDisplayFor(v);
  let attrs = 'class="num" type="button" data-dec="' + esc(v.dec) + '" data-b11="' + esc(v.b11) + '" data-dec-display="' + esc(shown) + '"';
  if (v.approx) attrs += ' data-approx="true"';
  if (v.ratio) attrs += ' data-ratio="' + esc(v.ratio.join("/")) + '"';
  if (v.repeating) attrs += ' data-repeating="true" data-note="These digits repeat forever."';
  return '<button ' + attrs + '><span class="value">' + esc(shown) + '</span></button>';
}
function plainNum(dec) { return num(dec, c.intToBase11(BigInt(dec)), String(dec)); }
function staticB11(dec) {
  const b11 = c.intToBase11(BigInt(dec));
  return '<span class="b11-static" data-dec="' + dec + '" data-b11="' + b11 + '"><span class="value">' + b11 + '</span></span>';
}
function approx() { return '<span class="approx-mark" aria-hidden="true">\u2248</span>'; }

const counts = Array.from({ length: 25 }, (_, i) => plainNum(i)).join("\n      ");
let table = "";
for (let a = 1; a <= 10; a++) {
  table += "      <tr><th scope=\"row\">" + plainNum(a) + "</th>";
  for (let b = 1; b <= 10; b++) table += "<td>" + plainNum(a * b) + "</td>";
  table += "</tr>\n";
}
const headers = Array.from({ length: 10 }, (_, i) => "<th scope=\"col\">" + plainNum(i + 1) + "</th>").join("");

const equations = data.equations.map(function (eq) {
  const parts = eq.parts.map(function (p) { return p.t === "num" ? numKey(p.k) : esc(p.s); }).join("");
  return `      <article class="card equation-card">
        <h3>${esc(eq.title)}</h3>
        <p class="equation-main">${parts}</p>
        <div class="equation-compare">
          <div><span class="tag">Decimal</span><code>${esc(eq.compareDec)}</code></div>
          <div><span class="tag">Base 11</span><code class="b11-static">${esc(eq.compareB11)}</code></div>
        </div>
        <p class="card-note">${esc(eq.note)}</p>
      </article>`;
}).join("\n");

const constants = data.constants.map(function (con) {
  const display = con.displayDec || decDisplayFor(data.values[con.key]);
  return `      <article class="card constant-card">
        <div class="symbol">${esc(con.symbol)}</div>
        <div class="constant-value">${con.approx ? approx() : ""}${numKey(con.key, display)}</div>
        <div class="constant-label">${esc(con.label)}</div>
        <div class="constant-unit">${esc(con.unit || "")}</div>
      </article>`;
}).join("\n");

const fractionItems = [
  { label: "one tenth", key: "tenth", display: "0.1" },
  { label: "one eleventh", key: "eleventh", display: "0.09090909\u2026" },
  { label: "one third", key: "third", display: "0.33333333\u2026" },
].map(function (item) {
  return `<li>${item.label} is ${numKey(item.key, item.display)}</li>`;
}).join("\n        ");

const mantissa = data.values.gMantissa;
const html = `<!doctype html>
<html lang="en" data-mode="decimal">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>If 10 Was 11</title>
  <meta name="description" content="What if ten came after nine? A playful, exact look at base 11.">
  <meta name="theme-color" content="#fff6e5">
  <meta property="og:type" content="website">
  <meta property="og:title" content="If 10 Was 11">
  <meta property="og:description" content="What if ten came after nine? A playful, exact look at base 11.">
  <meta property="og:url" content="https://if-10-was-11.vercel.app">
  <meta property="og:image" content="https://if-10-was-11.vercel.app/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="If 10 Was 11">
  <meta name="twitter:description" content="What if ten came after nine? A playful, exact look at base 11.">
  <meta name="twitter:image" content="https://if-10-was-11.vercel.app/og.png">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preload" href="fonts/montserrat-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/montserrat-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="page header-inner">
    <div class="brand"><span class="brand-mark">10&#8594;11</span><small>an ordinary idea, written differently</small></div>
    <button id="mode-switch" class="switch" type="button" role="switch" aria-checked="false">
      <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
      <span id="switch-label" class="switch-label">Decimal</span>
    </button>
  </div>
</header>
<noscript><p class="noscript">This page needs JavaScript to show its numbers.</p></noscript>
<main id="main">
  <div class="page">
    <section class="hero" aria-labelledby="hero-title">
      <p class="kicker">A tiny change to a giant habit</p>
      <h1 id="hero-title">What if <span class="brand-mark">10</span> was eleven?</h1>
      <p>Flip the switch. Arithmetic stays exactly the same; only the way we write numbers changes. The little 11 means <em>base eleven</em>, written in ordinary decimal.</p>
      <p class="hero-demo">I have ${num("10", c.TEN_SYMBOL, "10")} apples. <span class="demo-note">This is the only sentence whose words change with the switch.</span></p>
      <p class="hero-note"><strong>Try it:</strong> tap any number to see its other form. Escape closes it.</p>
    </section>

    <section id="counting" aria-labelledby="counting-title">
      <h2 id="counting-title">Counting, then one more</h2>
      <p class="section-intro">After 9 comes ${c.TEN_SYMBOL}. Then &ldquo;10&rdquo; means eleven, because it is one group of eleven and zero leftovers.</p>
      <p class="caption">Same counts, two spellings <span id="mode-badge" class="badge">Decimal</span></p>
      <div class="count-grid">
      ${counts}
      </div>
      <div class="callouts">
        <div class="callout"><strong>${staticB11(121)} = 121</strong><span>one group of eleven, no leftovers</span></div>
        <div class="callout"><strong>${staticB11(1331)} = 1331</strong><span>eleven groups of eleven, no leftovers</span></div>
      </div>
      <p id="reveal-note" class="reveal-note" aria-live="polite"></p>
    </section>

    <section id="tables" aria-labelledby="tables-title">
      <h2 id="tables-title">Multiplication, unchanged</h2>
      <p class="section-intro">The pattern is the same. Only the labels change.</p>
      <p class="caption">Multiplication table <span class="badge grid-badge">Base 11 / Decimal</span></p>
      <div class="table-wrap">
        <table>
          <thead><tr><th scope="col">&times;</th>${headers}</tr></thead>
          <tbody>
${table}          </tbody>
        </table>
      </div>
    </section>

    <section id="equations" aria-labelledby="equations-title">
      <h2 id="equations-title">The same laws, different digits</h2>
      <p class="section-intro">Each formula below is shown in both systems. Flip the switch and the main line changes language; the comparison stays put so you can check it.</p>
      <div class="card-grid">
${equations}
      </div>
    </section>

    <section id="constants" aria-labelledby="constants-title">
      <h2 id="constants-title">Constants, still constants</h2>
      <p class="section-intro">These values did not move. Their digits did. Truncated, never rounded.</p>
      <div class="card-grid constants-grid">
${constants}
      </div>
      <p id="reveal-note-constants" class="reveal-note" aria-live="polite"></p>
    </section>

    <section id="facts" aria-labelledby="facts-title">
      <h2 id="facts-title">Two small surprises</h2>
      <div class="card-grid">
        <article class="card fact-card">
          <h3>Scientific notation uses powers of eleven</h3>
          <p>Newton's constant is ${approx()}${esc(data.constants.find(function (x) { return x.id === "G"; }).displayDec)}. Written in base eleven it is about ${approx()}${numKey("gMantissa", "1.73114153")} \u00d7 11<sup>\u2212${staticB11(10)}</sup><span class="mode-dec"> (decimal mantissa; base-eleven exponent)</span><span class="mode-b11"> (base-eleven mantissa and exponent)</span>.</p>
          <p class="card-note">The exponent counts factors of eleven, not ten. It is written \u2212${c.TEN_SYMBOL} because the exponent itself uses base-eleven digits.</p>
        </article>
        <article class="card fact-card">
          <h3>Fractions repeat differently</h3>
          <ul class="fraction-list">
        ${fractionItems}
          </ul>
          <p class="card-note">The \u2026 means the digits repeat forever in base eleven. Tap a number to check its other form.</p>
        </article>
      </div>
    </section>

    <section id="converter" aria-labelledby="converter-title">
      <h2 id="converter-title">Change the language, not the number</h2>
      <p class="section-intro">Type on either side. Integers and fractions are exact; non-ending digits are truncated, never rounded.</p>
      <div class="tool-grid">
        <div class="card tool-card">
          <label for="conv-dec">Decimal</label>
          <input id="conv-dec" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="10">
          <p class="tool-output">Base 11: <output><span id="conv-b11-value" class="b11-value">v</span></output></p>
        </div>
        <div class="card tool-card">
          <label for="conv-b11">Base 11</label>
          <input id="conv-b11" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="v">
          <p class="tool-output">Decimal: <output id="conv-dec-value">10</output></p>
        </div>
      </div>
      <p id="conv-error" class="error" role="alert" aria-live="polite"></p>
    </section>

    <section id="calculator" aria-labelledby="calculator-title">
      <h2 id="calculator-title">Arithmetic still works</h2>
      <p class="section-intro">Use the keys or type. ${c.TEN_SYMBOL} means ten, so ${c.TEN_SYMBOL} + 1 is 10.</p>
      <div class="calculator">
        <label for="calc-expression">Expression</label>
        <input id="calc-expression" type="text" autocomplete="off" spellcheck="false" value="${c.TEN_SYMBOL}+1">
        <div class="keypad">
          ${["7","8","9","+","4","5","6","\u2212","1","2","3","\u00d7","0",c.TEN_SYMBOL,"\u00f7","="].map(function (k) { return '<button type="button" data-key="' + k + '">' + k + '</button>'; }).join("\n          ")}
          <button type="button" data-key="clear" class="key-wide">Clear</button>
          <button type="button" data-key="backspace" class="key-wide">Backspace</button>
        </div>
        <p class="calc-result-line">= <span id="calc-approx" class="approx-mark" aria-hidden="true"></span><span id="calc-result" class="b11-static" data-dec="11" data-b11="10"><span class="value">10</span></span> <span id="calc-result-dec" class="calc-dec">(11 in decimal)</span></p>
        <p id="calc-error" class="error" role="alert" aria-live="polite"></p>
      </div>
    </section>

    <section id="why" aria-labelledby="why-title">
      <h2 id="why-title">Why this matters</h2>
      <p class="section-intro">We live inside a standard humans invented. Even when it is easy to see that the standard is arbitrary, it is surprisingly hard to think in a different one. Base eleven makes the habit visible: the facts stay put, the notation moves, and suddenly &ldquo;10&rdquo; feels less inevitable.</p>
    </section>

    <section id="about" aria-labelledby="about-title">
      <h2 id="about-title">About</h2>
      <p class="section-intro">Base 11 (&ldquo;undecimal&rdquo;) already exists as a mathematical idea. This project is a playful take on making people feel how arbitrary our number system is. No tracking, no libraries, no network calls; just exact arithmetic in your browser.</p>
    </section>
  </div>
</main>
<footer class="page footer"><p>Built for curious people, students and puzzle lovers. MIT licensed.</p></footer>
<script src="core.js"></script>
<script src="data.js"></script>
<script src="script.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, "..", "index.html"), html);
