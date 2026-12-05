import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s04-largest-subarray-with-sum-0",
  story: "A bank statement: find the longest run of transactions that left your balance exactly where it started.",
  task: [
    "Given a list of integers `nums`, return the length of the longest contiguous subarray whose sum is `0`, or 0 if there is none.",
  ],
  examples: [
    { input: "nums = [15, -2, 2, -8, 1, 7, 10, 23]", output: "5", why: "[-2, 2, -8, 1, 7] sums to 0." },
    { input: "nums = [1, 2, 3]", output: "0", why: "No slice sums to 0." },
    { input: "nums = [0]", output: "1", why: "The single 0." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "-10³ ≤ nums[i] ≤ 10³"],
  starter: `def longest_zero_sum(nums: list[int]) -> int:
    # Return the length of the longest slice summing to 0.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_zero_sum",
    complexity: "O(n)",
    reference: `def longest_zero_sum(nums: list[int]) -> int:
    first = {0: -1}
    prefix = best = 0
    for i, x in enumerate(nums):
        prefix += x
        if prefix in first:
            best = max(best, i - first[prefix])
        else:
            first[prefix] = i
    return best
`,
    tests: [
      { args: "[15, -2, 2, -8, 1, 7, 10, 23]", visible: true, note: "example 1" },
      { args: "[1, 2, 3]", visible: true, note: "example 2 – none" },
      { args: "[0]", visible: true, note: "example 3" },
      { args: "[1, -1]", note: "the whole list" },
      { args: "[0, 0, 0]", note: "all zeros" },
      { args: "[3, -3, 3, -3, 5]", note: "repeating pattern" },
      { args: "[-5, 5, 1]", note: "at the start" },
      { gen: "args = ([random.randint(-10**3, 10**3) for _ in range(10**5)],)", large: true, note: "100,000 numbers" },
    ],
  },
  hints: [
    "If the running total is the same at two points, what do the numbers between them add up to?",
    "Two equal prefix sums mean the slice between them sums to 0. Store each prefix sum's first index (starting with `{0: -1}`) and measure the distance when it repeats.",
    "first = {0: -1}; prefix = best = 0\nfor i, x in enumerate(nums):\n    prefix += x\n    if prefix in first: best = max(best, i - first[prefix])\n    else: first[prefix] = i\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Every start, every end, with a running sum."],
      code: `def longest_zero_sum(nums: list[int]) -> int:
    best = 0
    for i in range(len(nums)):
        s = 0
        for j in range(i, len(nums)):
            s += nums[j]
            if s == 0:
                best = max(best, j - i + 1)
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Repeated prefix sums.** It's the sum-k problem with k = 0: a slice sums to zero exactly when the prefix sum before it equals the prefix sum at its end."],
      code: `def longest_zero_sum(nums: list[int]) -> int:
    first = {0: -1}
    prefix = best = 0
    for i, x in enumerate(nums):
        prefix += x
        if prefix in first:
            best = max(best, i - first[prefix])
        else:
            first[prefix] = i
    return best
`,
      time: "O(n)",
      space: "O(n)",
      why: "One pass with a dict.",
    },
  ],
  vizInput: "[15, -2, 2, -8, 1, 7]",
};

export default content;
