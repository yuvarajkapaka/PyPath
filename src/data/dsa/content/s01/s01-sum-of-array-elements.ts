import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-sum-of-array-elements",
  story: "A shop's till adds up every item in your basket.",
  task: [
    "Given a list of integers `nums`, return their sum. The sum of an empty list is 0.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 4]", output: "10", why: "1 + 2 + 3 + 4 = 10." },
    { input: "nums = [-5, 5, 7]", output: "7", why: "-5 and 5 cancel out." },
    { input: "nums = []", output: "0", why: "Nothing to add." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁶", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def array_sum(nums: list[int]) -> int:
    # Return the total of all numbers in nums.
    pass
`,
  judge: {
    mode: "exact",
    fn: "array_sum",
    complexity: "O(n)",
    reference: `def array_sum(nums: list[int]) -> int:
    total = 0
    for x in nums:
        total += x
    return total
`,
    tests: [
      { args: "[1, 2, 3, 4]", visible: true, note: "example 1" },
      { args: "[-5, 5, 7]", visible: true, note: "example 2 – negatives" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[42]", note: "one element" },
      { args: "[0, 0, 0]", note: "all zeros" },
      { args: "[10**9] * 5", note: "big values" },
      { args: "[-1, -2, -3]", note: "all negative" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**6)],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Keep a running total.",
    "Start at 0 and add each number in turn.",
    "total = 0\nfor x in nums: total += x\nreturn total",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk the list once, keeping a running total. In everyday Python, `sum(nums)` does exactly this, in fast built-in code."],
      code: `def array_sum(nums: list[int]) -> int:
    total = 0
    for x in nums:
        total += x
    return total
`,
      time: "O(n): every number must be looked at once",
      space: "O(1)",
    },
  ],
  vizInput: "[1, 2, 3, 4]",
};

export default content;
