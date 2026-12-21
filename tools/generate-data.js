const fs = require("node:fs");
const path = require("node:path");
const c = require("../core.js");

const PI = "3.14159265358979323846264338327950288419716939937510";
const E = "2.71828182845904523536028747135266249775724709369995";
const PHI = "1.61803398874989484820458683436563811772030917980576";
const SQRT2 = "1.41421356237309504880168872420969807856967187537695";
const THIRD = "0.33333333333333333333333333333333333333333333333333";
const ELEVENTH = "0.09090909090909090909090909090909090909090909090909";
const cValue = c.parseDecimalString("299792458");
const cSquared = c.ratMul(cValue, cValue);
const circleArea = c.ratMul(c.parseDecimalString(PI), c.rat(9n));
const gMantissa = c.ratMul(c.parseDecimalString("0.000000000066743"), c.rat(11n ** 10n));

function value(dec, opts) {
  opts = opts || {};
  let rational;
  let decSource;
  let ratio;
  if (dec && typeof dec === "object" && dec.ratio) {
    rational = c.rat(BigInt(dec.ratio[0]), BigInt(dec.ratio[1]));
    decSource = dec.dec;
    ratio = dec.ratio.map(String);
  } else {
    rational = typeof dec === "string" ? c.parseDecimalString(dec) : dec;
    decSource = typeof dec === "string" ? dec : c.formatDecimal(rational, 50);
  }
  const formatted = c.formatBase11(rational, opts);
  const out = { dec: decSource, b11: formatted.text };
  if (ratio) out.ratio = ratio;
  if (opts.approx) out.approx = true;
  if (opts.repeating) out.repeating = true;
  if (opts.maxFrac && opts.maxFrac !== 8) out.maxFrac = opts.maxFrac;
  return out;
}

const values = {
  pyth9: value("9"),
  pyth16: value("16"),
  pyth25: value("25"),
  three: value("3"),
  four: value("4"),
  five: value("5"),
  force2: value("2"),
  force5: value("5"),
  force10: value("10"),
  quad14: value("14"),
  quad40: value("40"),
  root4: value("4"),
  root10: value("10"),
  light: value(cValue),
  lightSquared: value(cSquared),
  one: value("1"),
  zero: value("0"),
  pi: value(PI, { approx: true }),
  e: value(E, { approx: true }),
  phi: value(PHI, { approx: true }),
  sqrt2: value(SQRT2, { approx: true }),
  g: value("9.80665", { approx: true }),
  G: value("0.000000000066743", { approx: true }),
  gMantissa: value(gMantissa, { approx: true }),
  circleArea: value(circleArea, { approx: true }),
  tenth: value("0.1", { repeating: true }),
  third: value({ dec: THIRD, ratio: [1, 3] }, { repeating: true }),
  eleventh: value({ dec: ELEVENTH, ratio: [1, 11] }),
};

