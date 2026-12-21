const assert = require("node:assert/strict");
const core = require("../core.js");
const ref = require("./reference.js");

let pass = 0, fail = 0;
const failures = [];
function test(name, fn) { try { fn(); pass++; console.log("PASS " + name); } catch (e) { fail++; failures.push(name + ": " + e.message); console.log("FAIL " + name + " - " + e.message); } }
function group(name) { console.log("\n== " + name + " =="); }
function b11(n) { return core.intToBase11(BigInt(n)); }
function r(s) { return core.parseDecimalString(s); }
function fmt(s, o) { return core.formatBase11(r(s), o).text; }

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

console.log("\n" + pass + " passed, " + fail + " failed");
if (fail) { console.log("\nFailures:\n" + failures.join("\n")); process.exit(1); }
