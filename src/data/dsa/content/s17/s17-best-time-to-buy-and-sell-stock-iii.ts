import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-best-time-to-buy-and-sell-stock-iii",
  story: "Your broker now allows at most two trades in the whole period.",
  task: [
    "You may complete **at most two** transactions (buy then sell, not overlapping). Return the maximum profit.",
  ],
  examples: [
    { input: "prices = [3, 3, 5, 0, 0, 3, 1, 4]", output: "6", why: "Buy 0 sell 3, buy 1 sell 4: 6." },
    { input: "prices = [1, 2, 3, 4, 5]", output: "4", why: "One trade: 4." },
    { input: "prices = [7, 6, 4, 3, 1]", output: "0", why: "Falling: 0." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ prices[i] ≤ 10⁴"],
  starter: `def max_profit_two(prices: list[int]) -> int:
    # Return the best profit with at most two transactions.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_profit_two",
    complexity: "O(n)",
    reference: `def max_profit_two(prices: list[int]) -> int:
    buy1 = buy2 = float("-inf")
    sell1 = sell2 = 0
    for p in prices:
        buy1 = max(buy1, -p)  # holding the first share
        sell1 = max(sell1, buy1 + p)  # first trade done
        buy2 = max(buy2, sell1 - p)  # holding the second share
        sell2 = max(sell2, buy2 + p)  # second trade done
    return sell2
`,
    tests: [
      { args: "[3, 3, 5, 0, 0, 3, 1, 4]", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 4, 5]", visible: true, note: "example 2" },
      { args: "[7, 6, 4, 3, 1]", visible: true, note: "example 3" },
      { args: "[5]", note: "one day" },
      { args: "[1, 5, 1, 5, 1, 5]", note: "three rises, two trades" },
      { args: "[2, 1, 4, 5, 2, 9, 7]", note: "seven days" },
      { args: "[1, 4, 2, 7]", note: "one long trade or two short" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 days" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(5000)],)", large: true, note: "5,000 days" },
    ],
  },
  hints: [
    "Track your situation: before any trade, holding the first share, after the first sale, holding the second, after the second sale.",
    "Keep the best profit for each of those four stages and update them in order each day: buy1 = max(buy1, −p), sell1 = max(sell1, buy1 + p), buy2 = max(buy2, sell1 − p), sell2 = max(sell2, buy2 + p).",
    "buy1 = buy2 = -inf; sell1 = sell2 = 0\nfor p: update buy1, sell1, buy2, sell2\nreturn sell2",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For every split day, add the best single trade before it and after it."],
      code: `def max_profit_two(prices: list[int]) -> int:
    def one(arr: list[int]) -> int:
        lowest, best = float("inf"), 0
        for p in arr:
            lowest = min(lowest, p)
            best = max(best, p - lowest)
        return best

    return max(one(prices[:k]) + one(prices[k:]) for k in range(len(prices) + 1))
`,
      time: "O(n²)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Prefix and suffix arrays of the best single trade."],
      code: `def max_profit_two(prices: list[int]) -> int:
    n = len(prices)
    left = [0] * (n + 1)
    lowest = float("inf")
    for i, p in enumerate(prices):
        lowest = min(lowest, p)
        left[i + 1] = max(left[i], p - lowest)
    best, highest, right = 0, float("-inf"), 0
    for i in range(n - 1, -1, -1):
        highest = max(highest, prices[i])
        right = max(right, highest - prices[i])
        best = max(best, left[i] + right)
    return best
`,
      time: "O(n)",
      space: "O(n)",
      why: "The split idea made linear.",
    },
    {
      name: "Optimal",
      idea: ["**Four-stage DP.** Each stage builds on the one before, all in one pass."],
      code: `def max_profit_two(prices: list[int]) -> int:
    buy1 = buy2 = float("-inf")
    sell1 = sell2 = 0
    for p in prices:
        buy1 = max(buy1, -p)  # holding the first share
        sell1 = max(sell1, buy1 + p)  # first trade done
        buy2 = max(buy2, sell1 - p)  # holding the second share
        sell2 = max(sell2, buy2 + p)  # second trade done
    return sell2
`,
      time: "O(n)",
      space: "O(1)",
      why: "Extends naturally to k transactions.",
    },
  ],
  vizInput: "[3, 3, 5, 0, 0, 3, 1, 4]",
};

export default content;
