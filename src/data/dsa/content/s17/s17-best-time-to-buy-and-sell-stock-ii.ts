import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-best-time-to-buy-and-sell-stock-ii",
  story: "Now you can trade as often as you like, as long as you hold at most one share at a time.",
  task: [
    "You may complete **any number** of transactions, but must sell before buying again (holding at most one share). Return the maximum profit.",
  ],
  examples: [
    { input: "prices = [7, 1, 5, 3, 6, 4]", output: "7", why: "Buy 1 sell 5, buy 3 sell 6: 7." },
    { input: "prices = [1, 2, 3, 4, 5]", output: "4", why: "Rising: 4." },
    { input: "prices = [7, 6, 4, 3, 1]", output: "0", why: "Falling: 0." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ prices[i] ≤ 10⁴"],
  starter: `def max_profit_unlimited(prices: list[int]) -> int:
    # Return the best profit with unlimited transactions.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_profit_unlimited",
    complexity: "O(n)",
    reference: `def max_profit_unlimited(prices: list[int]) -> int:
    free, holding = 0, float("-inf")  # best profit with no share / with one share
    for p in prices:
        free, holding = max(free, holding + p), max(holding, free - p)
    return free
`,
    tests: [
      { args: "[7, 1, 5, 3, 6, 4]", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 4, 5]", visible: true, note: "example 2" },
      { args: "[7, 6, 4, 3, 1]", visible: true, note: "example 3" },
      { args: "[5]", note: "one day" },
      { args: "[1, 5, 1, 5, 1, 5]", note: "zigzag" },
      { args: "[2, 2, 2]", note: "flat" },
      { args: "[3, 1, 4, 1, 5, 9, 2, 6]", note: "eight days" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 days" },
    ],
  },
  hints: [
    "On each day you are either holding a share or not. What's the best profit in each case?",
    "Two states: `free` (no share) and `holding`. Today: free = max(free, holding + p); holding = max(holding, free − p). (Equivalently, add up every rise from one day to the next.)",
    "free, holding = 0, -inf\nfor p: free, holding = max(free, holding + p), max(holding, free - p)\nreturn free",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Add up every day-to-day price increase."],
      code: `def max_profit_unlimited(prices: list[int]) -> int:
    return sum(max(0, b - a) for a, b in zip(prices, prices[1:]))
`,
      time: "O(n)",
      space: "O(1)",
      why: "Very short, but it doesn't extend to the harder versions.",
    },
    {
      name: "Optimal",
      idea: ["**Two-state DP (holding / not holding).** The same framework solves the versions with limits and fees."],
      code: `def max_profit_unlimited(prices: list[int]) -> int:
    free, holding = 0, float("-inf")  # best profit with no share / with one share
    for p in prices:
        free, holding = max(free, holding + p), max(holding, free - p)
    return free
`,
      time: "O(n)",
      space: "O(1)",
      why: "States describe your position, not the history.",
    },
  ],
  vizInput: "[7, 1, 5, 3, 6, 4]",
};

export default content;
