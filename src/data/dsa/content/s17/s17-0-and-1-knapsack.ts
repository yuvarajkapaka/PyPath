import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-0-and-1-knapsack",
  story: "A hiker packing a rucksack with a weight limit: each item has a weight and a value, and you can take each item at most once.",
  task: [
    "Item i has weight `weights[i]` and value `values[i]`. Return the maximum total value of items whose total weight is at most `capacity`, using each item **at most once**.",
  ],
  examples: [
    { input: "weights = [1, 2, 4, 5], values = [5, 4, 8, 6], capacity = 5", output: "13", why: "Items 0 and 2 weigh 5, worth 13." },
    { input: "weights = [3], values = [10], capacity = 2", output: "0", why: "Too heavy: 0." },
    { input: "weights = [1, 1, 1], values = [10, 20, 30], capacity = 2", output: "50", why: "20 + 30 = 50." },
  ],
  constraints: ["1 ≤ n ≤ 100", "1 ≤ weights[i] ≤ 1000", "0 ≤ values[i] ≤ 10⁴", "0 ≤ capacity ≤ 1000"],
  starter: `def knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    # Return the best value within the capacity (each item once).
    pass
`,
  judge: {
    mode: "exact",
    fn: "knapsack",
    complexity: "O(n · capacity)",
    reference: `def knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    best = [0] * (capacity + 1)  # best[c]: top value with weight at most c
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):  # backwards: each item once
            best[c] = max(best[c], best[c - w] + v)
    return best[capacity]
`,
    tests: [
      { args: "[1, 2, 4, 5], [5, 4, 8, 6], 5", visible: true, note: "example 1" },
      { args: "[3], [10], 2", visible: true, note: "example 2" },
      { args: "[1, 1, 1], [10, 20, 30], 2", visible: true, note: "example 3" },
      { args: "[5, 4, 6, 3], [10, 40, 30, 50], 10", note: "capacity 10" },
      { args: "[2, 3], [1, 1], 0", note: "capacity 0" },
      { args: "[4, 5, 1], [1, 2, 3], 4", note: "the light item" },
      { args: "[2, 2, 2], [3, 3, 3], 6", note: "everything fits" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(100)], [random.randint(0, 10**4) for _ in range(100)], 1000)", large: true, note: "100 items, capacity 1000" },
      { gen: "args = ([random.randint(1, 50) for _ in range(40)], [random.randint(0, 10**4) for _ in range(40)], 1000)", large: true, note: "40 light items (too many subsets)" },
    ],
  },
  hints: [
    "Take-or-skip again, but now you maximise value under a weight limit.",
    "`best[c]` = top value with total weight ≤ c. For each item, update `best[c] = max(best[c], best[c − w] + v)` with c going **downwards**.",
    "best = [0] * (capacity + 1)\nfor (w, v): for c from capacity down to w: best[c] = max(best[c], best[c - w] + v)\nreturn best[capacity]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every subset of items."],
      code: `def knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    best = 0
    stack = [(0, 0, 0)]  # index, weight, value
    while stack:
        i, w, v = stack.pop()
        if i == len(weights):
            best = max(best, v)
            continue
        stack.append((i + 1, w, v))
        if w + weights[i] <= capacity:
            stack.append((i + 1, w + weights[i], v + values[i]))
    return best
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["2D table dp[i][c]."],
      code: `def knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        w, v = weights[i - 1], values[i - 1]
        for c in range(capacity + 1):
            dp[i][c] = dp[i - 1][c]
            if c >= w:
                dp[i][c] = max(dp[i][c], dp[i - 1][c - w] + v)
    return dp[n][capacity]
`,
      time: "O(n · capacity)",
      space: "O(n · capacity)",
      why: "Clear, and lets you trace back which items were chosen.",
    },
    {
      name: "Optimal",
      idea: ["**1D table, capacity loop going backwards.**"],
      code: `def knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    best = [0] * (capacity + 1)  # best[c]: top value with weight at most c
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):  # backwards: each item once
            best[c] = max(best[c], best[c - w] + v)
    return best[capacity]
`,
      time: "O(n · capacity)",
      space: "O(capacity)",
      why: "The template for every 'each item at most once' DP.",
    },
  ],
  vizInput: "[1, 2, 4, 5], [5, 4, 8, 6], 5",
};

export default content;
