import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-check-if-a-number-is-power-of-2-or-not",
  story: "Memory chips come in sizes like 1, 2, 4, 8 GB. Is this size a real chip size?",
  task: [
    "Return True if `n` is a power of two (1, 2, 4, 8, …), otherwise False.",
  ],
  examples: [
    { input: "n = 16", output: "True", why: "16 = 2⁴ is 10000 in binary." },
    { input: "n = 12", output: "False", why: "12 is 1100: two bits are set." },
    { input: "n = 1", output: "True", why: "1 = 2⁰." },
  ],
  constraints: ["−2³¹ ≤ n ≤ 2³¹ − 1"],
  starter: `def is_power_of_two(n: int) -> bool:
    # Return True if n is a power of two.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_power_of_two",
    complexity: "O(1)",
    reference: `def is_power_of_two(n: int) -> bool:
    # a power of two has exactly one set bit, and n - 1 flips it and every bit below
    return n > 0 and n & (n - 1) == 0
`,
    tests: [
      { args: "16", visible: true, note: "example 1" },
      { args: "12", visible: true, note: "example 2" },
      { args: "1", visible: true, note: "example 3" },
      { args: "0", note: "zero isn't a power of two" },
      { args: "-8", note: "negatives aren't" },
      { args: "2", note: "two" },
      { args: "3", note: "three" },
      { args: "2**30", note: "2³⁰" },
      { args: "2**31 - 1", note: "the largest 32-bit number" },
      { args: "-(2**31)", note: "the smallest 32-bit number" },
    ],
  },
  hints: [
    "How many bits are set in a power of two?",
    "A power of two has exactly one 1 bit. Subtracting 1 turns that bit off and every bit below it on, so `n & (n − 1)` is 0 only for powers of two (and 0 itself, which you rule out with n > 0).",
    "return n > 0 and n & (n - 1) == 0",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep dividing by 2 while the number is even; a power of two ends at 1."],
      code: `def is_power_of_two(n: int) -> bool:
    if n <= 0:
        return False
    while n % 2 == 0:
        n //= 2
    return n == 1
`,
      time: "O(log n)",
      space: "O(1)",
      why: "Fine, but takes one step per bit.",
    },
    {
      name: "Optimal",
      idea: ["**`n & (n − 1)` clears the lowest set bit.** If nothing is left, there was only one."],
      code: `def is_power_of_two(n: int) -> bool:
    # a power of two has exactly one set bit, and n - 1 flips it and every bit below
    return n > 0 and n & (n - 1) == 0
`,
      time: "O(1)",
      space: "O(1)",
      why: "A trick that shows up again and again.",
    },
  ],
  vizInput: "16",
};

export default content;
