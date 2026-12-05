import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-return-the-largest-digit-in-a-number",
  story: "A combination lock shows a number; you need the highest digit on the dial.",
  task: [
    "Given a non-negative integer `n`, return its largest digit.",
  ],
  examples: [
    { input: "n = 25843", output: "8", why: "The digits are 2, 5, 8, 4, 3; the biggest is 8." },
    { input: "n = 0", output: "0", why: "The only digit is 0." },
    { input: "n = 111", output: "1", why: "All digits are 1." },
  ],
  constraints: ["0 ≤ n ≤ 10¹⁸"],
  starter: `def largest_digit(n: int) -> int:
    # Return the largest digit of n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "largest_digit",
    complexity: "O(log n)",
    reference: `def largest_digit(n: int) -> int:
    best = 0
    while n > 0:
        best = max(best, n % 10)
        n //= 10
    return best
`,
    tests: [
      { args: "25843", visible: true, note: "example 1" },
      { args: "0", visible: true, note: "example 2 – zero" },
      { args: "111", visible: true, note: "example 3 – all the same" },
      { args: "9", note: "one digit" },
      { args: "90000", note: "the largest digit first" },
      { args: "10000009", note: "the largest digit last" },
      { args: "10 ** 18", note: "the largest input" },
      { args: "123456789", note: "every digit 1–9" },
      { args: "5050505", note: "repeating digits" },
    ],
  },
  hints: [
    "Look at every digit once and remember the biggest so far.",
    "Peel digits with `% 10` and `// 10`; keep `best = max(best, digit)`.",
    "best = 0\nwhile n > 0:\n    best = max(best, n % 10)\n    n //= 10\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Turn the number into text and take the largest character."],
      code: `def largest_digit(n: int) -> int:
    return int(max(str(n)))
`,
      time: "O(log n)",
      space: "O(log n) for the string",
    },
    {
      name: "Optimal",
      idea: ["Peel the digits with maths and keep a running maximum."],
      code: `def largest_digit(n: int) -> int:
    best = 0
    while n > 0:
        best = max(best, n % 10)
        n //= 10
    return best
`,
      time: "O(log n)",
      space: "O(1)",
      why: "No string; the running-maximum loop is the building block for many later problems.",
    },
  ],
  vizInput: "25843",
};

export default content;
