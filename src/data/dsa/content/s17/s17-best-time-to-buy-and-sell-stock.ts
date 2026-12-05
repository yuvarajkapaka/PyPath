import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-best-time-to-buy-and-sell-stock",
  story: "Looking back at a stock chart: if you had bought once and sold once, what's the most you could have made?",
  task: [
    "`prices[i]` is the price on day i. Choose one day to buy and a **later** day to sell. Return the maximum profit, or 0 if no profit is possible.",
  ],
  examples: [
    { input: "prices = [7, 1, 5, 3, 6, 4]", output: "5", why: "Buy at 1, sell at 6: 5." },
    { input: "prices = [7, 6, 4, 3, 1]", output: "0", why: "Falling prices: 0." },
    { input: "prices = [2, 4, 1]", output: "2", why: "3 days: 2." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ prices[i] ≤ 10⁴"],
  starter: `def max_profit(prices: list[int]) -> int:
    # Return the best single buy-then-sell profit.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_profit",
    complexity: "O(n)",
    reference: `def max_profit(prices: list[int]) -> int:
    lowest = float("inf")
    best = 0
    for p in prices:
        lowest = min(lowest, p)  # the cheapest day to have bought so far
        best = max(best, p - lowest)
    return best
`,
    tests: [
      { args: "[7, 1, 5, 3, 6, 4]", visible: true, note: "example 1" },
      { args: "[7, 6, 4, 3, 1]", visible: true, note: "example 2" },
      { args: "[2, 4, 1]", visible: true, note: "example 3" },
      { args: "[5]", note: "one day" },
      { args: "[1, 2]", note: "two days" },
      { args: "[3, 3, 3]", note: "flat" },
      { args: "[2, 10, 1, 4]", note: "the low comes after the high" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 days" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "falling for 100,000 days" },
    ],
  },
  hints: [
    "For each day as the selling day, what's the best day to have bought?",
    "Track the lowest price seen so far; the best profit selling today is today's price minus it.",
    "lowest = inf; best = 0\nfor p: lowest = min(lowest, p); best = max(best, p - lowest)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every pair of buy and sell days."],
      code: `def max_profit(prices: list[int]) -> int:
    best = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            best = max(best, prices[j] - prices[i])
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Running minimum.** A one-state DP: the best buy price up to each day."],
      code: `def max_profit(prices: list[int]) -> int:
    lowest = float("inf")
    best = 0
    for p in prices:
        lowest = min(lowest, p)  # the cheapest day to have bought so far
        best = max(best, p - lowest)
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "Remember the past instead of re-scanning it.",
    },
  ],
  vizInput: "[7, 1, 5, 3, 6, 4]",
};

export default content;
