import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-sum-of-array-elements-ii",
  story: "Passing a box of coins down a line of people: each one adds theirs and passes it on.",
  task: [
    "Given a list of integers `nums`, return their sum **using recursion** (no loops, no `sum`).",
    "Inputs stay small enough (at most 500 deep) for a recursive solution to work.",
  ],
  examples: [
    { input: "nums = [3, 1, 4]", output: "8", why: "3 + 1 + 4 = 8." },
    { input: "nums = []", output: "0", why: "The base case: nothing left to add." },
    { input: "nums = [-2, 2, -2]", output: "-2", why: "Negatives work too." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 500", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def array_sum(nums: list[int], i: int = 0) -> int:
    # Return nums[i] + nums[i+1] + ... recursively.
    pass
`,
  judge: {
    mode: "exact",
    fn: "array_sum",
    complexity: "O(n)",
    reference: `def array_sum(nums: list[int], i: int = 0) -> int:
    if i == len(nums):
        return 0
    return nums[i] + array_sum(nums, i + 1)
`,
    tests: [
      { args: "[3, 1, 4]", visible: true, note: "example 1" },
      { args: "[]", visible: true, note: "example 2 – empty" },
      { args: "[-2, 2, -2]", visible: true, note: "example 3" },
      { args: "[9]", note: "one element" },
      { args: "[10**9] * 10", note: "big values" },
      { args: "list(range(100))", note: "0 to 99" },
      { args: "[-1] * 300", note: "300 negatives" },
      { args: "list(range(500))", note: "the largest input (500 deep)" },
    ],
  },
  hints: [
    "The sum of a list is its first element plus the sum of the rest.",
    "Pass an index `i` instead of slicing: `array_sum(nums, i + 1)`. Stop when `i == len(nums)`.",
    "def array_sum(nums, i=0):\n    if i == len(nums): return 0\n    return nums[i] + array_sum(nums, i + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recurse on a slice: `nums[0] + array_sum(nums[1:])`.", "Every slice copies the rest of the list, so the copies add up to n²/2 elements."],
      code: `def array_sum(nums: list[int]) -> int:
    if not nums:
        return 0
    return nums[0] + array_sum(nums[1:])
`,
      time: "O(n²) because of the copies",
      space: "O(n²) total copying, O(n) stack",
    },
    {
      name: "Optimal",
      idea: ["Recurse on an **index** instead of a slice: no copying, just a number that moves forward."],
      code: `def array_sum(nums: list[int], i: int = 0) -> int:
    if i == len(nums):
        return 0
    return nums[i] + array_sum(nums, i + 1)
`,
      time: "O(n)",
      space: "O(n) for the call stack",
      why: "Passing an index instead of a slice is the habit that keeps recursive solutions fast.",
    },
  ],
  vizInput: "[3, 1, 4]",
};

export default content;
