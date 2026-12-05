import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-search-x-in-sorted-array",
  story: "Guessing a number between 1 and 100 when you're told 'higher' or 'lower': always guess the middle.",
  task: [
    "Given a list `nums` sorted in increasing order (all distinct) and a `target`, return the index of `target`, or `-1` if it isn't there.",
    "Aim for O(log n): don't check every item.",
  ],
  examples: [
    { input: "nums = [-1, 0, 3, 5, 9, 12], target = 9", output: "4", why: "9 is at index 4." },
    { input: "nums = [-1, 0, 3, 5, 9, 12], target = 2", output: "-1", why: "2 isn't there." },
    { input: "nums = [5], target = 5", output: "0", why: "Found at index 0." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "sorted, distinct"],
  starter: `def search(nums: list[int], target: int) -> int:
    # Binary search: return target's index, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "search",
    complexity: "O(log n)",
    reference: `def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
    tests: [
      { args: "[-1, 0, 3, 5, 9, 12], 9", visible: true, note: "example 1" },
      { args: "[-1, 0, 3, 5, 9, 12], 2", visible: true, note: "example 2 – missing" },
      { args: "[5], 5", visible: true, note: "example 3" },
      { args: "[5], 4", note: "one item, missing" },
      { args: "[1, 3], 1", note: "first item" },
      { args: "[1, 3], 3", note: "last item" },
      { args: "[1, 3, 5], 6", note: "bigger than everything" },
      { args: "[1, 3, 5], 0", note: "smaller than everything" },
      { gen: "args = (list(range(0, 2 * 10**6, 2)), 1234568)", large: true, note: "a million numbers, found" },
      { gen: "args = (list(range(0, 2 * 10**6, 2)), 1234567)", large: true, note: "a million numbers, missing" },
    ],
  },
  hints: [
    "In a sorted list, one comparison with the middle item rules out half the list.",
    "Keep a window `lo..hi`. Compare the middle item: equal → done; smaller than target → search right (`lo = mid + 1`); bigger → search left (`hi = mid - 1`).",
    "lo, hi = 0, n - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == target: return mid\n    if nums[mid] < target: lo = mid + 1\n    else: hi = mid - 1\nreturn -1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Linear search: check every item."],
      code: `def search(nums: list[int], target: int) -> int:
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["**Binary search.** Each step halves the window, so a million items need at most 20 comparisons.", "`lo <= hi` (not `<`) makes sure a one-item window is still checked."],
      code: `def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
      time: "O(log n)",
      space: "O(1)",
      why: "20 steps instead of a million.",
    },
  ],
  vizInput: "[-1, 0, 3, 5, 9, 12], 9",
};

export default content;