const data = {
  values,
  equations: [
    {
      id: "pythagoras", title: "Pythagoras", checkKeys: ["pyth9", "pyth16", "pyth25"], b11Numbers: ["9", "15", "23"],
      parts: [{ t: "text", s: "" }, { t: "num", k: "three" }, { t: "text", s: "\u00b2 + " }, { t: "num", k: "four" }, { t: "text", s: "\u00b2 = " }, { t: "num", k: "five" }, { t: "text", s: "\u00b2" }],
      compareDec: "3\u00b2 + 4\u00b2 = 5\u00b2 \u2192 9 + 16 = 25", compareB11: "3\u00b2 + 4\u00b2 = 5\u00b2 \u2192 9 + 15 = 23",
      note: "The squares are written 9, 15 and 23. The triangle does not care.",
    },
    {
      id: "newton", title: "Force", checkKeys: ["force2", "force5", "force10"], b11Numbers: ["2", "5", "v"],
      parts: [{ t: "text", s: "F = " }, { t: "num", k: "force2" }, { t: "text", s: " \u00d7 " }, { t: "num", k: "force5" }, { t: "text", s: " = " }, { t: "num", k: "force10" }],
      compareDec: "2 \u00d7 5 = 10", compareB11: "2 \u00d7 5 = v",
      note: "With m = 2 and a = 5, the answer is written v.",
    },
    {
      id: "quadratic", title: "Quadratic formula", checkKeys: ["quad14", "quad40", "root4", "root10"], b11Numbers: ["13", "37", "4", "v"],
      parts: [{ t: "text", s: "x\u00b2 \u2212 " }, { t: "num", k: "quad14" }, { t: "text", s: "x + " }, { t: "num", k: "quad40" }, { t: "text", s: " = " }, { t: "num", k: "zero" }],
      compareDec: "x\u00b2 \u2212 14x + 40 = 0, roots 4 and 10", compareB11: "x\u00b2 \u2212 13x + 37 = 0, roots 4 and v",
      note: "The formula itself never changes; only its numbers are written differently.",
    },
    {
      id: "einstein", title: "Mass and energy", checkKeys: ["one", "light", "lightSquared"], b11Numbers: ["1", "144252569", "1v574123097859454"],
      parts: [{ t: "text", s: "E = " }, { t: "num", k: "one" }, { t: "text", s: " \u00d7 " }, { t: "num", k: "light" }, { t: "text", s: "\u00b2 = " }, { t: "num", k: "lightSquared" }],
      compareDec: "1 \u00d7 299,792,458\u00b2 = 89,875,517,873,681,764", compareB11: "1 \u00d7 144252569\u00b2 = 1v574123097859454",
      note: "With m = 1 and c = 299,792,458.",
    },
    {
      id: "circle", title: "Area of a circle", checkKeys: ["pi", "three", "circleArea"], b11Numbers: ["3.16150702", "3", "26.30215823"],
      parts: [{ t: "text", s: "A = \u03c0 \u00d7 " }, { t: "num", k: "three" }, { t: "text", s: "\u00b2 \u2248 " }, { t: "num", k: "circleArea" }],
      compareDec: "\u03c0 \u00d7 3\u00b2 \u2248 28.27433388", compareB11: "3.16150702 \u00d7 3\u00b2 \u2248 26.30215823",
      note: "With r = 3; the digits change, the area does not.",
    },
    {
      id: "euler", title: "Euler's identity", checkKeys: ["e", "pi", "one", "zero"], b11Numbers: ["2.79v04008", "3.16150702", "1", "0"],
      parts: [{ t: "text", s: "e^(i" }, { t: "num", k: "pi" }, { t: "text", s: ") + " }, { t: "num", k: "one" }, { t: "text", s: " = " }, { t: "num", k: "zero" }],
      compareDec: "e^(i\u03c0) + 1 = 0, where e \u2248 2.71828182 and \u03c0 \u2248 3.14159265", compareB11: "e^(i\u03c0) + 1 = 0, where e \u2248 2.79v04008 and \u03c0 \u2248 3.16150702",
      note: "The 0 and 1 do not change at all. The \u03c0 and e do get new digits.",
    },
  ],
  constants: [
    { id: "c", label: "Speed of light", symbol: "c", key: "light", unit: "m/s", displayDec: "299,792,458" },
    { id: "g", label: "Gravity on Earth", symbol: "g", key: "g", unit: "m/s\u00b2", displayDec: "9.80665", approx: true },
    { id: "G", label: "Newton's constant", symbol: "G", key: "G", unit: "m\u00b3 kg\u207b\u00b9 s\u207b\u00b2", displayDec: "6.6743 \u00d7 10\u207b\u00b9\u00b9", approx: true },
    { id: "pi", label: "Pi", symbol: "\u03c0", key: "pi", displayDec: "3.14159265\u2026", approx: true },
    { id: "e", label: "Euler's number", symbol: "e", key: "e", displayDec: "2.71828182\u2026", approx: true },
    { id: "phi", label: "Golden ratio", symbol: "\u03c6", key: "phi", displayDec: "1.61803398\u2026", approx: true },
    { id: "sqrt2", label: "Square root of two", symbol: "\u221a2", key: "sqrt2", displayDec: "1.41421356\u2026", approx: true },
  ],
  facts: [
    { id: "scientific", title: "Scientific notation uses powers of eleven", key: "gMantissa", note: "Six point six seven four three times ten to the minus eleven is about 1.80517 in base eleven, times eleven to the minus v. The exponent counts factors of eleven, not ten." },
    { id: "fractions", title: "Fractions repeat differently", keys: ["tenth", "third", "eleventh"], note: "In base eleven, one tenth repeats, one eleventh ends immediately, and one third repeats a different pattern." },
  ],
};

const output = "(function (root) {\n  const data = " + JSON.stringify(data, null, 2) + ";\n  root.SITE_DATA = data;\n  if (typeof module !== 'undefined' && module.exports) module.exports = data;\n})(typeof globalThis !== 'undefined' ? globalThis : this);\n";
fs.writeFileSync(path.join(__dirname, "..", "data.js"), output);
