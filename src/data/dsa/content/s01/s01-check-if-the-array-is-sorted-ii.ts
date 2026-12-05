import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-check-if-the-array-is-sorted-ii",
  story: "Dominoes in a row: if each one is no taller than the next, the whole row is in order.",
  task: [
    "Given a list of integers `nums`, return `True` if it is sorted in non-decreasing order, otherwise `False`. Practise writing the check **recursively**.",
    "An empty list or a single number is sorted. Inputs stay small enough (at most 500 deep) for a recursive solution to work.",
  ],
  examples: [
    { input: "nums = [1, 3, 3, 8]", output: "True", why: "Each number is at most the next." },
    { input: "nums = [2, 9, 4]", output: "False", why: "9 > 4." },
    { input: "nums = []", output: "True", why: "Empty counts as sorted." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 500"],
  starter: `def is_sorted(nums: list[int], i: int = 1) -> bool:
    # Is nums[i-1] <= nums[i], and is the rest sorted too?
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_sorted",
    complexity: "O(n)",
    reference: `def is_sorted(nums: list[int], i: int = 1) -> bool:
    if i >= len(nums):
        return True
    if nums[i - 1] > nums[i]:
        return False
    return is_sorted(nums, i + 1)
`,
    tests: [
      { args: "[1, 3, 3, 8]", visible: true, note: "example 1" },
      { args: "[2, 9, 4]", visible: true, note: "example 2" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[4]", note: "one element" },
      { args: "[5, 5, 5]", note: "all equal" },
      { args: "[1, 2, 3, 2]", note: "wrong only at the end" },
      { args: "[-3, -1, 0]", note: "negatives" },
      { args: "list(range(500))", note: "500 numbers, sorted" },
      { args: "list(range(499)) + [0]", note: "500 numbers, the last one is wrong" },
    ],
  },
  hints: [
    "A list is sorted if its first pair is in order **and** the rest of the list is sorted.",
    "Use an index `i`: check `nums[i-1] <= nums[i]`, then recurse on `i + 1`. Past the end means `True`.",
    "def is_sorted(nums, i=1):\n    if i >= len(nums): return True\n    if nums[i-1] > nums[i]: return False\n    return is_sorted(nums, i + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Compare the list with a sorted copy."],
      code: `def is_sorted(nums: list[int], i: int = 1) -> bool:
    return nums == sorted(nums)
`,
      time: "O(n log n)",
      space: "O(n)",
    },
    {
      name: "Optimal",
      idea: ["Recursion on an index: check one pair, then trust the call for the rest. It stops at the first bad pair."],
      code: `def is_sorted(nums: list[int], i: int = 1) -> bool:
    if i >= len(nums):
        return True
    if nums[i - 1] > nums[i]:
        return False
    return is_sorted(nums, i + 1)
`,
      time: "O(n)",
      space: "O(n) for the stack",
      why: "No sort and no copy. (The loop version uses O(1) space, as in Check if the Array is Sorted I.)",
    },
  ],
  vizInput: "[1, 3, 2]",
};

export default content;
