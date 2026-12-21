const B = 11n;
const DIGITS = "0123456789v";

function parseDec(s) {
  s = String(s).trim();
  let sign = 1n;
  if (s[0] === "-" || s[0] === "\u2212") { sign = -1n; s = s.slice(1); }
  const [a, b = ""] = s.split(".");
  return [sign * BigInt(a + b), 10n ** BigInt(b.length)];
}
function gcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { const t = a % b; a = b; b = t; } return a || 1n; }
function norm(n, d) { if (d === 0n) throw new Error("div0"); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; }
function add(a, b) { return norm(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function sub(a, b) { return norm(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function mul(a, b) { return norm(a[0] * b[0], a[1] * b[1]); }
function div(a, b) { if (b[0] === 0n) throw new Error("div0"); return norm(a[0] * b[1], a[1] * b[0]); }

function decToB11(value, maxFrac = 8) {
  let [n, d] = typeof value === "string" ? parseDec(value) : norm(BigInt(value), 1n);
  const sign = n < 0n ? "\u2212" : "";
  if (n < 0n) n = -n;
  let whole = (n / d).toString(10);
  let out = "";
  let x = n / d;
  if (x === 0n) out = "0";
  while (x > 0n) { out = DIGITS[Number(x % B)] + out; x = x / B; }
  let rem = n % d;
  const fracs = [];
  const seen = new Map();
  let repeating = false;
  while (rem !== 0n && fracs.length < maxFrac + 3) {
    const key = rem.toString();
    if (seen.has(key)) { repeating = true; break; }
    seen.set(key, fracs.length);
    rem *= B;
    fracs.push(DIGITS[Number(rem / d)]);
    rem %= d;
  }
  let fracStr = fracs.slice(0, maxFrac).join("");
  const approx = rem !== 0n;
  if (repeating && !approx) fracStr = fracStr; // terminating within window
  return { text: sign + out + (fracStr ? "." + fracStr : ""), approx, repeating, exact: rem === 0n };
}
function longMul(a, b) { return mul(a, b); }
function naiveDivision(n, d) { return div(n, d); }

module.exports = { parseDec, norm, add, sub, mul, div, decToB11, longMul, naiveDivision, B, DIGITS };
