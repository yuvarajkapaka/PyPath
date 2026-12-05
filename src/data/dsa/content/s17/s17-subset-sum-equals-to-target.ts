import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-subset-sum-equals-to-target",
  story: "A cashier with a drawer of assorted notes wonders whether some of them add up to exactly the amount a customer needs.",
  task: [
    "Return `True` if some subset of `nums` (positive integers) adds up to exactly `target`.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 4], target = 4", output: "True", why: "{4} or {1, 3}: True." },
    { input: "nums = [4, 3, 2, 1], target = 11", output: "False", why: "The total is only 10: False." },
    { input: "nums = [2, 5], target = 3", output: "False", why: "Target 3: False." },
  ],
  constraints: ["1 ≤ n ≤ 1000", "1 ≤ nums[i] ≤ 1000", "1 ≤ target ≤ 1000"],
  starter: `def subset_sum(nums: list[int], target: int) -> bool:
    # Return True if a subset sums to target.
    pass
`,
  judge: {
    mode: "exact",
    fn: "subset_sum",
    complexity: "O(n · target)",
    reference: `def subset_sum(nums: list[int], target: int) -> bool:
    can = [False] * (target + 1)  # can[s]: some subset of the items so far sums to s
    can[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):  # backwards, so each item is used once
            if can[s - x]:
                can[s] = True
    return can[target]
`,
    tests: [
      { args: "[1, 2, 3, 4], 4", visible: true, note: "example 1" },
      { args: "[4, 3, 2, 1], 11", visible: true, note: "example 2" },
      { args: "[2, 5], 3", visible: true, note: "example 3" },
      { args: "[7], 7", note: "one item, exact" },
      { args: "[3, 34, 4, 12, 5, 2], 9", note: "4 + 5" },
      { args: "[3, 34, 4, 12, 5, 2], 30", note: "impossible" },
      { args: "[1, 1, 1, 1], 4", note: "every item" },
      { gen: "args = ([2 * random.randint(1, 500) for _ in range(1000)], 999)", large: true, note: "1,000 even numbers, odd target" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(1000)], 1000)", large: true, note: "1,000 random numbers" },
    ],
  },
  hints: [
    "For each item you either take it or leave it. Which sums are reachable after considering the first i items?",
    "Keep a boolean array `can[s]`. For each item x, mark `can[s] = True` whenever `can[s − x]` is True. Loop s **downwards** so the item isn't reused in the same round.",
    "can = [True] + [False] * target\nfor x: for s from target down to x: can[s] |= can[s - x]\nreturn can[target]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every subset (take or skip each item)."],
      code: `def subset_sum(nums: list[int], target: int) -> bool:
    stack = [(0, 0)]  # next index, sum so far: try every subset
    while stack:
        i, s = stack.pop()
        if s == target:
            return True
        if i == len(nums) or s > target:
            continue
        stack.append((i + 1, s))
        stack.append((i + 1, s + nums[i]))
    return False
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["2D table: dp[i][s] = some subset of the first i items sums to s."],
      code: `def subset_sum(nums: list[int], target: int) -> bool:
    n = len(nums)
    dp = [[False] * (target + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        dp[i][0] = True
    for i in range(1, n + 1):
        x = nums[i - 1]
        for s in range(1, target + 1):
            dp[i][s] = dp[i - 1][s] or (s >= x and dp[i - 1][s - x])
    return dp[n][target]
`,
      time: "O(n · target)",
      space: "O(n · target)",
      why: "The full table: easiest to read, but uses n times the memory.",
    },
    {
      name: "Optimal",
      idea: ["**1D table, filled backwards.** Going from high sums to low ones means `can[s − x]` still describes the previous items."],
      code: `def subset_sum(nums: list[int], target: int) -> bool:
    can = [False] * (target + 1)  # can[s]: some subset of the items so far sums to s
    can[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):  # backwards, so each item is used once
            if can[s - x]:
                can[s] = True
    return can[target]
`,
      time: "O(n · target)",
      space: "O(target)",
      why: "The core pattern of 0/1 knapsack.",
    },
  ],
  vizInput: "[1, 2, 3, 4], 4",
};

export default content;
