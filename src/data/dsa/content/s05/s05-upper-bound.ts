import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-upper-bound",
  story: "Checking a sorted price list: where does the first item that costs **more** than your budget sit?",
  task: [
    "Given a sorted list `nums` and a value `x`, return the **upper bound**: the smallest index `i` with `nums[i] > x`, or `len(nums)` if there is none.",
  ],
  examples: [
    { input: "nums = [1, 2, 2, 3], x = 2", output: "3", why: "3, at index 3, is the first item > 2." },
    { input: "nums = [3, 5, 8, 9, 15, 19], x = 9", output: "4", why: "15 at index 4." },
    { input: "nums = [1, 2], x = 5", output: "2", why: "Nothing is bigger: return 2." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "sorted"],
  starter: `def upper_bound(nums: list[int], x: int) -> int:
    # Return the first index with nums[i] > x (or len(nums)).
    pass
`,
  judge: {
    mode: "exact",
    fn: "upper_bound",
    complexity: "O(log n)",
    reference: `def upper_bound(nums: list[int], x: int) -> int:
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > x:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[1, 2, 2, 3], 2", visible: true, note: "example 1" },
      { args: "[3, 5, 8, 9, 15, 19], 9", visible: true, note: "example 2" },
      { args: "[1, 2], 5", visible: true, note: "example 3 – past the end" },
      { args: "[4, 5], 1", note: "before everything" },
      { args: "[7, 7, 7], 7", note: "all equal: past the end" },
      { args: "[7, 7, 7], 6", note: "all equal, smaller x" },
      { args: "[-5, -2, 0], -2", note: "negatives" },
      { gen: "v = sorted(random.randint(0, 1000) for _ in range(10**6))\nargs = (v, random.randint(0, 1000))", large: true, note: "a million numbers with many duplicates" },
      { gen: "v = sorted(random.randint(-10**9, 10**9) for _ in range(10**6))\nargs = (v, v[random.randrange(len(v))])", large: true, note: "a million spread-out numbers" },
    ],
  },
  hints: [
    "It's the lower bound with one character changed.",
    "Use `nums[mid] > x` (strictly) as the condition for `hi = mid`.",
    "lo, hi = 0, len(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] > x: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Scan from the left for the first item > x."],
      code: `def upper_bound(nums: list[int], x: int) -> int:
    for i, v in enumerate(nums):
        if v > x:
            return i
    return len(nums)
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Binary search for where `nums[i] > x` flips to true. `upper_bound - lower_bound` counts how many times x appears. (`bisect.bisect_right` in Python.)"],
      code: `def upper_bound(nums: list[int], x: int) -> int:
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > x:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(log n)",
      space: "O(1)",
      why: "Logarithmic, and it pairs with lower bound to count occurrences.",
    },
  ],
  vizInput: "[1, 2, 2, 3], 2",
};

export default content;
