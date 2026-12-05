import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-floor-and-ceil-in-sorted-array",
  story: "A lift that only stops on certain floors: which stop is just at or below yours, and which just at or above?",
  task: [
    "Given a sorted list `nums` and a value `x`, return `[floor, ceil]`.",
    "The floor is the largest item `≤ x`; the ceil is the smallest item `≥ x`. Use `-1` for one that doesn't exist.",
  ],
  examples: [
    { input: "nums = [3, 4, 4, 7, 8, 10], x = 5", output: "[4, 7]", why: "Floor 4, ceil 7." },
    { input: "nums = [3, 4, 4, 7, 8, 10], x = 8", output: "[8, 8]", why: "8 is in the list, so both are 8." },
    { input: "nums = [3, 4], x = 1", output: "[-1, 3]", why: "Nothing is ≤ 1." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "sorted"],
  starter: `def floor_ceil(nums: list[int], x: int) -> list[int]:
    # Return [largest item <= x, smallest item >= x], with -1 for missing.
    pass
`,
  judge: {
    mode: "exact",
    fn: "floor_ceil",
    complexity: "O(log n)",
    reference: `def floor_ceil(nums: list[int], x: int) -> list[int]:
    floor, ceil = -1, -1
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == x:
            return [x, x]
        if nums[mid] < x:
            floor = nums[mid]
            lo = mid + 1
        else:
            ceil = nums[mid]
            hi = mid - 1
    return [floor, ceil]
`,
    tests: [
      { args: "[3, 4, 4, 7, 8, 10], 5", visible: true, note: "example 1" },
      { args: "[3, 4, 4, 7, 8, 10], 8", visible: true, note: "example 2 – exact match" },
      { args: "[3, 4], 1", visible: true, note: "example 3 – no floor" },
      { args: "[3, 4], 9", note: "no ceil" },
      { args: "[5], 5", note: "one item" },
      { args: "[1, 10], 5", note: "two items" },
      { args: "[0, 2, 4], 3", note: "small gap" },
      { gen: "v = sorted(random.sample(range(0, 10**9), 10**6))\nargs = (v, 500000001)", large: true, note: "a million numbers" },
      { gen: "args = (list(range(0, 3 * 10**6, 3)), 1000000)", large: true, note: "a million multiples of 3" },
    ],
  },
  hints: [
    "Every time the middle is less than `x`, it's a floor candidate; every time it's more, it's a ceil candidate.",
    "Run one binary search. When `nums[mid] < x`, record it as the floor and go right; when `nums[mid] > x`, record it as the ceil and go left; when equal, both are `x`.",
    "floor = ceil = -1\nbinary search:\n    equal: return [x, x]\n    nums[mid] < x: floor = nums[mid]; lo = mid + 1\n    else: ceil = nums[mid]; hi = mid - 1\nreturn [floor, ceil]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Scan the whole list, tracking the best floor and ceil."],
      code: `def floor_ceil(nums: list[int], x: int) -> list[int]:
    floor = max((v for v in nums if v <= x), default=-1)
    ceil = min((v for v in nums if v >= x), default=-1)
    return [floor, ceil]
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["One binary search that records the latest candidate on each side as it narrows. (Or two searches: floor from upper bound − 1, ceil from lower bound.)"],
      code: `def floor_ceil(nums: list[int], x: int) -> list[int]:
    floor, ceil = -1, -1
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == x:
            return [x, x]
        if nums[mid] < x:
            floor = nums[mid]
            lo = mid + 1
        else:
            ceil = nums[mid]
            hi = mid - 1
    return [floor, ceil]
`,
      time: "O(log n)",
      space: "O(1)",
      why: "Both answers come out of the same search.",
    },
  ],
  vizInput: "[3, 4, 4, 7, 8, 10], 5",
};

export default content;
