import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-best-time-to-buy-and-sell-stock-with-transaction-fees",
  story: "Unlimited trading again, but your broker charges a fee on every completed trade.",
  task: [
    "You may trade as often as you like (holding at most one share), but each completed transaction costs `fee`. Return the maximum profit.",
  ],
  examples: [
    { input: "prices = [1, 3, 2, 8, 4, 9], fee = 2", output: "8", why: "Buy 1 sell 8, buy 4 sell 9: 7 + 5 − 4 = 8." },
    { input: "prices = [1, 3, 7, 5, 10, 3], fee = 3", output: "6", why: "6." },
    { input: "prices = [5, 4, 3], fee = 1", output: "0", why: "Falling: 0." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ prices[i], fee ≤ 10⁴"],
  starter: `def max_profit_fee(prices: list[int], fee: int) -> int:
    # Return the best profit when each trade costs fee.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_profit_fee",
    complexity: "O(n)",
    reference: `def max_profit_fee(prices: list[int], fee: int) -> int:
    free, holding = 0, float("-inf")
    for p in prices:
        free, holding = max(free, holding + p - fee), max(holding, free - p)  # pay the fee when selling
    return free
`,
    tests: [
      { args: "[1, 3, 2, 8, 4, 9], 2", visible: true, note: "example 1" },
      { args: "[1, 3, 7, 5, 10, 3], 3", visible: true, note: "example 2" },
      { args: "[5, 4, 3], 1", visible: true, note: "example 3" },
      { args: "[5], 0", note: "one day" },
      { args: "[1, 2, 3], 0", note: "no fee" },
      { args: "[1, 2, 1, 2], 1", note: "the fee eats each small rise" },
      { args: "[1, 10], 10", note: "the fee eats the whole gain" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)], 50)", large: true, note: "100,000 days, fee 50" },
    ],
  },
  hints: [
    "Use the two states from Stock II: holding a share, or not.",
    "Subtract the fee whenever you sell: free = max(free, holding + p − fee); holding = max(holding, free − p).",
    "free, holding = 0, -inf\nfor p: free, holding = max(free, holding + p - fee), max(holding, free - p)\nreturn free",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Two-state DP with the fee on each sale.**"],
      code: `def max_profit_fee(prices: list[int], fee: int) -> int:
    free, holding = 0, float("-inf")
    for p in prices:
        free, holding = max(free, holding + p - fee), max(holding, free - p)  # pay the fee when selling
    return free
`,
      time: "O(n)",
      space: "O(1)",
      why: "The Stock II framework absorbs the fee with one change.",
    },
  ],
  vizInput: "[1, 3, 2, 8, 4, 9], 2",
};

export default content;
