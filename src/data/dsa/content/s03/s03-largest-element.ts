import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-largest-element",
  story: "Finding the tallest person in a room by comparing everyone to the tallest you've seen so far.",
  task: [
    "Given a non-empty list of integers `nums`, return the largest value.",
  ],
  examples: [
    { input: "nums = [3, 9, 2, 9]", output: "9", why: "9 is the biggest (it appears twice)." },
    { input: "nums = [-4, -1, -7]", output: "-1", why: "All negative: -1 is the biggest." },
    { input: "nums = [5]", output: "5", why: "Only one number." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def largest(nums: list[int]) -> int:
    # Return the biggest number in nums.
    pass
`,
  judge: {
    mode: "exact",
    fn: "largest",
    complexity: "O(n)",
    reference: `def largest(nums: list[int]) -> int:
    best = nums[0]
    for x in nums:
        if x > best:
            best = x
    return best
`,
    tests: [
      { args: "[3, 9, 2, 9]", visible: true, note: "example 1" },
      { args: "[-4, -1, -7]", visible: true, note: "example 2 – all negative" },
      { args: "[5]", visible: true, note: "example 3 – one element" },
      { args: "[1, 2, 3, 4]", note: "largest last" },
      { args: "[4, 3, 2, 1]", note: "largest first" },
      { args: "[0, 0]", note: "all zeros" },
      { args: "[-10**9, 10**9]", note: "extreme values" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**6)],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Remember the biggest you've seen while walking through.",
    "Start `best` at `nums[0]` (not 0: negatives!) and update it when you see something bigger.",
    "best = nums[0]\nfor x in nums:\n    if x > best: best = x\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort the list and take the last item."],
      code: `def largest(nums: list[int]) -> int:
    return sorted(nums)[-1]
`,
      time: "O(n log n)",
      space: "O(n) for the sorted copy",
    },
    {
      name: "Optimal",
      idea: ["One pass with a running maximum, starting from the first item. (`max(nums)` is the built-in version.)"],
      code: `def largest(nums: list[int]) -> int:
    best = nums[0]
    for x in nums:
        if x > best:
            best = x
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "No sorting needed to find one value.",
    },
  ],
  vizInput: "[3, 9, 2, 9]",
};

export default content;
