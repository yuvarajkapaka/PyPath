import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-lower-bound",
  story: "A library shelf sorted by catalogue number: where's the first book numbered at least x?",
  task: [
    "Given a sorted list `nums` and a value `x`, return the **lower bound**: the smallest index `i` with `nums[i] >= x`. If every item is smaller than `x`, return `len(nums)`.",
  ],
  examples: [
    { input: "nums = [1, 2, 2, 3], x = 2", output: "1", why: "The first 2 is at index 1." },
    { input: "nums = [3, 5, 8, 15, 19], x = 9", output: "3", why: "15 is the first item ≥ 9." },
    { input: "nums = [1, 2], x = 5", output: "2", why: "Everything is smaller, so 2 (the length)." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "sorted"],
  starter: `def lower_bound(nums: list[int], x: int) -> int:
    # Return the first index with nums[i] >= x (or len(nums)).
    pass
`,
  judge: {
    mode: "exact",
    fn: "lower_bound",
    complexity: "O(log n)",
    reference: `def lower_bound(nums: list[int], x: int) -> int:
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= x:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[1, 2, 2, 3], 2", visible: true, note: "example 1 – duplicates" },
      { args: "[3, 5, 8, 15, 19], 9", visible: true, note: "example 2 – between items" },
      { args: "[1, 2], 5", visible: true, note: "example 3 – past the end" },
      { args: "[4, 5], 1", note: "before everything" },
      { args: "[7, 7, 7], 7", note: "all equal" },
      { args: "[1], 1", note: "one item" },
      { args: "[-5, -2, 0], -3", note: "negatives" },
      { gen: "v = sorted(random.randint(0, 1000) for _ in range(10**6))\nargs = (v, random.randint(0, 1000))", large: true, note: "a million numbers with many duplicates" },
      { gen: "v = sorted(random.randint(-10**9, 10**9) for _ in range(10**6))\nargs = (v, v[random.randrange(len(v))])", large: true, note: "a million spread-out numbers" },
    ],
  },
  hints: [
    "Binary search, but instead of stopping at a match, keep narrowing to the *first* position that works.",
    "Search the half-open window `[lo, hi)` with `hi = len(nums)`. If `nums[mid] >= x`, `mid` might be the answer: `hi = mid`. Otherwise `lo = mid + 1`. When they meet, that's it.",
    "lo, hi = 0, len(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] >= x: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Scan from the left for the first item ≥ x."],
      code: `def lower_bound(nums: list[int], x: int) -> int:
    for i, v in enumerate(nums):
        if v >= x:
            return i
    return len(nums)
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["**Binary search for a boundary.** The condition `nums[i] >= x` is false, false, …, true, true. Binary search finds where it flips.", "Python's `bisect.bisect_left(nums, x)` is exactly this."],
      code: `def lower_bound(nums: list[int], x: int) -> int:
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= x:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(log n)",
      space: "O(1)",
      why: "This 'first index where a condition becomes true' template solves most of Step 5.",
    },
  ],
  vizInput: "[1, 2, 2, 3], 2",
};

export default content;
