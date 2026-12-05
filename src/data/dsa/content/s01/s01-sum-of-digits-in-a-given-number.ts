import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-sum-of-digits-in-a-given-number",
  story: "A quick check-digit for a library card: add up all its digits.",
  task: [
    "Given a non-negative integer `n`, return the sum of its digits. Try a recursive version: the sum is the last digit plus the digit sum of the rest.",
  ],
  examples: [
    { input: "n = 4096", output: "19", why: "4 + 0 + 9 + 6 = 19." },
    { input: "n = 0", output: "0", why: "Just 0." },
    { input: "n = 99", output: "18", why: "9 + 9 = 18." },
  ],
  constraints: ["0 ≤ n ≤ 10¹⁸"],
  starter: `def digit_sum(n: int) -> int:
    # Return the sum of the digits of n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "digit_sum",
    complexity: "O(log n)",
    reference: `def digit_sum(n: int) -> int:
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)
`,
    tests: [
      { args: "4096", visible: true, note: "example 1" },
      { args: "0", visible: true, note: "example 2 – zero" },
      { args: "99", visible: true, note: "example 3" },
      { args: "7", note: "one digit" },
      { args: "10", note: "a trailing zero" },
      { args: "1000000", note: "a single 1" },
      { args: "123456789", note: "1 through 9" },
      { args: "10 ** 18 - 1", note: "eighteen nines" },
      { args: "10 ** 18", note: "the largest input" },
    ],
  },
  hints: [
    "`n % 10` is the last digit; `n // 10` is everything before it.",
    "Recursive case: `n % 10 + digit_sum(n // 10)`. Base case: a single digit is its own sum.",
    "def digit_sum(n):\n    if n < 10: return n\n    return n % 10 + digit_sum(n // 10)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Add up the characters of `str(n)`."],
      code: `def digit_sum(n: int) -> int:
    return sum(int(ch) for ch in str(n))
`,
      time: "O(log n)",
      space: "O(log n) for the string",
    },
    {
      name: "Optimal",
      idea: ["Recursion on `n // 10`, adding the last digit each time. Only about 19 calls even for 10¹⁸."],
      code: `def digit_sum(n: int) -> int:
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)
`,
      time: "O(log n)",
      space: "O(log n) stack, which is tiny",
      why: "No string. The recursion depth is the number of digits, so it can never get deep.",
    },
  ],
  vizInput: "4096",
};

export default content;
