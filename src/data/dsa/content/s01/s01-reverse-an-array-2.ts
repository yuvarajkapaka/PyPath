import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-reverse-an-array-2",
  story: "Two people at opposite ends of a bookshelf swap books, then each steps inward and repeats.",
  task: [
    "Given a list `nums`, reverse it **in place** using recursion, and return nothing.",
    "Inputs stay small enough (at most 500 deep) for a recursive solution to work.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 4]", output: "[4, 3, 2, 1]", why: "nums becomes [4, 3, 2, 1]." },
    { input: "nums = [5]", output: "[5]", why: "Nothing to swap." },
    { input: "nums = []", output: "[]", why: "Nothing to swap." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 1000"],
  starter: `def reverse_array(nums: list[int], left: int = 0, right: int | None = None) -> None:
    # Swap the ends, then recurse on the inside.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "reverse_array",
    arg: 0,
    complexity: "O(n)",
    reference: `def reverse_array(nums: list[int], left: int = 0, right: int | None = None) -> None:
    if right is None:
        right = len(nums) - 1
    if left >= right:
        return
    nums[left], nums[right] = nums[right], nums[left]
    reverse_array(nums, left + 1, right - 1)
`,
    tests: [
      { args: "[1, 2, 3, 4]", visible: true, note: "example 1" },
      { args: "[5]", visible: true, note: "example 2" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[1, 2, 3]", note: "odd length" },
      { args: "[2, 2, 1]", note: "duplicates" },
      { args: "[-5, 0, 5, 10]", note: "negatives" },
      { args: "list(range(500))", note: "500 numbers" },
      { args: "list(range(1000))", note: "the largest input (500 calls deep)" },
    ],
  },
  hints: [
    "After swapping the first and last, what's left is a smaller version of the same problem.",
    "Pass `left` and `right` as parameters. Swap them, recurse with `left + 1, right - 1`, and stop when they meet.",
    "def reverse_array(nums, left=0, right=None):\n    if right is None: right = len(nums) - 1\n    if left >= right: return\n    swap nums[left], nums[right]\n    reverse_array(nums, left + 1, right - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the reversed list back with slice assignment."],
      code: `def reverse_array(nums: list[int], left: int = 0, right: int | None = None) -> None:
    nums[:] = nums[::-1]
`,
      time: "O(n)",
      space: "O(n) for the copy",
    },
    {
      name: "Optimal",
      idea: ["Recursive two pointers: swap the ends, then let the recursive call handle the inside.", "Only n/2 calls deep, since each one fixes two positions."],
      code: `def reverse_array(nums: list[int], left: int = 0, right: int | None = None) -> None:
    if right is None:
        right = len(nums) - 1
    if left >= right:
        return
    nums[left], nums[right] = nums[right], nums[left]
    reverse_array(nums, left + 1, right - 1)
`,
      time: "O(n)",
      space: "O(n) for the stack (n/2 frames)",
      why: "No copy. And it's exactly the loop version turned into recursion.",
    },
  ],
  vizInput: "[1, 2, 3, 4]",
};

export default content;
