import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-single-number-iii",
  story: "Two different guests came alone; everyone else came in pairs. Find both loners.",
  task: [
    "In a list, exactly **two** values appear once and every other value appears twice. Return the two single values, in any order, using O(1) extra memory.",
  ],
  examples: [
    { input: "nums = [1, 2, 1, 3, 2, 5]", output: "[3, 5]", why: "3 and 5." },
    { input: "nums = [-1, 0]", output: "[-1, 0]", why: "Both appear once." },
    { input: "nums = [0, 1]", output: "[1, 0]", why: "0 and 1." },
  ],
  constraints: ["2 ≤ len(nums) ≤ 10⁶", "-2³¹ ≤ nums[i] < 2³¹"],
  starter: `def single_number_iii(nums: list[int]) -> list[int]:
    # Return the two values that appear once.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "single_number_iii",
    complexity: "O(n)",
    reference: `def single_number_iii(nums: list[int]) -> list[int]:
    both = 0
    for v in nums:
        both ^= v
    low = both & -both
    a = 0
    for v in nums:
        if v & low:
            a ^= v
    return [a, both ^ a]
`,
    tests: [
      { args: "[1, 2, 1, 3, 2, 5]", visible: true, note: "example 1" },
      { args: "[-1, 0]", visible: true, note: "example 2" },
      { args: "[0, 1]", visible: true, note: "example 3" },
      { args: "[4, 4, 7, 9]", note: "pair first" },
      { args: "[-8, 3, 3, 8]", note: "opposite signs" },
      { args: "[2147483647, -2147483648]", note: "32-bit extremes" },
      { args: "[6, 2, 6, 10, 2, 11]", note: "close values" },
      { gen: "v = list(range(1, 400001)) * 2 + [-7, 10**9]\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "800,002 numbers" },
    ],
  },
  hints: [
    "XOR of everything gives `a ^ b`, the two answers mixed together. How can you separate them?",
    "`a ^ b` is non-zero, so some bit differs between a and b. Take its lowest set bit (`x & -x`) and split all numbers into two groups by that bit. Pairs stay together; a and b land in different groups. XOR each group.",
    "both = XOR of all\nlow = both & -both\na = XOR of all v with v & low\nreturn [a, both ^ a]",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Count with a dict and take the two values with count 1."],
      code: `def single_number_iii(nums: list[int]) -> list[int]:
    counts = {}
    for v in nums:
        counts[v] = counts.get(v, 0) + 1
    return [v for v, c in counts.items() if c == 1]
`,
      time: "O(n)",
      space: "O(n)",
      why: "Simple, with linear memory.",
    },
    {
      name: "Optimal",
      idea: ["**XOR, then split by a differing bit.** The lowest set bit of `a ^ b` is 1 in exactly one of them, so it separates a from b while keeping every pair in the same group.", "`x & -x` isolates the lowest set bit."],
      code: `def single_number_iii(nums: list[int]) -> list[int]:
    both = 0
    for v in nums:
        both ^= v
    low = both & -both
    a = 0
    for v in nums:
        if v & low:
            a ^= v
    return [a, both ^ a]
`,
      time: "O(n)",
      space: "O(1)",
      why: "Two passes, three variables.",
    },
  ],
  vizInput: "[1, 2, 1, 3, 2, 5]",
};

export default content;
