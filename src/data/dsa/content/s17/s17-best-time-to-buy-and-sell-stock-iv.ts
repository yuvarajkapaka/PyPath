import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-best-time-to-buy-and-sell-stock-iv",
  story: "Your broker's limit is now any number k of trades you choose.",
  task: [
    "You may complete **at most `k`** transactions. Return the maximum profit.",
  ],
  examples: [
    { input: "k = 2, prices = [2, 4, 1]", output: "2", why: "One trade: 2." },
    { input: "k = 2, prices = [3, 2, 6, 5, 0, 3]", output: "7", why: "4 + 3 = 7." },
    { input: "k = 1, prices = [5, 1, 9, 2, 8]", output: "8", why: "8." },
  ],
  constraints: ["1 ≤ k ≤ 100", "1 ≤ n ≤ 1000"],
  starter: `def max_profit_k(k: int, prices: list[int]) -> int:
    # Return the best profit with at most k transactions.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_profit_k",
    complexity: "O(n · k)",
    reference: `def max_profit_k(k: int, prices: list[int]) -> int:
    buy = [float("-inf")] * (k + 1)  # buy[j]: holding the share of trade j
    sell = [0] * (k + 1)  # sell[j]: j trades done
    for p in prices:
        for j in range(1, k + 1):
            buy[j] = max(buy[j], sell[j - 1] - p)
            sell[j] = max(sell[j], buy[j] + p)
    return sell[k]
`,
    tests: [
      { args: "2, [2, 4, 1]", visible: true, note: "example 1" },
      { args: "2, [3, 2, 6, 5, 0, 3]", visible: true, note: "example 2" },
      { args: "1, [5, 1, 9, 2, 8]", visible: true, note: "example 3" },
      { args: "3, [1]", note: "one day" },
      { args: "3, [1, 5, 1, 5, 1, 5]", note: "three trades" },
      { args: "100, [1, 2, 1, 2]", note: "k far above what's useful" },
      { args: "2, [9, 8, 7]", note: "falling" },
      { gen: "args = (100, [random.randint(0, 1000) for _ in range(1000)])", large: true, note: "k = 100, 1,000 days" },
      { gen: "args = (5, [random.randint(0, 1000) for _ in range(1000)])", large: true, note: "k = 5, 1,000 days" },
    ],
  },
  hints: [
    "Generalise the four stages of Stock III to 2k stages.",
    "Keep `buy[j]` and `sell[j]` for j = 1 … k; each day update them in increasing j: buy[j] = max(buy[j], sell[j − 1] − p), sell[j] = max(sell[j], buy[j] + p).",
    "buy = [-inf] * (k+1); sell = [0] * (k+1)\nfor p: for j in 1..k: update buy[j], sell[j]\nreturn sell[k]",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**DP over (transactions used, holding or not).** It's Stock III with arrays instead of four variables. (When k ≥ n / 2 the limit no longer matters and Stock II's answer applies.)"],
      code: `def max_profit_k(k: int, prices: list[int]) -> int:
    buy = [float("-inf")] * (k + 1)  # buy[j]: holding the share of trade j
    sell = [0] * (k + 1)  # sell[j]: j trades done
    for p in prices:
        for j in range(1, k + 1):
            buy[j] = max(buy[j], sell[j - 1] - p)
            sell[j] = max(sell[j], buy[j] + p)
    return sell[k]
`,
      time: "O(n · k)",
      space: "O(k)",
      why: "One framework, every limit.",
    },
  ],
  vizInput: "2, [3, 2, 6, 5, 0, 3]",
};

export default content;
