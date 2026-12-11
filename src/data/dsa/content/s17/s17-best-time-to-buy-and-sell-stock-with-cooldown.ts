import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-best-time-to-buy-and-sell-stock-with-cooldown",
  story: "Trading a stock with one rule from your broker: after you sell, you must sit out the next day.",
  task: [
    "`prices[i]` is the price on day i. Buy and sell as many times as you like, holding at most one share, but after a sale you can't buy on the **next** day. Return the most profit you can make.",
  ],
  examples: [
    { input: "prices = [1, 2, 3, 0, 2]", output: "3", why: "Buy 1, sell 2, cool down, buy 0, sell 2: profit 3." },
    { input: "prices = [1]", output: "0", why: "One day: no trade." },
    { input: "prices = [5, 4, 3]", output: "0", why: "Prices only fall: don't trade." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ prices[i] ≤ 10⁴"],
  starter: `def max_profit(prices: list[int]) -> int:
    # Return the best profit with a one-day cooldown after each sale.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_profit",
    complexity: "O(n)",
    reference: `def max_profit(prices: list[int]) -> int:
    hold = float("-inf")  # best profit while holding a share
    sold = 0              # best profit on a day we just sold (cooldown tomorrow)
    rest = 0              # best profit while free to buy
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)
`,
    tests: [
      { args: "[1, 2, 3, 0, 2]", visible: true, note: "example 1" },
      { args: "[1]", visible: true, note: "example 2 – one day" },
      { args: "[5, 4, 3]", visible: true, note: "example 3 – falling" },
      { args: "[1, 2]", note: "one trade" },
      { args: "[1, 5, 1, 5]", note: "the cooldown blocks the second buy" },
      { args: "[1, 3, 1, 3, 1, 3]", note: "alternating" },
      { args: "[2, 1, 4]", note: "buy low later" },
      { args: "[6, 1, 3, 2, 4, 7]", note: "one long trade beats two" },
      { args: "[0, 0, 0]", note: "flat" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 random prices" },
      { gen: "args = (list(range(10**5)),)", large: true, note: "100,000 rising prices" },
      { gen: "args = ([random.randint(0, 100) for _ in range(800)],)", large: true, note: "800 random prices" },
    ],
  },
  hints: [
    "On each day you're in one of three states. What are they, and how do you move between them?",
    "States: **holding** a share, **just sold** (cooldown tomorrow), or **resting** (free to buy). Today's best for each comes from yesterday's: hold = max(hold, rest − price), sold = hold + price, rest = max(rest, sold).",
    "hold, sold, rest = -inf, 0, 0\nfor p in prices:\n    hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)\nreturn max(sold, rest)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursion: on each day, if holding, sell (and skip a day) or wait; if not, buy or wait."],
      code: `def max_profit(prices: list[int]) -> int:
    def go(i: int, holding: bool) -> int:
        if i >= len(prices):
            return 0
        wait = go(i + 1, holding)
        if holding:
            return max(wait, prices[i] + go(i + 2, False))
        return max(wait, -prices[i] + go(i + 1, True))

    return go(0, False)
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      why: "Every day branches in two.",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["**Memoised recursion** on (day, holding): only 2n different states."],
      code: `def max_profit(prices: list[int]) -> int:
    n = len(prices)
    # bottom-up version of the memoised recursion: ahead[d][h]
    nxt = [0, 0]   # day i + 1
    nxt2 = [0, 0]  # day i + 2
    for i in range(n - 1, -1, -1):
        cur = [max(nxt[0], -prices[i] + nxt[1]), max(nxt[1], prices[i] + nxt2[0])]
        nxt2, nxt = nxt, cur
    return nxt[0]
`,
      time: "O(n)",
      space: "O(1)",
      why: "The table only needs the next two days.",
    },
    {
      name: "Optimal",
      idea: ["**Three-state machine.** Hold, just sold, rest: three numbers updated once per day."],
      code: `def max_profit(prices: list[int]) -> int:
    hold = float("-inf")  # best profit while holding a share
    sold = 0              # best profit on a day we just sold (cooldown tomorrow)
    rest = 0              # best profit while free to buy
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)
`,
      time: "O(n)",
      space: "O(1)",
      why: "The state picture makes every stock variant easy to adapt.",
    },
  ],
  vizInput: "[1, 2, 3, 0, 2]",
};

export default content;
