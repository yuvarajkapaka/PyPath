import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-check-if-the-i-th-bit-is-set-or-not",
  story: "A row of light switches stored as one number: is switch i on?",
  task: [
    "Return True if bit `i` of `n` is 1 (bit 0 is the rightmost), otherwise False.",
  ],
  examples: [
    { input: "n = 5, i = 0", output: "True", why: "5 is 101 in binary: bit 0 is 1." },
    { input: "n = 5, i = 1", output: "False", why: "Bit 1 of 101 is 0." },
    { input: "n = 8, i = 3", output: "True", why: "8 is 1000: bit 3 is 1." },
  ],
  constraints: ["0 ≤ n ≤ 10¹⁸", "0 ≤ i ≤ 62"],
  starter: `def is_bit_set(n: int, i: int) -> bool:
    # Return True if bit i of n is 1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_bit_set",
    complexity: "O(1)",
    reference: `def is_bit_set(n: int, i: int) -> bool:
    return (n >> i) & 1 == 1  # or: n & (1 << i) != 0
`,
    tests: [
      { args: "5, 0", visible: true, note: "example 1" },
      { args: "5, 1", visible: true, note: "example 2" },
      { args: "8, 3", visible: true, note: "example 3" },
      { args: "0, 0", note: "zero has no set bits" },
      { args: "1, 0", note: "one" },
      { args: "7, 2", note: "all of the low bits set" },
      { args: "7, 3", note: "just past the set bits" },
      { args: "1024, 10", note: "a power of two" },
      { args: "10**18, 59", note: "a big number, high bit" },
      { args: "10**18, 0", note: "a big number, bit 0" },
    ],
  },
  hints: [
    "How can you move bit i to the rightmost place, or build a number with only bit i set?",
    "`1 << i` has only bit i set, so `n & (1 << i)` is non-zero exactly when bit i of n is 1. Or shift n right by i and check the last bit.",
    "return (n >> i) & 1 == 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Write n in binary as a string and read the character for bit i (counting from the right)."],
      code: `def is_bit_set(n: int, i: int) -> bool:
    b = bin(n)[2:]
    return i < len(b) and b[-1 - i] == "1"
`,
      time: "O(log n)",
      space: "O(log n)",
      why: "Builds a string just to read one bit.",
    },
    {
      name: "Optimal",
      idea: ["**A mask or a shift.** `(n >> i) & 1` reads bit i directly."],
      code: `def is_bit_set(n: int, i: int) -> bool:
    return (n >> i) & 1 == 1  # or: n & (1 << i) != 0
`,
      time: "O(1)",
      space: "O(1)",
      why: "The building block of every other bit trick.",
    },
  ],
  vizInput: "5, 0",
};

export default content;
