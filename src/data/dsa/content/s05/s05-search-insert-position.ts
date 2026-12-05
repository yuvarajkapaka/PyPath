import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-search-insert-position",
  story: "Slotting a new student into an alphabetical register without breaking the order.",
  task: [
    "Given a sorted list of distinct integers `nums` and a `target`, return its index if found; otherwise return the index where it would be inserted to keep the list sorted.",
  ],
  examples: [
    { input: "nums = [1, 3, 5, 6], target = 5", output: "2", why: "Found at index 2." },
    { input: "nums = [1, 3, 5, 6], target = 2", output: "1", why: "It would go between 1 and 3." },
    { input: "nums = [1, 3, 5, 6], target = 7", output: "4", why: "It would go at the end." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "sorted, distinct"],
  starter: `def search_insert(nums: list[int], target: int) -> int:
    # Return target's index, or where it should be inserted.
    pass
`,
  judge: {
    mode: "exact",
    fn: "search_insert",
    complexity: "O(log n)",
    reference: `def search_insert(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[1, 3, 5, 6], 5", visible: true, note: "example 1 – found" },
      { args: "[1, 3, 5, 6], 2", visible: true, note: "example 2 – insert in the middle" },
      { args: "[1, 3, 5, 6], 7", visible: true, note: "example 3 – insert at the end" },
      { args: "[1, 3, 5, 6], 0", note: "insert at the start" },
      { args: "[4], 4", note: "one item, found" },
      { args: "[4], 9", note: "one item, after" },
      { args: "[-9, -3], -5", note: "negatives" },
      { gen: "args = (list(range(0, 2 * 10**6, 2)), 777777)", large: true, note: "a million numbers, insert" },
      { gen: "args = (list(range(0, 2 * 10**6, 2)), 0)", large: true, note: "a million numbers, the first" },
    ],
  },
  hints: [
    "Found or not, the answer is the first index whose value is at least the target.",
    "That's exactly the lower bound.",
    "lo, hi = 0, len(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] >= target: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Scan for the first item ≥ target."],
      code: `def search_insert(nums: list[int], target: int) -> int:
    for i, v in enumerate(nums):
        if v >= target:
            return i
    return len(nums)
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Lower bound by binary search: the first index with `nums[i] >= target` is both 'where it is' and 'where it goes'."],
      code: `def search_insert(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(log n)",
      space: "O(1)",
      why: "Recognising a problem as lower bound is half the work.",
    },
  ],
  vizInput: "[1, 3, 5, 6], 2",
};

export default content;
