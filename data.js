(function (root) {
  const data = {
  "values": {
    "pyth9": {
      "dec": "9",
      "b11": "9"
    },
    "pyth16": {
      "dec": "16",
      "b11": "15"
    },
    "pyth25": {
      "dec": "25",
      "b11": "23"
    },
    "three": {
      "dec": "3",
      "b11": "3"
    },
    "four": {
      "dec": "4",
      "b11": "4"
    },
    "five": {
      "dec": "5",
      "b11": "5"
    },
    "force2": {
      "dec": "2",
      "b11": "2"
    },
    "force5": {
      "dec": "5",
      "b11": "5"
    },
    "force10": {
      "dec": "10",
      "b11": "v"
    },
    "quad14": {
      "dec": "14",
      "b11": "13"
    },
    "quad40": {
      "dec": "40",
      "b11": "37"
    },
    "root4": {
      "dec": "4",
      "b11": "4"
    },
    "root10": {
      "dec": "10",
      "b11": "v"
    },
    "light": {
      "dec": "299792458",
      "b11": "144252569"
    },
    "lightSquared": {
      "dec": "89875517873681764",
      "b11": "1v574123097859454"
    },
    "one": {
      "dec": "1",
      "b11": "1"
    },
    "zero": {
      "dec": "0",
      "b11": "0"
    },
    "pi": {
      "dec": "3.14159265358979323846264338327950288419716939937510582",
      "b11": "3.16150702",
      "approx": true
    },
    "e": {
      "dec": "2.71828182845904523536028747135266249775724709369995",
      "b11": "2.79v04008",
      "approx": true
    },
    "phi": {
      "dec": "1.61803398874989484820458683436563811772030917980576",
      "b11": "1.68866vv0",
      "approx": true
    },
    "sqrt2": {
      "dec": "1.41421356237309504880168872420969807856967187537695",
      "b11": "1.46135565",
      "approx": true
    },
    "g": {
      "dec": "9.80665",
      "b11": "9.89671875",
      "approx": true
    },
    "G": {
      "dec": "0.000000000066743",
      "b11": "0.00000000",
      "approx": true
    },
    "gMantissa": {
      "dec": "1.731141530144543",
      "b11": "1.80517090",
      "approx": true
    },
    "circleArea": {
      "dec": "28.27433388230813914616379044951552595777452459437595238",
      "b11": "26.30215823",
      "approx": true
    },
    "tenth": {
      "dec": "0.1",
      "b11": "0.11111111…",
      "repeating": true
    },
    "third": {
      "dec": "0.33333333333333333333333333333333333333333333333333",
      "b11": "0.37373737…",
      "ratio": [
        "1",
        "3"
      ],
      "repeating": true
    },
    "eleventh": {
      "dec": "0.09090909090909090909090909090909090909090909090909",
      "b11": "0.1",
      "ratio": [
        "1",
        "11"
      ]
    }
  },
  "equations": [
    {
      "id": "pythagoras",
      "title": "Pythagoras",
      "checkKeys": [
        "pyth9",
        "pyth16",
        "pyth25"
      ],
      "b11Numbers": [
        "9",
        "15",
        "23"
      ],
      "parts": [
        {
          "t": "text",
          "s": ""
        },
        {
          "t": "num",
          "k": "three"
        },
        {
          "t": "text",
          "s": "² + "
        },
        {
          "t": "num",
          "k": "four"
        },
        {
          "t": "text",
          "s": "² = "
        },
        {
          "t": "num",
          "k": "five"
        },
        {
          "t": "text",
          "s": "²"
        }
      ],
      "compareDec": "3² + 4² = 5² → 9 + 16 = 25",
      "compareB11": "3² + 4² = 5² → 9 + 15 = 23",
      "note": "The squares are written 9, 15 and 23. The triangle does not care."
    },
    {
      "id": "newton",
      "title": "Force",
      "checkKeys": [
        "force2",
        "force5",
        "force10"
      ],
      "b11Numbers": [
        "2",
        "5",
        "v"
      ],
      "parts": [
        {
          "t": "text",
          "s": "F = "
        },
        {
          "t": "num",
          "k": "force2"
        },
        {
          "t": "text",
          "s": " × "
        },
        {
          "t": "num",
          "k": "force5"
        },
        {
          "t": "text",
          "s": " = "
        },
        {
          "t": "num",
          "k": "force10"
        }
      ],
      "compareDec": "2 × 5 = 10",
      "compareB11": "2 × 5 = v",
      "note": "With m = 2 and a = 5, the answer is written v."
    },
    {
      "id": "quadratic",
      "title": "Quadratic formula",
      "checkKeys": [
        "quad14",
        "quad40",
        "root4",
        "root10"
      ],
      "b11Numbers": [
        "13",
        "37",
        "4",
        "v"
      ],
      "parts": [
        {
          "t": "text",
          "s": "x² − "
        },
        {
          "t": "num",
          "k": "quad14"
        },
        {
          "t": "text",
          "s": "x + "
        },
        {
          "t": "num",
          "k": "quad40"
        },
        {
          "t": "text",
          "s": " = "
        },
        {
          "t": "num",
          "k": "zero"
        }
      ],
      "compareDec": "x² − 14x + 40 = 0, roots 4 and 10",
      "compareB11": "x² − 13x + 37 = 0, roots 4 and v",
      "note": "The formula itself never changes; only its numbers are written differently."
    },
    {
      "id": "einstein",
      "title": "Mass and energy",
      "checkKeys": [
        "one",
        "light",
        "lightSquared"
      ],
      "b11Numbers": [
        "1",
        "144252569",
        "1v574123097859454"
      ],
      "parts": [
        {
          "t": "text",
          "s": "E = "
        },
        {
          "t": "num",
          "k": "one"
        },
        {
          "t": "text",
          "s": " × "
        },
        {
          "t": "num",
          "k": "light"
        },
        {
          "t": "text",
          "s": "² = "
        },
        {
          "t": "num",
          "k": "lightSquared"
        }
      ],
      "compareDec": "1 × 299,792,458² = 89,875,517,873,681,764",
      "compareB11": "1 × 144252569² = 1v574123097859454",
      "note": "With m = 1 and c = 299,792,458."
    },
    {
      "id": "circle",
      "title": "Area of a circle",
      "checkKeys": [
        "pi",
        "three",
        "circleArea"
      ],
      "b11Numbers": [
        "3.16150702",
        "3",
        "26.30215823"
      ],
      "parts": [
        {
          "t": "text",
          "s": "A = π × "
        },
        {
          "t": "num",
          "k": "three"
        },
        {
          "t": "text",
          "s": "² ≈ "
        },
        {
          "t": "num",
          "k": "circleArea"
        }
      ],
      "compareDec": "π × 3² ≈ 28.27433388",
      "compareB11": "3.16150702 × 3² ≈ 26.30215823",
      "note": "With r = 3; the digits change, the area does not."
    },
    {
      "id": "euler",
      "title": "Euler's identity",
      "checkKeys": [
        "e",
        "pi",
        "one",
        "zero"
      ],
      "b11Numbers": [
        "2.79v04008",
        "3.16150702",
        "1",
        "0"
      ],
      "parts": [
        {
          "t": "text",
          "s": "e^(i"
        },
        {
          "t": "num",
          "k": "pi"
        },
        {
          "t": "text",
          "s": ") + "
        },
        {
          "t": "num",
          "k": "one"
        },
        {
          "t": "text",
          "s": " = "
        },
        {
          "t": "num",
          "k": "zero"
        }
      ],
      "compareDec": "e^(iπ) + 1 = 0, where e ≈ 2.71828182 and π ≈ 3.14159265",
      "compareB11": "e^(iπ) + 1 = 0, where e ≈ 2.79v04008 and π ≈ 3.16150702",
      "note": "The 0 and 1 do not change at all. The π and e do get new digits."
    }
  ],
  "constants": [
    {
      "id": "c",
      "label": "Speed of light",
      "symbol": "c",
      "key": "light",
      "unit": "m/s",
      "displayDec": "299,792,458"
    },
    {
      "id": "g",
      "label": "Gravity on Earth",
      "symbol": "g",
      "key": "g",
      "unit": "m/s²",
      "displayDec": "9.80665",
      "approx": true
    },
    {
      "id": "G",
      "label": "Newton's constant",
      "symbol": "G",
      "key": "G",
      "unit": "m³ kg⁻¹ s⁻²",
      "displayDec": "6.6743 × 10⁻¹¹",
      "approx": true
    },
    {
      "id": "pi",
      "label": "Pi",
      "symbol": "π",
      "key": "pi",
      "displayDec": "3.14159265…",
      "approx": true
    },
    {
      "id": "e",
      "label": "Euler's number",
      "symbol": "e",
      "key": "e",
      "displayDec": "2.71828182…",
      "approx": true
    },
    {
      "id": "phi",
      "label": "Golden ratio",
      "symbol": "φ",
      "key": "phi",
      "displayDec": "1.61803398…",
      "approx": true
    },
    {
      "id": "sqrt2",
      "label": "Square root of two",
      "symbol": "√2",
      "key": "sqrt2",
      "displayDec": "1.41421356…",
      "approx": true
    }
  ],
  "facts": [
    {
      "id": "scientific",
      "title": "Scientific notation uses powers of eleven",
      "key": "gMantissa",
      "note": "Six point six seven four three times ten to the minus eleven is about 1.80517 in base eleven, times eleven to the minus v. The exponent counts factors of eleven, not ten."
    },
    {
      "id": "fractions",
      "title": "Fractions repeat differently",
      "keys": [
        "tenth",
        "third",
        "eleventh"
      ],
      "note": "In base eleven, one tenth repeats, one eleventh ends immediately, and one third repeats a different pattern."
    }
  ]
};
  root.SITE_DATA = data;
  if (typeof module !== 'undefined' && module.exports) module.exports = data;
})(typeof globalThis !== 'undefined' ? globalThis : this);
