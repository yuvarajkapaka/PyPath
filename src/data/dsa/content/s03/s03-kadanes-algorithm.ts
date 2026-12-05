import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-kadanes-algorithm",
  story: "A trader looks back at daily profit and loss and asks: which run of consecutive days earned the most?",
  task: [
    "Given a non-empty list of integers `nums`, return the largest sum of any **contiguous, non-empty** subarray.",
  ],
  examples: [
    { input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]", output: "6", why: "[4, -1, 2, 1] sums to 6." },
    { input: "nums = [-3, -1, -2]", output: "-1", why: "All negative: the best is the single -1." },
    { input: "nums = [5, 4, -1, 7, 8]", output: "23", why: "Take everything: 23." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "-10⁴ ≤ nums[i] ≤ 10⁴"],
  starter: `def max_subarray_sum(nums: list[int]) -> int:
    # Return the biggest sum of a contiguous, non-empty slice.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_subarray_sum",
    complexity: "O(n)",
    reference: `def max_subarray_sum(nums: list[int]) -> int:
    best = current = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best
`,
    tests: [
      { args: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]", visible: true, note: "example 1" },
      { args: "[-3, -1, -2]", visible: true, note: "example 2 – all negative" },
      { args: "[5, 4, -1, 7, 8]", visible: true, note: "example 3 – take all" },
      { args: "[7]", note: "one number" },
      { args: "[-5]", note: "one negative" },
      { args: "[0, 0, 0]", note: "zeros" },
      { args: "[2, -10, 3]", note: "a big dip in between" },
      { args: "[1, 2, -1, 3, -10, 4, 4]", note: "best at the end" },
      { gen: "args = ([random.randint(-10**4, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 numbers" },
      { gen: "args = ([random.randint(-10**4, 10**4) for _ in range(10**6)],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "At each position, the best subarray *ending here* either extends the previous one or starts fresh.",
    "`current = max(x, current + x)`: if the running sum so far would only drag `x` down, drop it. Track the best `current` ever seen.",
    "best = current = nums[0]\nfor x in nums[1:]:\n    current = max(x, current + x)\n    best = max(best, current)\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every start, extending the end one step at a time with a running sum."],
      code: `def max_subarray_sum(nums: list[int]) -> int:
    best = nums[0]
    for i in range(len(nums)):
        s = 0
        for j in range(i, len(nums)):
            s += nums[j]
            best = max(best, s)
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Kadane's algorithm.** Keep the best sum of a subarray ending at the current position. A negative running sum can't help anything after it, so drop it and restart from `x`.", "To return the subarray too, remember where `current` last restarted."],
      code: `def max_subarray_sum(nums: list[int]) -> int:
    best = current = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass. It's also a first taste of dynamic programming.",
    },
  ],
  vizInput: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
};

export default content;
