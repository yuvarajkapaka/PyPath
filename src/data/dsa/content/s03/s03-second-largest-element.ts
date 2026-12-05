import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-second-largest-element",
  story: "A race where two runners tie for first. Who got the silver medal?",
  task: [
    "Given a list of integers `nums`, return the **second largest distinct** value.",
    "If there's no such value (fewer than two distinct numbers), return `-1`.",
  ],
  examples: [
    { input: "nums = [12, 35, 1, 10, 34, 1]", output: "34", why: "Largest 35, second 34." },
    { input: "nums = [10, 10, 5]", output: "5", why: "The two 10s are one value; next is 5." },
    { input: "nums = [7, 7]", output: "-1", why: "Only one distinct value." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "0 ≤ nums[i] ≤ 10⁹"],
  starter: `def second_largest(nums: list[int]) -> int:
    # Return the second largest distinct value, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "second_largest",
    complexity: "O(n)",
    reference: `def second_largest(nums: list[int]) -> int:
    first = second = -1
    for x in nums:
        if x > first:
            second = first
            first = x
        elif first > x > second:
            second = x
    return second
`,
    tests: [
      { args: "[12, 35, 1, 10, 34, 1]", visible: true, note: "example 1" },
      { args: "[10, 10, 5]", visible: true, note: "example 2 – duplicate maximum" },
      { args: "[7, 7]", visible: true, note: "example 3 – no second" },
      { args: "[4]", note: "one element" },
      { args: "[1, 2]", note: "two elements" },
      { args: "[5, 4, 3, 2, 1]", note: "decreasing" },
      { args: "[0, 0, 1]", note: "zeros" },
      { args: "[10**9, 10**9 - 1, 10**9]", note: "big values" },
      { gen: "args = ([random.randint(0, 10**9) for _ in range(10**6)],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Sorting works, but can you do it in one pass?",
    "Track `first` and `second`. A new maximum pushes the old one down to `second`. A value strictly between them becomes the new `second`.",
    "first = second = -1\nfor x in nums:\n    if x > first: second, first = first, x\n    elif first > x > second: second = x\nreturn second",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort the distinct values and take the second from the end."],
      code: `def second_largest(nums: list[int]) -> int:
    values = sorted(set(nums))
    return values[-2] if len(values) >= 2 else -1
`,
      time: "O(n log n)",
      space: "O(n)",
    },
    {
      name: "Better",
      idea: ["Two passes: find the largest, then the largest value that's smaller than it."],
      code: `def second_largest(nums: list[int]) -> int:
    first = max(nums)
    second = -1
    for x in nums:
        if first > x > second:
            second = x
    return second
`,
      time: "O(n), two passes",
      space: "O(1)",
      why: "No sorting.",
    },
    {
      name: "Optimal",
      idea: ["One pass with two variables. When a new maximum arrives, the old maximum becomes second place.", "Using strict comparisons skips duplicates of the maximum."],
      code: `def second_largest(nums: list[int]) -> int:
    first = second = -1
    for x in nums:
        if x > first:
            second = first
            first = x
        elif first > x > second:
            second = x
    return second
`,
      time: "O(n), one pass",
      space: "O(1)",
      why: "Same complexity as two passes, but each item is read once.",
    },
  ],
  vizInput: "[12, 35, 1, 10, 34, 1]",
};

export default content;
