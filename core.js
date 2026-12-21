const TEN_SYMBOL = "v";
const TEN_VALUE = 11n;
const DIGITS = "0123456789" + TEN_SYMBOL;
const DIGIT_MAP = (() => { const m = {}; for (let i = 0; i < DIGITS.length; i++) { m[DIGITS[i]] = BigInt(i); m[DIGITS[i].toUpperCase()] = BigInt(i); } return m; })();
const MINUS = "\u2212";

function absBig(x) { return x < 0n ? -x : x; }
function gcd(a, b) { a = absBig(a); b = absBig(b); while (b) { const t = a % b; a = b; b = t; } return a || 1n; }

function rat(n, d = 1n) {
  if (d === 0n) throw new Error("Division by zero");
  if (d < 0n) { n = -n; d = -d; }
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}
function ratAdd(a, b) { return rat(a.n * b.d + b.n * a.d, a.d * b.d); }
function ratSub(a, b) { return rat(a.n * b.d - b.n * a.d, a.d * b.d); }
function ratMul(a, b) { return rat(a.n * b.n, a.d * b.d); }
function ratDiv(a, b) { if (b.n === 0n) throw new Error("Division by zero"); return rat(a.n * b.d, a.d * b.n); }
function ratNeg(a) { return rat(-a.n, a.d); }
function ratEq(a, b) { return a.n === b.n && a.d === b.d; }
function ratIsInt(a) { return a.d === 1n; }
function decimalRepeats(a) {
  let d = a.d;
  while (d % 2n === 0n) d /= 2n;
  while (d % 5n === 0n) d /= 5n;
  return d !== 1n;
}

function parseDecimalString(input) {
  const s = String(input).trim();
  if (!s) throw new Error("Enter a number");
  if (s === "." || s === "-" || s === "+" || s === "\u2212") throw new Error("That is not a number");
  let sign = 1n;
  let i = 0;
  if (s[i] === "-" || s[i] === "\u2212") { sign = -1n; i++; }
  else if (s[i] === "+") { i++; }
  const rest = s.slice(i);
  if (!rest || rest === ".") throw new Error("That is not a number");
  if (!/^\d+(\.\d+)?$/.test(rest)) throw new Error("Use digits 0-9, an optional decimal point, and an optional leading minus");
  const parts = rest.split(".");
  if (parts.length > 2) throw new Error("Only one decimal point is allowed");
  const whole = parts[0] || "0";
  const frac = parts[1] || "";
  const denom = 10n ** BigInt(frac.length);
  const numer = BigInt(whole + frac);
  return rat(sign * numer, denom);
}

function parseBase11String(input) {
  const s = String(input).trim();
  if (!s) throw new Error("Enter a number");
  let sign = 1n;
  let i = 0;
  if (s[i] === "-" || s[i] === "\u2212") { sign = -1n; i++; }
  else if (s[i] === "+") { i++; }
  const rest = s.slice(i);
  if (!rest || rest === ".") throw new Error("That is not a number");
  if (!/^[0-9vV]+(\.[0-9vV]+)?$/.test(rest)) throw new Error("Use digits 0-9, v for ten, an optional point, and an optional leading minus");
  const parts = rest.split(".");
  if (parts.length > 2) throw new Error("Only one point is allowed");
  const whole = parts[0] || "0";
  const frac = parts[1] || "";
  let numer = 0n;
  for (const ch of whole) numer = numer * TEN_VALUE + DIGIT_MAP[ch];
  let fracNumer = 0n;
  for (const ch of frac) fracNumer = fracNumer * TEN_VALUE + DIGIT_MAP[ch];
  const denom = TEN_VALUE ** BigInt(frac.length);
  return rat(sign * (numer * denom + fracNumer), denom);
}

function intToBase11(n) {
  n = BigInt(n);
  let x = absBig(n);
  if (x === 0n) return "0";
  let out = "";
  while (x > 0n) {
    const d = x % TEN_VALUE;
    out = DIGITS[Number(d)] + out;
    x = x / TEN_VALUE;
  }
  return (n < 0n ? MINUS : "") + out;
}

