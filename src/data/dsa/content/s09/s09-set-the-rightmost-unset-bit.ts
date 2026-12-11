import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-set-the-rightmost-unset-bit",
  story: "A parking row stored as bits: park in the first free spot from the right.",
  task: [
    "Set the rightmost 0 bit of `n` to 1 and return the result. If `n` has no 0 bits below its highest 1 (like 7 = 111), the next 0 above it is set (7 becomes 15).",
  ],
  examples: [
    { input: "n = 6", output: "7", why: "110 → 111: 7." },
    { input: "n = 15", output: "31", why: "1111 → 11111: 31." },
    { input: "n = 10", output: "11", why: "1010 → 1011: 11." },
  ],
  constraints: ["0 ≤ n ≤ 10¹⁸"],
  starter: `def set_rightmost_unset_bit(n: int) -> int:
    # Set the rightmost 0 bit of n and return it.
    pass
`,
  judge: {
    mode: "exact",
    fn: "set_rightmost_unset_bit",
    complexity: "O(1)",
    reference: `def set_rightmost_unset_bit(n: int) -> int:
    # n + 1 turns the trailing 1s into 0s and the rightmost 0 into 1; OR keeps the 1s
    return n | (n + 1)
`,
    tests: [
      { args: "6", visible: true, note: "example 1" },
      { args: "15", visible: true, note: "example 2" },
      { args: "10", visible: true, note: "example 3" },
      { args: "0", note: "zero becomes 1" },
      { args: "1", note: "one becomes 3" },
      { args: "8", note: "1000 → 1001" },
      { args: "5", note: "101 → 111" },
      { args: "2**40", note: "a power of two" },
      { args: "2**50 - 1", note: "fifty 1s" },
      { args: "10**18", note: "a big number" },
    ],
  },
  hints: [
    "What does adding 1 do to the bits of n?",
    "Adding 1 flips the trailing 1s to 0 and the rightmost 0 to 1. OR-ing that with n puts the trailing 1s back: `n | (n + 1)`.",
    "return n | (n + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Find the first 0 bit from the right with a loop, then set it."],
      code: `def set_rightmost_unset_bit(n: int) -> int:
    i = 0
    while (n >> i) & 1:
        i += 1
    return n | (1 << i)
`,
      time: "O(log n)",
      space: "O(1)",
      why: "Steps through the trailing 1s one by one.",
    },
    {
      name: "Optimal",
      idea: ["**`n | (n + 1)`.** The +1 finds the rightmost 0 for you."],
      code: `def set_rightmost_unset_bit(n: int) -> int:
    # n + 1 turns the trailing 1s into 0s and the rightmost 0 into 1; OR keeps the 1s
    return n | (n + 1)
`,
      time: "O(1)",
      space: "O(1)",
      why: "Its partner `n & (n − 1)` clears the rightmost 1.",
    },
  ],
  vizInput: "6",
};

export default content;
