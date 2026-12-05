import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-maximum-sum-of-non-adjacent-elements",
  story: "Picking seats for a concert: each seat has a 'view score', but you won't sit next to another member of your group. Maximise the total score.",
  task: [
    "Return the maximum sum of elements of `nums` you can pick so that **no two picked elements are adjacent**. Values are non-negative; picking nothing gives 0.",
  ],
  examples: [
    { input: "nums = [2, 1, 4, 9]", output: "11", why: "2 + 9 = 11." },
    { input: "nums = [1, 2, 3, 1]", output: "4", why: "1 + 3 = 4." },
    { input: "nums = [5]", output: "5", why: "One value: 5." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ nums[i] ≤ 10⁴"],
  starter: `def max_non_adjacent(nums: list[int]) -> int:
    # Return the best sum with no two adjacent picks.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_non_adjacent",
    complexity: "O(n)",
    reference: `def max_non_adjacent(nums: list[int]) -> int:
    take_prev, best = 0, 0  # best sum up to i - 2, and up to i - 1
    for x in nums:
        take_prev, best = best, max(best, take_prev + x)
    return best
`,
    tests: [
      { args: "[2, 1, 4, 9]", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 1]", visible: true, note: "example 2" },
      { args: "[5]", visible: true, note: "example 3" },
      { args: "[0, 0, 0]", note: "all zero" },
      { args: "[2, 7, 9, 3, 1]", note: "five values" },
      { args: "[5, 1, 1, 5]", note: "both ends" },
      { args: "[10, 1]", note: "two values" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 values" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(45)],)", large: true, note: "45 values (too many subsets)" },
    ],
  },
  hints: [
    "For the last element: either you pick it (then you can't pick the one before) or you don't.",
    "`dp[i] = max(dp[i − 1], dp[i − 2] + nums[i])`. Keep the last two values.",
    "prev2, prev = 0, 0\nfor x: prev2, prev = prev, max(prev, prev2 + x)\nreturn prev",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every pick/skip choice."],
      code: `def max_non_adjacent(nums: list[int]) -> int:
    best = 0
    stack = [(0, 0)]  # next index allowed, sum so far
    while stack:
        i, s = stack.pop()
        if i >= len(nums):
            best = max(best, s)
            continue
        stack.append((i + 1, s))  # skip nums[i]
        stack.append((i + 2, s + nums[i]))  # take nums[i]
    return best
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Pick-or-skip DP with two variables.**"],
      code: `def max_non_adjacent(nums: list[int]) -> int:
    take_prev, best = 0, 0  # best sum up to i - 2, and up to i - 1
    for x in nums:
        take_prev, best = best, max(best, take_prev + x)
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "The classic 1D DP.",
    },
  ],
  vizInput: "[2, 1, 4, 9]",
};

export default content;
