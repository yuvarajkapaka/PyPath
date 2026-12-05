import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-left-rotate-array-by-one",
  story: "A conveyor-belt sushi bar: every plate moves one spot left, and the first plate comes round to the end.",
  task: [
    "Given a list `nums`, rotate it **left by one place, in place**: every item moves one step left, and the first item goes to the end. Return nothing.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 4, 5]", output: "[2, 3, 4, 5, 1]", why: "nums becomes [2, 3, 4, 5, 1]." },
    { input: "nums = [9]", output: "[9]", why: "One item rotates onto itself." },
    { input: "nums = []", output: "[]", why: "Nothing to rotate." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁶"],
  starter: `def rotate_left_one(nums: list[int]) -> None:
    # Move every item one step left; the first goes to the end.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "rotate_left_one",
    arg: 0,
    complexity: "O(n)",
    reference: `def rotate_left_one(nums: list[int]) -> None:
    if not nums:
        return
    first = nums[0]
    for i in range(1, len(nums)):
        nums[i - 1] = nums[i]
    nums[-1] = first
`,
    tests: [
      { args: "[1, 2, 3, 4, 5]", visible: true, note: "example 1" },
      { args: "[9]", visible: true, note: "example 2 – one item" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[1, 2]", note: "two items" },
      { args: "[3, 3, 3]", note: "all equal" },
      { args: "[-1, 0, 1]", note: "negatives" },
      { args: "[5, 4, 3, 2, 1]", note: "decreasing" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**6)],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Save the first item before you overwrite it.",
    "Shift every item one place left (`nums[i - 1] = nums[i]`), then put the saved item at the end.",
    "first = nums[0]\nfor i in 1..n-1: nums[i-1] = nums[i]\nnums[n-1] = first",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build the rotated list with slicing and copy it back."],
      code: `def rotate_left_one(nums: list[int]) -> None:
    nums[:] = nums[1:] + nums[:1]
`,
      time: "O(n)",
      space: "O(n) for the new list",
    },
    {
      name: "Optimal",
      idea: ["Save `nums[0]`, shift everything left by one, then place the saved item last. (`nums.append(nums.pop(0))` does the same, but it's still O(n) because of the pop from the front.)"],
      code: `def rotate_left_one(nums: list[int]) -> None:
    if not nums:
        return
    first = nums[0]
    for i in range(1, len(nums)):
        nums[i - 1] = nums[i]
    nums[-1] = first
`,
      time: "O(n)",
      space: "O(1)",
      why: "Only one extra variable.",
    },
  ],
  vizInput: "[1, 2, 3, 4, 5]",
};

export default content;
