import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-search-in-rotated-sorted-array-ii",
  story: "The same rotated timetable, but some buses leave at the same minute.",
  task: [
    "A sorted list that **may contain duplicates** was rotated at an unknown point. Given it and a `target`, return `True` if the target is present, else `False`.",
  ],
  examples: [
    { input: "nums = [2, 5, 6, 0, 0, 1, 2], target = 0", output: "True", why: "0 is there." },
    { input: "nums = [2, 5, 6, 0, 0, 1, 2], target = 3", output: "False", why: "3 isn't." },
    { input: "nums = [1, 0, 1, 1, 1], target = 0", output: "True", why: "Ends and middle are all 1: you can't tell which half is sorted." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶"],
  starter: `def search_rotated_dups(nums: list[int], target: int) -> bool:
    # Return True if target is in the rotated list (duplicates allowed).
    pass
`,
  judge: {
    mode: "exact",
    fn: "search_rotated_dups",
    complexity: "O(log n) usually, O(n) worst case",
    reference: `def search_rotated_dups(nums: list[int], target: int) -> bool:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return True
        if nums[lo] == nums[mid] == nums[hi]:
            lo += 1
            hi -= 1
        elif nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return False
`,
    tests: [
      { args: "[2, 5, 6, 0, 0, 1, 2], 0", visible: true, note: "example 1" },
      { args: "[2, 5, 6, 0, 0, 1, 2], 3", visible: true, note: "example 2" },
      { args: "[1, 0, 1, 1, 1], 0", visible: true, note: "example 3 – ambiguous ends" },
      { args: "[1, 1, 1, 1], 2", note: "all equal, missing" },
      { args: "[1], 1", note: "one item" },
      { args: "[3, 1, 1], 3", note: "rotated, with duplicates" },
      { args: "[1, 1, 3, 1], 3", note: "hidden in duplicates" },
      { gen: "n = 10**6\nv = sorted(random.randint(0, 10**5) for _ in range(n))\nk = random.randrange(n)\nv = v[k:] + v[:k]\nargs = (v, v[random.randrange(n)])", large: true, note: "a million numbers, found" },
      { gen: "n = 10**6\nv = sorted(random.randint(0, 10**5) for _ in range(n))\nk = random.randrange(n)\nv = v[k:] + v[:k]\nargs = (v, -5)", large: true, note: "a million numbers, missing" },
    ],
  },
  hints: [
    "Same idea as without duplicates. What breaks when `nums[lo] == nums[mid] == nums[hi]`?",
    "In that case you can't tell which half is sorted. But neither end can be the target (the middle wasn't), so shrink both: `lo += 1; hi -= 1`.",
    "as in Search in Rotated Sorted Array I, plus:\n    if nums[lo] == nums[mid] == nums[hi]: lo += 1; hi -= 1; continue",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["`target in nums`: a linear scan."],
      code: `def search_rotated_dups(nums: list[int], target: int) -> bool:
    return target in nums
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["The sorted-half binary search, plus one fix: when both ends equal the middle, shrink the window from both sides.", "With many duplicates this can fall back to O(n). No algorithm can avoid that in the worst case, e.g. `[1, 1, …, 1, 0, 1, …, 1]`."],
      code: `def search_rotated_dups(nums: list[int], target: int) -> bool:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return True
        if nums[lo] == nums[mid] == nums[hi]:
            lo += 1
            hi -= 1
        elif nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return False
`,
      time: "O(log n) on average, O(n) worst case",
      space: "O(1)",
      why: "As fast as possible on typical inputs.",
    },
  ],
  vizInput: "[2, 5, 6, 0, 0, 1, 2], 0",
};

export default content;
