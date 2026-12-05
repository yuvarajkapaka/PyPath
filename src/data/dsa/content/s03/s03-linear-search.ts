import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-linear-search",
  story: "Looking for your friend in a cinema queue: you check faces one by one from the front.",
  task: [
    "Given a list `nums` and a value `target`, return the index of the **first** occurrence of `target`, or `-1` if it isn't there.",
  ],
  examples: [
    { input: "nums = [4, 7, 1, 7], target = 7", output: "1", why: "7 first appears at index 1." },
    { input: "nums = [4, 7, 1], target = 5", output: "-1", why: "5 isn't in the list." },
    { input: "nums = [], target = 3", output: "-1", why: "Nothing to search." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁶"],
  starter: `def linear_search(nums: list[int], target: int) -> int:
    # Return the first index of target, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "linear_search",
    complexity: "O(n)",
    reference: `def linear_search(nums: list[int], target: int) -> int:
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1
`,
    tests: [
      { args: "[4, 7, 1, 7], 7", visible: true, note: "example 1 – first of two" },
      { args: "[4, 7, 1], 5", visible: true, note: "example 2 – missing" },
      { args: "[], 3", visible: true, note: "example 3 – empty" },
      { args: "[9], 9", note: "one element, found" },
      { args: "[1, 2, 3], 1", note: "at the start" },
      { args: "[1, 2, 3], 3", note: "at the end" },
      { args: "[-5, -5], -5", note: "negative duplicates" },
      { gen: "args = (list(range(10**6)), 10**6 - 1)", large: true, note: "a million numbers, target last" },
      { gen: "args = (list(range(10**6)), -1)", large: true, note: "a million numbers, target missing" },
    ],
  },
  hints: [
    "Check each position in order.",
    "`for i, x in enumerate(nums)` gives you the index and value together. Return as soon as you find it.",
    "for i, x in enumerate(nums):\n    if x == target: return i\nreturn -1",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Check each item from the left and return at the first match. On unsorted data you can't do better than looking at everything in the worst case.", "(On *sorted* data, binary search does it in O(log n). That's Step 5.)"],
      code: `def linear_search(nums: list[int], target: int) -> int:
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1
`,
      time: "O(n)",
      space: "O(1)",
    },
  ],
  vizInput: "[4, 7, 1, 7], 7",
};

export default content;
