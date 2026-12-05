import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-find-minimum-in-rotated-sorted-array",
  story: "A circular running track with distance markers: find where the markers restart at the lowest number.",
  task: [
    "Given a sorted list of distinct numbers that was rotated at an unknown point, return its **minimum** in O(log n).",
  ],
  examples: [
    { input: "nums = [3, 4, 5, 1, 2]", output: "1", why: "The list restarts at 1." },
    { input: "nums = [4, 5, 6, 7, 0, 1, 2]", output: "0", why: "0." },
    { input: "nums = [11, 13, 15]", output: "11", why: "Not rotated: the first item." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "distinct values"],
  starter: `def find_min(nums: list[int]) -> int:
    # Return the smallest value in the rotated sorted list.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_min",
    complexity: "O(log n)",
    reference: `def find_min(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]
`,
    tests: [
      { args: "[3, 4, 5, 1, 2]", visible: true, note: "example 1" },
      { args: "[4, 5, 6, 7, 0, 1, 2]", visible: true, note: "example 2" },
      { args: "[11, 13, 15]", visible: true, note: "example 3 – not rotated" },
      { args: "[7]", note: "one item" },
      { args: "[2, 1]", note: "two items" },
      { args: "[1, 2]", note: "two items, not rotated" },
      { args: "[5, 6, 7, 8, 1]", note: "minimum last" },
      { gen: "n = 10**6\nv = sorted(random.sample(range(10**9), n))\nk = random.randrange(n)\nargs = (v[k:] + v[:k],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Compare the middle with the **right** end. What does `nums[mid] > nums[hi]` tell you?",
    "If `nums[mid] > nums[hi]`, the drop (and the minimum) is to the right of `mid`: `lo = mid + 1`. Otherwise the minimum is at `mid` or to its left: `hi = mid`.",
    "lo, hi = 0, n - 1\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] > nums[hi]: lo = mid + 1\n    else: hi = mid\nreturn nums[lo]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["`min(nums)`."],
      code: `def find_min(nums: list[int]) -> int:
    return min(nums)
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Binary search on the rotation point. The right end tells you which side the drop is on: middle bigger than the right end means the list wraps somewhere to its right."],
      code: `def find_min(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]
`,
      time: "O(log n)",
      space: "O(1)",
      why: "20 comparisons for a million items.",
    },
  ],
  vizInput: "[4, 5, 6, 7, 0, 1, 2]",
};

export default content;
