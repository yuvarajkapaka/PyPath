import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-search-in-rotated-sorted-array-i",
  story: "A circular bus timetable that was printed starting halfway through the day. Find your bus without reading every line.",
  task: [
    "A sorted list of **distinct** numbers was rotated at an unknown point (e.g. `[0, 1, 2, 4, 5, 6, 7]` → `[4, 5, 6, 7, 0, 1, 2]`).",
    "Given the rotated list `nums` and a `target`, return its index or `-1`, in O(log n).",
  ],
  examples: [
    { input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0", output: "4", why: "0 is at index 4." },
    { input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 3", output: "-1", why: "Not there." },
    { input: "nums = [1], target = 1", output: "0", why: "Found." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "distinct values"],
  starter: `def search_rotated(nums: list[int], target: int) -> int:
    # Return target's index in the rotated sorted list, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "search_rotated",
    complexity: "O(log n)",
    reference: `def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1
`,
    tests: [
      { args: "[4, 5, 6, 7, 0, 1, 2], 0", visible: true, note: "example 1" },
      { args: "[4, 5, 6, 7, 0, 1, 2], 3", visible: true, note: "example 2 – missing" },
      { args: "[1], 1", visible: true, note: "example 3" },
      { args: "[1, 3], 3", note: "not rotated" },
      { args: "[3, 1], 1", note: "rotated by one" },
      { args: "[5, 1, 3], 5", note: "the first item" },
      { args: "[6, 7, 1, 2, 3, 4, 5], 7", note: "in the left part" },
      { gen: "n = 10**6\nv = sorted(random.sample(range(10**9), n))\nk = random.randrange(n)\nv = v[k:] + v[:k]\nargs = (v, v[random.randrange(n)])", large: true, note: "a million numbers, found" },
      { gen: "n = 10**6\nv = sorted(random.sample(range(10**9), n))\nk = random.randrange(n)\nv = v[k:] + v[:k]\nargs = (v, -1)", large: true, note: "a million numbers, missing" },
    ],
  },
  hints: [
    "Cut a rotated list in half: at least one half is always properly sorted.",
    "If `nums[lo] <= nums[mid]`, the left half is sorted: check whether the target lies inside its range, and go left or right. Otherwise the right half is sorted: do the same with it.",
    "while lo <= hi:\n    mid = ...; if nums[mid] == target: return mid\n    if nums[lo] <= nums[mid]:   # left half sorted\n        go left if nums[lo] <= target < nums[mid] else right\n    else:                         # right half sorted\n        go right if nums[mid] < target <= nums[hi] else left\nreturn -1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Linear search."],
      code: `def search_rotated(nums: list[int], target: int) -> int:
    for i, v in enumerate(nums):
        if v == target:
            return i
    return -1
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["**Find the sorted half.** At each step one half is sorted, so a simple range check tells you whether the target can be there. If it can, search there; otherwise search the other half."],
      code: `def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1
`,
      time: "O(log n)",
      space: "O(1)",
      why: "Binary search still works on a rotated list. You just ask a different question at each step.",
    },
  ],
  vizInput: "[4, 5, 6, 7, 0, 1, 2], 0",
};

export default content;
