import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-count-the-number-of-set-bits",
  story: "A bitmask records which days a gym member came in. How many days did they come?",
  task: [
    "Return how many bits are 1 in the binary form of the non-negative integer `n`.",
  ],
  examples: [
    { input: "n = 11", output: "3", why: "11 is 1011: three 1s." },
    { input: "n = 128", output: "1", why: "128 is 10000000: one 1." },
    { input: "n = 0", output: "0", why: "No 1s." },
  ],
  constraints: ["0 ≤ n ≤ 10¹⁸"],
  starter: `def count_set_bits(n: int) -> int:
    # Return the number of 1 bits in n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_set_bits",
    complexity: "O(set bits)",
    reference: `def count_set_bits(n: int) -> int:
    count = 0
    while n:
        n &= n - 1  # clears the lowest set bit
        count += 1
    return count
`,
    tests: [
      { args: "11", visible: true, note: "example 1" },
      { args: "128", visible: true, note: "example 2" },
      { args: "0", visible: true, note: "example 3" },
      { args: "1", note: "one" },
      { args: "255", note: "eight 1s" },
      { args: "1023", note: "ten 1s" },
      { args: "2**40", note: "one high bit" },
      { args: "10**18", note: "a big number" },
      { args: "2**60 - 1", note: "sixty 1s" },
    ],
  },
  hints: [
    "Can you remove one 1 bit at a time?",
    "`n & (n − 1)` clears the lowest 1 bit. Repeat until n is 0 and count the steps. (Or check the last bit and shift right, one bit at a time.)",
    "count = 0\nwhile n:\n    n &= n - 1\n    count += 1\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Check the last bit and shift right until n is 0."],
      code: `def count_set_bits(n: int) -> int:
    count = 0
    while n:
        count += n & 1
        n >>= 1
    return count
`,
      time: "O(log n)",
      space: "O(1)",
      why: "One step for every bit, even the 0s.",
    },
    {
      name: "Optimal",
      idea: ["**Brian Kernighan's trick.** `n &= n − 1` jumps straight to the next 1 bit, so the loop runs once per set bit."],
      code: `def count_set_bits(n: int) -> int:
    count = 0
    while n:
        n &= n - 1  # clears the lowest set bit
        count += 1
    return count
`,
      time: "O(set bits)",
      space: "O(1)",
      why: "Python 3.10+ also has `n.bit_count()`.",
    },
  ],
  vizInput: "11",
};

export default content;
