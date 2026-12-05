import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-first-and-last-occurrence",
  story: "A sorted list of exam scores: between which positions do all the students who scored exactly 72 sit?",
  task: [
    "Given a sorted list `nums` and a `target`, return `[first, last]`: the first and last index where `target` appears, or `[-1, -1]` if it doesn't.",
  ],
  examples: [
    { input: "nums = [5, 7, 7, 8, 8, 10], target = 8", output: "[3, 4]", why: "8 sits at indexes 3 and 4." },
    { input: "nums = [5, 7, 7, 8, 8, 10], target = 6", output: "[-1, -1]", why: "Not there." },
    { input: "nums = [2, 2, 2], target = 2", output: "[0, 2]", why: "Everywhere: 0 to 2." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁶", "sorted"],
  starter: `def first_last(nums: list[int], target: int) -> list[int]:
    # Return [first index, last index] of target, or [-1, -1].
    pass
`,
  judge: {
    mode: "exact",
    fn: "first_last",
    complexity: "O(log n)",
    reference: `def first_last(nums: list[int], target: int) -> list[int]:
    def bound(strict: bool) -> int:
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] > target or (not strict and nums[mid] == target):
                hi = mid
            else:
                lo = mid + 1
        return lo

    first = bound(False)
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    return [first, bound(True) - 1]
`,
    tests: [
      { args: "[5, 7, 7, 8, 8, 10], 8", visible: true, note: "example 1" },
      { args: "[5, 7, 7, 8, 8, 10], 6", visible: true, note: "example 2 – missing" },
      { args: "[2, 2, 2], 2", visible: true, note: "example 3 – all the target" },
      { args: "[], 0", note: "empty list" },
      { args: "[1], 1", note: "one item" },
      { args: "[1, 2, 3], 3", note: "at the end" },
      { args: "[1, 1, 2], 1", note: "at the start" },
      { gen: "args = ([1] * 400000 + [2] * 300000 + [3] * 300000, 2)", large: true, note: "a million numbers, a big middle block" },
      { gen: "v = sorted(random.randint(0, 1000) for _ in range(10**6))\nargs = (v, random.randint(0, 1000))", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Two binary searches: one for the first position, one for the last.",
    "First = lower bound of `target`. Last = upper bound of `target` minus 1. If the lower bound doesn't land on `target`, it isn't there.",
    "first = lower_bound(target)\nif first == n or nums[first] != target: return [-1, -1]\nlast = upper_bound(target) - 1\nreturn [first, last]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Scan from the left for the first match and from the right for the last."],
      code: `def first_last(nums: list[int], target: int) -> list[int]:
    first = last = -1
    for i, v in enumerate(nums):
        if v == target:
            if first == -1:
                first = i
            last = i
    return [first, last]
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Two boundary searches: lower bound for the first and upper bound − 1 for the last. Stopping at the first match and then walking outwards would be O(n) when the target fills the list."],
      code: `def first_last(nums: list[int], target: int) -> list[int]:
    def bound(strict: bool) -> int:
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] > target or (not strict and nums[mid] == target):
                hi = mid
            else:
                lo = mid + 1
        return lo

    first = bound(False)
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    return [first, bound(True) - 1]
`,
      time: "O(log n)",
      space: "O(1)",
      why: "Always about 40 steps, however many copies of the target there are.",
    },
  ],
  vizInput: "[5, 7, 7, 8, 8, 10], 8",
};

export default content;
