import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-unbounded-knapsack",
  story: "A trader filling a cart from a warehouse with unlimited stock of each product, under a weight limit.",
  task: [
    "Item i has weight `weights[i]` and value `values[i]`, with **unlimited** copies. Return the maximum value with total weight at most `capacity`.",
  ],
  examples: [
    { input: "weights = [2, 4, 6], values = [5, 11, 13], capacity = 10", output: "27", why: "Two of item 1 and one of item 0: 27." },
    { input: "weights = [1, 3, 4, 5], values = [10, 40, 50, 70], capacity = 8", output: "110", why: "Capacity 8: 110." },
    { input: "weights = [5], values = [10], capacity = 4", output: "0", why: "Nothing fits: 0." },
  ],
  constraints: ["1 ≤ n ≤ 100", "1 ≤ weights[i] ≤ 1000", "0 ≤ values[i] ≤ 10⁴", "0 ≤ capacity ≤ 1000"],
  starter: `def unbounded_knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    # Return the best value with unlimited copies of each item.
    pass
`,
  judge: {
    mode: "exact",
    fn: "unbounded_knapsack",
    complexity: "O(n · capacity)",
    reference: `def unbounded_knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    best = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(w, capacity + 1):  # forwards: an item may be taken again
            best[c] = max(best[c], best[c - w] + v)
    return best[capacity]
`,
    tests: [
      { args: "[2, 4, 6], [5, 11, 13], 10", visible: true, note: "example 1" },
      { args: "[1, 3, 4, 5], [10, 40, 50, 70], 8", visible: true, note: "example 2" },
      { args: "[5], [10], 4", visible: true, note: "example 3" },
      { args: "[1], [1], 0", note: "capacity 0" },
      { args: "[3], [5], 10", note: "three copies" },
      { args: "[1, 50], [1, 30], 100", note: "the heavy item is a better deal" },
      { args: "[2, 3], [3, 5], 7", note: "a mix" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(100)], [random.randint(0, 10**4) for _ in range(100)], 1000)", large: true, note: "100 items, capacity 1000" },
      { gen: "args = ([random.randint(5, 20) for _ in range(8)], [random.randint(0, 100) for _ in range(8)], 200)", large: true, note: "8 light items (many combinations)" },
    ],
  },
  hints: [
    "Exactly like 0/1 knapsack, except an item can be chosen again.",
    "Use the same 1D array, but loop capacity **forwards**, so `best[c − w]` may already include this item.",
    "best = [0] * (capacity + 1)\nfor (w, v): for c from w to capacity: best[c] = max(best[c], best[c - w] + v)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every number of copies of each item."],
      code: `def unbounded_knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    best = 0
    stack = [(0, capacity, 0)]
    while stack:
        i, left, val = stack.pop()
        if i == len(weights):
            best = max(best, val)
            continue
        for k in range(left // weights[i] + 1):
            stack.append((i + 1, left - k * weights[i], val + k * values[i]))
    return best
`,
      time: "exponential",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**1D table, capacity loop forwards.**"],
      code: `def unbounded_knapsack(weights: list[int], values: list[int], capacity: int) -> int:
    best = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(w, capacity + 1):  # forwards: an item may be taken again
            best[c] = max(best[c], best[c - w] + v)
    return best[capacity]
`,
      time: "O(n · capacity)",
      space: "O(capacity)",
      why: "One loop direction separates the two knapsacks.",
    },
  ],
  vizInput: "[2, 4, 6], [5, 11, 13], 10",
};

export default content;
