import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-check-if-the-number-is-armstrong",
  story: "A puzzle-book page: 'find numbers that equal the sum of their own digits, each raised to the number of digits'.",
  task: [
    "A number with `k` digits is an **Armstrong number** if the sum of each digit raised to the power `k` equals the number itself.",
    "Given a positive integer `n`, return `True` if it is an Armstrong number, otherwise `False`.",
  ],
  examples: [
    { input: "n = 153", output: "True", why: "3 digits: 1³ + 5³ + 3³ = 1 + 125 + 27 = 153." },
    { input: "n = 9474", output: "True", why: "4 digits: 9⁴ + 4⁴ + 7⁴ + 4⁴ = 9474." },
    { input: "n = 12", output: "False", why: "1² + 2² = 5, not 12." },
  ],
  constraints: ["1 ≤ n ≤ 10⁹"],
  starter: `def is_armstrong(n: int) -> bool:
    # Return True if the sum of digit**k (k = number of digits) equals n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_armstrong",
    complexity: "O(log n)",
    reference: `def is_armstrong(n: int) -> bool:
    k = len(str(n))
    total, m = 0, n
    while m > 0:
        total += (m % 10) ** k
        m //= 10
    return total == n
`,
    tests: [
      { args: "153", visible: true, note: "example 1" },
      { args: "9474", visible: true, note: "example 2" },
      { args: "12", visible: true, note: "example 3" },
      { args: "1", note: "one digit (always Armstrong)" },
      { args: "9", note: "the largest one-digit number" },
      { args: "10", note: "the smallest two-digit number" },
      { args: "370", note: "another 3-digit Armstrong number" },
      { args: "9475", note: "next to an Armstrong number" },
      { args: "548834", note: "a 6-digit Armstrong number" },
      { args: "146511208", note: "a 9-digit Armstrong number" },
      { args: "10 ** 9", note: "the largest input" },
    ],
  },
  hints: [
    "You need two things: how many digits there are, and each digit.",
    "Count the digits first (`len(str(n))` or a digit loop), then loop again adding `digit ** k`.",
    "k = number of digits of n\ntotal = 0\nfor each digit d of n: total += d ** k\nreturn total == n",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Use the number's text for both jobs: its length is `k`, and each character is a digit."],
      code: `def is_armstrong(n: int) -> bool:
    s = str(n)
    return sum(int(ch) ** len(s) for ch in s) == n
`,
      time: "O(log n)",
      space: "O(log n) for the string",
    },
    {
      name: "Optimal",
      idea: ["Count the digits, then peel them off with `% 10`, adding each to the power `k`. Keep a copy of `n` to compare at the end."],
      code: `def is_armstrong(n: int) -> bool:
    k = len(str(n))
    total, m = 0, n
    while m > 0:
        total += (m % 10) ** k
        m //= 10
    return total == n
`,
      time: "O(log n)",
      space: "O(1) (here `len(str(n))` is a shortcut; a digit-count loop works too)",
      why: "The digit loop is the same tool you used for counting and reversing digits.",
    },
  ],
  vizInput: "153",
};

export default content;
