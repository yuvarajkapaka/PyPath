import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-find-out-how-many-times-the-array-is-rotated",
  story: "A clock's hour labels were slid round the face. How many positions did they move?",
  task: [
    "A sorted list of distinct numbers was rotated **right** some number of times (e.g. `[1, 2, 3, 4, 5]` rotated twice is `[4, 5, 1, 2, 3]`). Return how many times.",
    "That's the same as the index of the minimum.",
  ],
  examples: [
    { input: "nums = [4, 5, 1, 2, 3]", output: "2", why: "The minimum 1 is at index 2." },
    { input: "nums = [1, 2, 3]", output: "0", why: "Not rotated." },
    { input: "nums = [2, 1]", output: "1", why: "Rotated once." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "distinct values"],
  starter: `def rotation_count(nums: list[int]) -> int:
    # Return how many times the sorted list was rotated (the index of the minimum).
    pass
`,
  judge: {
    mode: "exact",
    fn: "rotation_count",
    complexity: "O(log n)",
    reference: `def rotation_count(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return lo
`,
    tests: [
      { args: "[4, 5, 1, 2, 3]", visible: true, note: "example 1" },
      { args: "[1, 2, 3]", visible: true, note: "example 2 – not rotated" },
      { args: "[2, 1]", visible: true, note: "example 3" },
      { args: "[9]", note: "one item" },
      { args: "[3, 4, 5, 6, 1]", note: "minimum last" },
      { args: "[6, 1, 2, 3, 4, 5]", note: "rotated once" },
      { args: "[-3, -1, -7, -5]", note: "negatives" },
      { gen: "n = 10**6\nv = sorted(random.sample(range(10**9), n))\nk = random.randrange(n)\nargs = (v[k:] + v[:k],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Where does the smallest number end up after k right rotations?",
    "At index k. So find the index of the minimum with the rotated-minimum binary search.",
    "same as Find Minimum in Rotated Sorted Array, but return the index lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Find the index of the minimum with a scan."],
      code: `def rotation_count(nums: list[int]) -> int:
    return nums.index(min(nums))
`,
      time: "O(n): fine for one search, but it ignores the sorted order",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Binary search for the minimum's index, comparing the middle with the right end."],
      code: `def rotation_count(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return lo
`,
      time: "O(log n)",
      space: "O(1)",
      why: "It's the previous problem with a different return value.",
    },
  ],
  vizInput: "[4, 5, 1, 2, 3]",
};

export default content;
