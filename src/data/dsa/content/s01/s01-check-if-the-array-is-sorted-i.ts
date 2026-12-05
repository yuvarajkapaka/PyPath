import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-check-if-the-array-is-sorted-i",
  story: "A librarian checks that the books on a shelf are in order before closing time.",
  task: [
    "Given a list of integers `nums`, return `True` if it is sorted in **non-decreasing** order (each number is at most the next one), otherwise `False`.",
    "An empty list or a single number counts as sorted.",
  ],
  examples: [
    { input: "nums = [1, 2, 2, 5]", output: "True", why: "Equal neighbours are fine." },
    { input: "nums = [3, 1, 2]", output: "False", why: "3 comes before a smaller number." },
    { input: "nums = [7]", output: "True", why: "One number is always sorted." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁶", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def is_sorted(nums: list[int]) -> bool:
    # Return True if every number is <= the next one.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_sorted",
    complexity: "O(n)",
    reference: `def is_sorted(nums: list[int]) -> bool:
    for i in range(1, len(nums)):
        if nums[i - 1] > nums[i]:
            return False
    return True
`,
    tests: [
      { args: "[1, 2, 2, 5]", visible: true, note: "example 1 – duplicates" },
      { args: "[3, 1, 2]", visible: true, note: "example 2" },
      { args: "[7]", visible: true, note: "example 3 – one number" },
      { args: "[]", note: "empty" },
      { args: "[5, 4, 3, 2, 1]", note: "sorted the wrong way" },
      { args: "[1, 2, 3, 4, 0]", note: "only the last pair is wrong" },
      { args: "[-3, -3, -3]", note: "all equal" },
      { gen: "args = (list(range(10**6)),)", large: true, note: "a million numbers, sorted" },
      { gen: "n = 10**6\nv = list(range(n))\nv[n // 2], v[n // 2 + 1] = v[n // 2 + 1], v[n // 2]\nargs = (v,)", large: true, note: "a million numbers, one swap in the middle" },
    ],
  },
  hints: [
    "You don't need to sort anything. Which pairs must be in order?",
    "Only neighbours matter: if every `nums[i-1] <= nums[i]`, the whole list is sorted.",
    "for i in 1..len(nums)-1:\n    if nums[i-1] > nums[i]: return False\nreturn True",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort a copy and compare it with the original."],
      code: `def is_sorted(nums: list[int]) -> bool:
    return nums == sorted(nums)
`,
      time: "O(n log n) for the sort",
      space: "O(n) for the copy",
    },
    {
      name: "Optimal",
      idea: ["Compare each pair of neighbours once, and stop at the first pair in the wrong order."],
      code: `def is_sorted(nums: list[int]) -> bool:
    for i in range(1, len(nums)):
        if nums[i - 1] > nums[i]:
            return False
    return True
`,
      time: "O(n), and often much less (it stops early)",
      space: "O(1)",
      why: "No sorting, no copy, and it stops at the first problem.",
    },
  ],
  vizInput: "[1, 2, 5, 3]",
};

export default content;
