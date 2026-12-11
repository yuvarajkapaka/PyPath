import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s06-roman-to-integer",
  story: "Reading the year a film was made from the Roman numerals at the end of its credits.",
  task: [
    "Convert a Roman numeral to an integer. The symbols are I = 1, V = 5, X = 10, L = 50, C = 100, D = 500 and M = 1000.",
    "Symbols are usually written largest first and added up. When a smaller symbol comes **before** a larger one, it's subtracted instead: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.",
  ],
  examples: [
    { input: "s = \"LVIII\"", output: "58", why: "L + V + I + I + I = 50 + 5 + 3 = 58." },
    { input: "s = \"MCMXCIV\"", output: "1994", why: "M + CM + XC + IV = 1000 + 900 + 90 + 4 = 1994." },
    { input: "s = \"III\"", output: "3", why: "1 + 1 + 1 = 3." },
  ],
  constraints: ["1 ≤ len(s) ≤ 15", "s is a valid Roman numeral from 1 to 3999"],
  starter: `def roman_to_int(s: str) -> int:
    # Return the value of the Roman numeral s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "roman_to_int",
    complexity: "O(n)",
    reference: `VALUE = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}


def roman_to_int(s: str) -> int:
    total = 0
    for i, ch in enumerate(s):
        v = VALUE[ch]
        if i + 1 < len(s) and VALUE[s[i + 1]] > v:
            total -= v  # a smaller symbol before a bigger one
        else:
            total += v
    return total
`,
    tests: [
      { args: "\"LVIII\"", visible: true, note: "example 1" },
      { args: "\"MCMXCIV\"", visible: true, note: "example 2" },
      { args: "\"III\"", visible: true, note: "example 3" },
      { args: "\"IV\"", note: "4" },
      { args: "\"IX\"", note: "9" },
      { args: "\"XL\"", note: "40" },
      { args: "\"CDXLIV\"", note: "444: three subtractions" },
      { args: "\"MMMCMXCIX\"", note: "3999, the largest" },
      { args: "\"I\"", note: "1, the smallest" },
      { args: "\"MMXXVI\"", note: "2026" },
      { args: "\"DCCCXC\"", note: "890" },
    ],
  },
  hints: [
    "When is a symbol subtracted instead of added?",
    "Look one symbol ahead. If the next symbol is bigger, subtract this one; otherwise add it.",
    "for i in range(len(s)):\n    v = value[s[i]]\n    if next symbol exists and is bigger: total -= v\n    else: total += v",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["First replace the six subtractive pairs with single tokens (IV, IX, …), then add up the values of the tokens."],
      code: `def roman_to_int(s: str) -> int:
    pairs = {"CM": 900, "CD": 400, "XC": 90, "XL": 40, "IX": 9, "IV": 4}
    single = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    i = 0
    while i < len(s):
        if s[i:i + 2] in pairs:
            total += pairs[s[i:i + 2]]
            i += 2
        else:
            total += single[s[i]]
            i += 1
    return total
`,
      time: "O(n)",
      space: "O(1)",
      why: "Works, but needs a table of every special pair.",
    },
    {
      name: "Optimal",
      idea: ["**Look ahead one symbol.** A symbol smaller than the one after it is subtracted; every other symbol is added. No special table needed."],
      code: `VALUE = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}


def roman_to_int(s: str) -> int:
    total = 0
    for i, ch in enumerate(s):
        v = VALUE[ch]
        if i + 1 < len(s) and VALUE[s[i + 1]] > v:
            total -= v  # a smaller symbol before a bigger one
        else:
            total += v
    return total
`,
      time: "O(n)",
      space: "O(1)",
      why: "One rule covers all six subtractive pairs.",
    },
  ],
  vizInput: "\"MCMXCIV\"",
};

export default content;
