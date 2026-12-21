const B = 11n;
const DIGITS = "0123456789v";

function parseDec(value) {
  let s = String(value).trim();
  let sign = 1n;
  if (s[0] === "-" || s[0] === "\u2212") { sign = -1n; s = s.slice(1); }
  if (s[0] === "+") s = s.slice(1);
  if (s.includes("/")) {
    const parts = s.split("/");
    if (parts.length !== 2 || !/^\d+$/.test(parts[0]) || !/^\d+$/.test(parts[1])) throw new Error("Bad rational");
    return norm(sign * BigInt(parts[0]), BigInt(parts[1]));
  }
  if (!/^\d+(\.\d+)?$/.test(s)) throw new Error("Bad decimal: " + value);
  const parts = s.split(".");
  const whole = parts[0];
  const frac = parts[1] || "";
  return norm(sign * BigInt(whole + frac), 10n ** BigInt(frac.length));
}
function gcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { const t = a % b; a = b; b = t; } return a || 1n; }
function norm(n, d) {
  if (d === 0n) throw new Error("Division by zero");
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d);
  return [n / g, d / g];
}
function add(a, b) { return norm(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function sub(a, b) { return norm(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function mul(a, b) { return norm(a[0] * b[0], a[1] * b[1]); }
function div(a, b) { if (b[0] === 0n) throw new Error("Division by zero"); return norm(a[0] * b[1], a[1] * b[0]); }

function decToB11(value, opts) {
  opts = opts || {};
  const maxFrac = opts.maxFrac == null ? 8 : opts.maxFrac;
  let [n, d] = typeof value === "string" || typeof value === "number" ? parseDec(value) : norm(BigInt(value[0]), BigInt(value[1]));
  const sign = n < 0n ? "\u2212" : "";
  if (n < 0n) n = -n;
  const whole = n / d;
  let x = whole;
  let wholeOut = "";
  while (x > 0n) { wholeOut = DIGITS[Number(x % B)] + wholeOut; x = x / B; }
  if (!wholeOut) wholeOut = "0";
  let rem = n % d;
  const digits = [];
  const seen = new Map();
  let repeating = false;
  while (rem !== 0n && digits.length < maxFrac + 20) {
    const key = rem.toString();
    if (!seen.has(key)) seen.set(key, digits.length);
    else repeating = true;
    rem *= B;
    digits.push(DIGITS[Number(rem / d)]);
    rem %= d;
  }
  const shown = digits.slice(0, maxFrac).join("");
  if (rem === 0n && digits.length <= maxFrac) {
    return { text: sign + wholeOut + (shown ? "." + shown : ""), approx: false, repeating: false, exact: true };
  }
  if (!opts.approx && (opts.repeating || repeating)) {
    return { text: sign + wholeOut + "." + shown + "\u2026", approx: false, repeating: true, exact: false };
  }
  return { text: sign + wholeOut + "." + shown, approx: true, repeating, exact: false };
}
function longMul(a, b) { return mul(a, b); }
function naiveDivision(n, d) { return div(n, d); }

module.exports = { parseDec, norm, add, sub, mul, div, decToB11, longMul, naiveDivision, B, DIGITS };
