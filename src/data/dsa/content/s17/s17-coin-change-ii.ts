import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-coin-change-ii",
  story: "How many different handfuls of coins (ignoring order) make up a given amount, with an unlimited supply of each coin?",
  task: [
    "Return the number of **combinations** of coins (order doesn't matter, each coin usable any number of times) that sum to `amount`.",
  ],
  examples: [
    { input: "amount = 5, coins = [1, 2, 5]", output: "4", why: "5, 2+2+1, 2+1+1+1, 1×5: 4." },
    { input: "amount = 3, coins = [2]", output: "0", why: "Only 2s: 0." },
    { input: "amount = 0, coins = [7]", output: "1", why: "1 (no coins)." },
  ],
  constraints: ["0 ≤ amount ≤ 5000", "1 ≤ coins ≤ 300", "distinct coins"],
  starter: `def change(amount: int, coins: list[int]) -> int:
    # Count coin combinations summing to amount.
    pass
`,
  judge: {
    mode: "exact",
    fn: "change",
    complexity: "O(coins · amount)",
    reference: `def change(amount: int, coins: list[int]) -> int:
    ways = [1] + [0] * amount
    for c in coins:  # coins in the outer loop: each combination is counted once
        for a in range(c, amount + 1):
            ways[a] += ways[a - c]
    return ways[amount]
`,
    tests: [
      { args: "5, [1, 2, 5]", visible: true, note: "example 1" },
      { args: "3, [2]", visible: true, note: "example 2" },
      { args: "0, [7]", visible: true, note: "example 3" },
      { args: "10, [10]", note: "one coin" },
      { args: "10, [1, 2]", note: "1s and 2s" },
      { args: "7, [2, 4]", note: "odd with even coins" },
      { args: "12, [3, 4, 5]", note: "twelve" },
      { gen: "args = (5000, random.sample(range(1, 5001), 300))", large: true, note: "amount 5000, 300 coins" },
      { gen: "args = (300, [1, 2, 3, 5, 7])", large: true, note: "small coins, many combinations" },
    ],
  },
  hints: [
    "Counting orders (2+1 and 1+2 as different) is a different problem. How do you make sure each combination is counted once?",
    "Process coins one at a time in the **outer** loop: `ways[a] += ways[a − c]`, with a going forwards (coins reusable). Then combinations are built in coin order and never repeated.",
    "ways = [1] + [0] * amount\nfor c in coins: for a from c to amount: ways[a] += ways[a - c]\nreturn ways[amount]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every count of each coin."],
      code: `def change(amount: int, coins: list[int]) -> int:
    count = 0
    stack = [(0, amount)]
    while stack:
        i, left = stack.pop()
        if left == 0:
            count += 1
            continue
        if i == len(coins):
            continue
        for k in range(left // coins[i] + 1):
            stack.append((i + 1, left - k * coins[i]))
    return count
`,
      time: "exponential",
      space: "O(coins)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Coins outer, amounts inner (forwards).** Swapping the loops would count orderings instead."],
      code: `def change(amount: int, coins: list[int]) -> int:
    ways = [1] + [0] * amount
    for c in coins:  # coins in the outer loop: each combination is counted once
        for a in range(c, amount + 1):
            ways[a] += ways[a - c]
    return ways[amount]
`,
      time: "O(coins · amount)",
      space: "O(amount)",
      why: "Loop order decides what is being counted.",
    },
  ],
  vizInput: "5, [1, 2, 5]",
};

export default content;
