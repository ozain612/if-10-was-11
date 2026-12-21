const fs = require("node:fs");
const path = require("node:path");
const c = require("../core.js");

function num(dec) {
  const b11 = c.intToBase11(BigInt(dec));
  return '<button class="num" type="button" data-dec="' + dec + '" data-b11="' + b11 + '"><span class="value">' + dec + '</span><sub>11</sub></button>';
}
function staticB11(dec) {
  const b11 = c.intToBase11(BigInt(dec));
  return '<span class="num b11-static" data-dec="' + dec + '" data-b11="' + b11 + '"><span class="value">' + b11 + '</span><sub>11</sub></span>';
}
const counts = Array.from({ length: 25 }, (_, i) => num(i)).join("\n      ");
let table = "";
for (let a = 1; a <= 10; a++) {
  table += "      <tr><th scope=\"row\">" + num(a) + "</th>";
  for (let b = 1; b <= 10; b++) table += "<td>" + num(a * b) + "</td>";
  table += "</tr>\n";
}
const headers = Array.from({ length: 10 }, (_, i) => "<th scope=\"col\">" + num(i + 1) + "</th>").join("");

const html = `<!doctype html>
<html lang="en" data-mode="decimal">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>If 10 Was 11</title>
  <meta name="description" content="What if ten came after nine? A playful, exact look at base 11.">
  <meta name="theme-color" content="#fffaf2">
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
      <p class="hero-demo">I have <span class="num" data-dec="10" data-b11="${c.TEN_SYMBOL}"><span class="value">10</span><sub>11</sub></span> apples. <span class="demo-note">This is the only sentence whose words change with the switch.</span></p>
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
  </div>
</main>
<footer class="page footer"><p>Base 11 (&ldquo;undecimal&rdquo;) already exists as a mathematical idea. This is a playful take on how arbitrary our number system feels.</p></footer>
<script src="core.js"></script>
<script src="script.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, "..", "index.html"), html);
