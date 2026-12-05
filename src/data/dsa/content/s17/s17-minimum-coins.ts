import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-minimum-coins",
  story: "A vending machine wants to give change using as few coins as possible.",
  task: [
    "Return the fewest coins (any coin can be used **any number of times**) that add up to `amount`, or `-1` if it can't be made.",
  ],
  examples: [
    { input: "coins = [1, 2, 5], amount = 11", output: "3", why: "5 + 5 + 1: 3 coins." },
    { input: "coins = [2], amount = 3", output: "-1", why: "Only 2s: -1." },
    { input: "coins = [1], amount = 0", output: "0", why: "0 coins." },
  ],
  constraints: ["1 ≤ coins ≤ 12", "1 ≤ coins[i] ≤ 10⁴", "0 ≤ amount ≤ 10⁴"],
  starter: `def min_coins(coins: list[int], amount: int) -> int:
    # Return the fewest coins for amount, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_coins",
    complexity: "O(coins · amount)",
    reference: `def min_coins(coins: list[int], amount: int) -> int:
    INF = float("inf")
    fewest = [0] + [INF] * amount  # fewest[a]: coins needed for amount a
    for c in coins:
        for a in range(c, amount + 1):  # forwards: a coin can be reused
            if fewest[a - c] + 1 < fewest[a]:
                fewest[a] = fewest[a - c] + 1
    return fewest[amount] if fewest[amount] < INF else -1
`,
    tests: [
      { args: "[1, 2, 5], 11", visible: true, note: "example 1" },
      { args: "[2], 3", visible: true, note: "example 2" },
      { args: "[1], 0", visible: true, note: "example 3" },
      { args: "[9, 6, 1], 11", note: "greedy fails (9 + 1 + 1)" },
      { args: "[2, 5, 10, 1], 27", note: "27" },
      { args: "[3, 7], 5", note: "impossible" },
      { args: "[186, 419, 83, 408], 120", note: "unreachable with big coins" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(12)], 10**4)", large: true, note: "12 random coins, amount 10,000" },
      { gen: "args = ([1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000], 10**4)", large: true, note: "twelve everyday coins, amount 10,000" },
    ],
  },
  hints: [
    "Greedy (always the biggest coin) fails: with coins 9, 6, 1 and amount 11, it gives 3 coins instead of 2.",
    "`fewest[a] = 1 + min(fewest[a − c])` over coins c. Because coins can be reused, loop a **forwards** within each coin.",
    "fewest = [0] + [inf] * amount\nfor c in coins: for a from c to amount: fewest[a] = min(fewest[a], fewest[a - c] + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every combination of coin counts."],
      code: `def min_coins(coins: list[int], amount: int) -> int:
    best = float("inf")
    stack = [(0, amount, 0)]  # coin index, amount left, coins used
    while stack:
        i, left, used = stack.pop()
        if left == 0:
            best = min(best, used)
            continue
        if i == len(coins):
            continue
        for k in range(left // coins[i] + 1):
            stack.append((i + 1, left - k * coins[i], used + k))
    return best if best < float("inf") else -1
`,
      time: "exponential",
      space: "O(coins)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Unbounded DP over amounts.** Looping amounts forwards lets each coin be used again."],
      code: `def min_coins(coins: list[int], amount: int) -> int:
    INF = float("inf")
    fewest = [0] + [INF] * amount  # fewest[a]: coins needed for amount a
    for c in coins:
        for a in range(c, amount + 1):  # forwards: a coin can be reused
            if fewest[a - c] + 1 < fewest[a]:
                fewest[a] = fewest[a - c] + 1
    return fewest[amount] if fewest[amount] < INF else -1
`,
      time: "O(coins · amount)",
      space: "O(amount)",
      why: "Forwards vs backwards is the whole difference between 'unlimited' and 'once'.",
    },
  ],
  vizInput: "[1, 2, 5], 11",
};

export default content;
