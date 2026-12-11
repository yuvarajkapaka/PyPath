import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-check-if-a-number-is-odd-or-not",
  story: "Splitting a queue into two lines: odd ticket numbers to the left, even to the right.",
  task: [
    "Return True if `n` is odd, using a bit operation instead of `%`.",
  ],
  examples: [
    { input: "n = 7", output: "True", why: "7 is 111: the last bit is 1." },
    { input: "n = 10", output: "False", why: "10 is 1010: the last bit is 0." },
    { input: "n = 0", output: "False", why: "0 is even." },
  ],
  constraints: ["−10¹⁸ ≤ n ≤ 10¹⁸"],
  starter: `def is_odd(n: int) -> bool:
    # Return True if n is odd.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_odd",
    complexity: "O(1)",
    reference: `def is_odd(n: int) -> bool:
    return n & 1 == 1  # the last bit decides odd or even
`,
    tests: [
      { args: "7", visible: true, note: "example 1" },
      { args: "10", visible: true, note: "example 2" },
      { args: "0", visible: true, note: "example 3" },
      { args: "1", note: "one" },
      { args: "2", note: "two" },
      { args: "-3", note: "negative odd" },
      { args: "-4", note: "negative even" },
      { args: "10**18", note: "a huge even number" },
      { args: "10**18 + 1", note: "a huge odd number" },
    ],
  },
  hints: [
    "Every bit except the last one stands for an even number. Which bit decides odd or even?",
    "Only bit 0 (worth 1) can make a number odd, so check `n & 1`.",
    "return n & 1 == 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Use the remainder."],
      code: `def is_odd(n: int) -> bool:
    return n % 2 == 1
`,
      time: "O(1)",
      space: "O(1)",
      why: "Correct in Python (where −3 % 2 is 1), but the exercise is about bits.",
    },
    {
      name: "Optimal",
      idea: ["**Check the last bit.** `n & 1` is 1 for odd numbers, including negative ones in Python."],
      code: `def is_odd(n: int) -> bool:
    return n & 1 == 1  # the last bit decides odd or even
`,
      time: "O(1)",
      space: "O(1)",
      why: "Works the same way in every language.",
    },
  ],
  vizInput: "7",
};

export default content;
