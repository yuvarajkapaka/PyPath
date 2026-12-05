import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-count-number-of-odd-digits-in-a-number",
  story: "A lottery checker counts how many odd digits are on a ticket number.",
  task: [
    "Given a non-negative integer `n`, return how many of its digits are odd (1, 3, 5, 7 or 9).",
  ],
  examples: [
    { input: "n = 135246", output: "3", why: "1, 3 and 5 are odd: three digits." },
    { input: "n = 2468", output: "0", why: "Every digit is even." },
    { input: "n = 0", output: "0", why: "0 is even." },
  ],
  constraints: ["0 ≤ n ≤ 10¹⁸"],
  starter: `def count_odd_digits(n: int) -> int:
    # Return how many digits of n are odd.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_odd_digits",
    complexity: "O(log n)",
    reference: `def count_odd_digits(n: int) -> int:
    count = 0
    while n > 0:
        if (n % 10) % 2 == 1:
            count += 1
        n //= 10
    return count
`,
    tests: [
      { args: "135246", visible: true, note: "example 1" },
      { args: "2468", visible: true, note: "example 2 – all even" },
      { args: "0", visible: true, note: "example 3 – zero" },
      { args: "7", note: "a single odd digit" },
      { args: "13579", note: "all odd" },
      { args: "1000001", note: "odd digits at both ends" },
      { args: "10 ** 18", note: "the largest input" },
      { args: "10 ** 18 - 1", note: "eighteen nines" },
      { args: "97531", note: "odd digits, large to small" },
    ],
  },
  hints: [
    "`n % 10` is the last digit and `n // 10` drops it. You've seen this loop before.",
    "Peel the digits off one by one. For each one, check `digit % 2 == 1`.",
    "count = 0\nwhile n > 0:\n    if n % 10 is odd: count += 1\n    n //= 10\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Turn the number into text and count the characters that are odd digits."],
      code: `def count_odd_digits(n: int) -> int:
    return sum(1 for ch in str(n) if ch in "13579")
`,
      time: "O(log n): one step per digit",
      space: "O(log n) for the string",
    },
    {
      name: "Optimal",
      idea: ["Peel digits with `% 10` and `// 10`, counting the odd ones. No string needed."],
      code: `def count_odd_digits(n: int) -> int:
    count = 0
    while n > 0:
        if (n % 10) % 2 == 1:
            count += 1
        n //= 10
    return count
`,
      time: "O(log n): one step per digit",
      space: "O(1)",
      why: "Same speed, but it uses no extra memory and works the same way in any language.",
    },
  ],
  vizInput: "3572",
};

export default content;