function formatBase11(r, opts) {
  opts = opts || {};
  const maxFrac = opts.maxFrac == null ? 8 : opts.maxFrac;
  const forceApprox = !!opts.approx;
  const forceRepeat = !!opts.repeating;
  const sign = r.n < 0n ? MINUS : "";
  const an = absBig(r.n);
  const d = r.d;
  const intPart = an / d;
  let rem = an % d;
  if (rem === 0n) {
    return { text: sign + intToBase11(intPart), approx: false, repeating: false, exact: true };
  }
  const digits = [];
  const seen = new Map();
  let repeating = false;
  let repeatAt = -1;
  while (rem !== 0n && digits.length < maxFrac + 20) {
    const key = rem.toString();
    if (!seen.has(key)) seen.set(key, digits.length);
    else if (!repeating) { repeating = true; repeatAt = seen.get(key); }
    rem *= TEN_VALUE;
    digits.push(DIGITS[Number(rem / d)]);
    rem %= d;
  }
  const display = digits.slice(0, maxFrac).join("");
  if (rem === 0n && digits.length <= maxFrac) {
    return { text: sign + intToBase11(intPart) + "." + display, approx: false, repeating: false, exact: true };
  }
  if (!forceApprox && (forceRepeat || (repeating && !forceRepeat))) {
    return { text: sign + intToBase11(intPart) + "." + display + "\u2026", approx: false, repeating: true, exact: false, repeatAt };
  }
  return { text: sign + intToBase11(intPart) + "." + display, approx: true, repeating, exact: false };
}

function formatDecimal(r, maxFrac) {
  maxFrac = maxFrac == null ? 50 : maxFrac;
  const sign = r.n < 0n ? "-" : "";
  const an = absBig(r.n);
  const d = r.d;
  const intPart = an / d;
  let rem = an % d;
  if (rem === 0n) return sign + intPart.toString();
  const digits = [];
  const seen = new Map();
  while (rem !== 0n && digits.length < maxFrac + 5) {
    if (!seen.has(rem.toString())) seen.set(rem.toString(), digits.length);
    rem *= 10n;
    digits.push(String(rem / d));
    rem = rem % d;
  }
  return sign + intPart.toString() + "." + digits.slice(0, maxFrac).join("");
}

function toBase11(input, opts) {
  const r = typeof input === "object" && input && "n" in input ? input : parseDecimalString(String(input));
  return formatBase11(r, opts);
}

function toDecimal(input) {
  const r = typeof input === "object" && input && "n" in input ? input : parseBase11String(String(input));
  return formatDecimal(r);
}

function tokenizeExpression(input) {
  const s = String(input).replace(/\u00a0/g, " ").trim();
  if (!s) throw new Error("Enter an expression");
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (/[0-9vV.]/.test(ch)) {
      let j = i;
      let dot = false;
      while (j < s.length && /[0-9vV.]/.test(s[j])) {
        if (s[j] === ".") {
          if (dot) throw new Error("Only one point is allowed in a number");
          dot = true;
        }
        j++;
      }
      tokens.push({ type: "num", value: parseBase11String(s.slice(i, j)) });
      i = j;
      continue;
    }
    if ("+-−×÷*/()".includes(ch)) {
      const op = ch === "\u2212" ? "-" : (ch === "\u00d7" || ch === "*" ? "\u00d7" : (ch === "\u00f7" || ch === "/" ? "\u00f7" : ch));
      tokens.push({ type: "op", value: op });
      i++;
      continue;
    }
    throw new Error("Unexpected character \u201c" + ch + "\u201d");
  }
  return tokens;
}

function calculate(input) {
  const tokens = tokenizeExpression(input);
  let pos = 0;
  const peek = function () { return tokens[pos]; };
  function primary() {
    const t = peek();
    if (!t) throw new Error("Expression is incomplete");
    if (t.type === "num") { pos++; return t.value; }
    if (t.value === "(") {
      pos++;
      const inner = expression();
      if (!peek() || peek().value !== ")") throw new Error("Missing closing parenthesis");
      pos++;
      return inner;
    }
    throw new Error("Expected a number");
  }
  function unary() {
    const t = peek();
    if (t && t.type === "op" && (t.value === "-" || t.value === "+")) {
      pos++;
      const value = unary();
      return t.value === "-" ? ratNeg(value) : value;
    }
    return primary();
  }
  function term() {
    let value = unary();
    while (peek() && peek().type === "op" && (peek().value === "\u00d7" || peek().value === "\u00f7")) {
      const op = tokens[pos++].value;
      const next = unary();
      value = op === "\u00d7" ? ratMul(value, next) : ratDiv(value, next);
    }
    return value;
  }
  function expression() {
    let value = term();
    while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = tokens[pos++].value;
      const next = term();
      value = op === "+" ? ratAdd(value, next) : ratSub(value, next);
    }
    return value;
  }
  const result = expression();
  if (pos !== tokens.length) throw new Error("Unexpected character at the end");
  return result;
}

const api = {
  TEN_SYMBOL, TEN_VALUE, MINUS,
  rat, ratAdd, ratSub, ratMul, ratDiv, ratNeg, ratEq, ratIsInt, decimalRepeats,
  parseDecimalString, parseBase11String,
  intToBase11, formatBase11, formatDecimal,
  toBase11, toDecimal, tokenizeExpression, calculate,
};

if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof globalThis !== "undefined") globalThis.Base11 = api;
