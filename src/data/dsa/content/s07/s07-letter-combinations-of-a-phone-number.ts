import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-letter-combinations-of-a-phone-number",
  story: "Old phone keypads put letters on digits. Which words could someone have meant by pressing 2-3?",
  task: [
    "Given a string of digits from `2` to `9`, return every letter string the digits could spell (2 → abc, 3 → def, 4 → ghi, 5 → jkl, 6 → mno, 7 → pqrs, 8 → tuv, 9 → wxyz), in any order.",
    "An empty input gives an empty list.",
  ],
  examples: [
    { input: "digits = \"23\"", output: "['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf']", why: "ad, ae, af, bd, be, bf, cd, ce, cf." },
    { input: "digits = \"\"", output: "[]", why: "No digits, no combinations." },
    { input: "digits = \"7\"", output: "['p', 'q', 'r', 's']", why: "p, q, r, s." },
  ],
  constraints: ["0 ≤ len(digits) ≤ 8"],
  starter: `def letter_combinations(digits: str) -> list[str]:
    # Return every letter string the digits could spell.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "letter_combinations",
    complexity: "O(4ⁿ · n)",
    reference: `def letter_combinations(digits: str) -> list[str]:
    if not digits:
        return []
    keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    out = [""]
    for d in digits:
        out = [s + ch for s in out for ch in keys[d]]
    return out
`,
    tests: [
      { args: "\"23\"", visible: true, note: "example 1" },
      { args: "\"\"", visible: true, note: "example 2 – empty" },
      { args: "\"7\"", visible: true, note: "example 3" },
      { args: "\"9\"", note: "four letters" },
      { args: "\"22\"", note: "a repeated digit" },
      { args: "\"79\"", note: "two four-letter keys" },
      { args: "\"2345\"", note: "four digits" },
      { args: "\"79797979\"", large: true, note: "eight four-letter keys: 65,536" },
    ],
  },
  hints: [
    "Each digit multiplies the number of strings by 3 or 4.",
    "Backtrack over positions: for the digit at index i, try each of its letters, then recurse to i + 1. Or build level by level: extend every partial string with every letter of the next digit.",
    "out = ['']\nfor d in digits:\n    out = [s + ch for s in out for ch in keys[d]]\nreturn out (or [] if digits is empty)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["**Iterative.** Build the list level by level, like a breadth-first walk of the same tree."],
      code: `def letter_combinations(digits: str) -> list[str]:
    if not digits:
        return []
    keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    out = [""]
    for d in digits:
        out = [s + ch for s in out for ch in keys[d]]
    return out
`,
      time: "O(4ⁿ · n)",
      space: "O(4ⁿ · n) for the answer",
      why: "Same output, no recursion.",
    },
    {
      name: "Optimal",
      idea: ["**Backtracking.** Recurse over positions, appending one letter at a time."],
      code: `def letter_combinations(digits: str) -> list[str]:
    if not digits:
        return []
    keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    out = []

    def go(i: int, cur: str) -> None:
        if i == len(digits):
            out.append(cur)
            return
        for ch in keys[digits[i]]:
            go(i + 1, cur + ch)

    go(0, "")
    return out
`,
      time: "O(4ⁿ · n)",
      space: "O(n) depth",
      why: "The general shape of 'choose one option per position'.",
    },
  ],
  vizInput: "\"23\"",
};

export default content;
