import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-single-number-i",
  story: "Every guest arrived with a partner except one. Find the person who came alone.",
  task: [
    "In a non-empty list, every value appears **twice** except one, which appears once. Return that value using O(1) extra memory.",
  ],
  examples: [
    { input: "nums = [2, 2, 1]", output: "1", why: "1 has no pair." },
    { input: "nums = [4, 1, 2, 1, 2]", output: "4", why: "4." },
    { input: "nums = [1]", output: "1", why: "Just one item." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "-3 × 10⁴ ≤ nums[i] ≤ 3 × 10⁴"],
  starter: `def single_number(nums: list[int]) -> int:
    # Return the value that appears once (all others appear twice).
    pass
`,
  judge: {
    mode: "exact",
    fn: "single_number",
    complexity: "O(n)",
    reference: `def single_number(nums: list[int]) -> int:
    x = 0
    for v in nums:
        x ^= v
    return x
`,
    tests: [
      { args: "[2, 2, 1]", visible: true, note: "example 1" },
      { args: "[4, 1, 2, 1, 2]", visible: true, note: "example 2" },
      { args: "[1]", visible: true, note: "example 3" },
      { args: "[-1, -1, -2]", note: "negatives" },
      { args: "[0, 5, 5]", note: "zero is the answer" },
      { args: "[7, 3, 7]", note: "in the middle" },
      { args: "[30000, -30000, 30000]", note: "extremes" },
      { gen: "v = list(range(-250000, 250000)) * 2 + [12345678]\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "A dict of counts works, but uses O(n) memory.",
    "XOR cancels equal values: `x ^ x = 0`. XOR everything together and only the single value survives.",
    "x = 0\nfor v in nums: x ^= v\nreturn x",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count with `nums.count` for each value."],
      code: `def single_number(nums: list[int]) -> int:
    for v in nums:
        if nums.count(v) == 1:
            return v
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Count each value with a dict."],
      code: `def single_number(nums: list[int]) -> int:
    counts = {}
    for v in nums:
        counts[v] = counts.get(v, 0) + 1
    return next(v for v, c in counts.items() if c == 1)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Linear time, linear memory.",
    },
    {
      name: "Optimal",
      idea: ["**XOR everything.** Pairs cancel to 0 in any order, leaving the single value."],
      code: `def single_number(nums: list[int]) -> int:
    x = 0
    for v in nums:
        x ^= v
    return x
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass, one variable.",
    },
  ],
  vizInput: "[4, 1, 2, 1, 2]",
};

export default content;
