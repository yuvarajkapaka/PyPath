import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-fractional-knapsack",
  story: "A thief with a bag that holds W kilos, in a shop of spices that can be scooped in any amount. Grab the most valuable mix.",
  task: [
    "Item i has value `values[i]` and weight `weights[i]`. You may take **any fraction** of an item. Return the maximum total value that fits in a bag of capacity `W`.",
    "Answers within 10⁻⁶ are accepted.",
  ],
  examples: [
    { input: "values = [60, 100, 120], weights = [10, 20, 30], W = 50", output: "240.0", why: "All of items 1 and 2, plus 2/3 of item 3: 240." },
    { input: "W = 50, total weight 30", output: "160.0", why: "Everything fits: 160." },
    { input: "one item, W = 10", output: "166.66666666666666", why: "A third of it: 166.67." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "1 ≤ values, weights ≤ 10⁴", "0 ≤ W ≤ 10⁹"],
  starter: `def fractional_knapsack(values: list[int], weights: list[int], W: int) -> float:
    # Return the best total value, taking fractions of items if useful.
    pass
`,
  judge: {
    mode: "float",
    fn: "fractional_knapsack",
    complexity: "O(n log n)",
    reference: `def fractional_knapsack(values: list[int], weights: list[int], W: int) -> float:
    items = sorted(zip(values, weights), key=lambda vw: vw[0] / vw[1], reverse=True)
    total = 0.0
    for v, w in items:
        if W <= 0:
            break
        take = min(w, W)
        total += v * take / w
        W -= take
    return total
`,
    tests: [
      { args: "[60, 100, 120], [10, 20, 30], 50", visible: true, note: "example 1" },
      { args: "[60, 100], [10, 20], 50", visible: true, note: "example 2 – everything fits" },
      { args: "[500], [30], 10", visible: true, note: "example 3" },
      { args: "[10, 20], [5, 5], 0", note: "empty bag" },
      { args: "[1, 1, 1], [1, 1, 1], 2", note: "equal items" },
      { args: "[10, 40, 30, 50], [5, 4, 6, 3], 10", note: "best ratios first" },
      { args: "[5], [10], 10", note: "exact fit" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(10**5)], [random.randint(1, 10**4) for _ in range(10**5)], 10**7)", large: true, note: "100,000 items" },
    ],
  },
  hints: [
    "Since you can take fractions, which item gives the most value per kilo?",
    "Sort items by `value / weight`, highest first. Take whole items while they fit; take a fraction of the next one to fill the rest.",
    "sort by value / weight descending\nfor v, w in items:\n    take = min(w, W)\n    total += v * take / w; W -= take\n    stop when W == 0",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Repeatedly scan all items for the best remaining ratio, take as much of it as fits, and repeat."],
      code: `def fractional_knapsack(values: list[int], weights: list[int], W: int) -> float:
    left = list(range(len(values)))
    total = 0.0
    while W > 0 and left:
        best = max(left, key=lambda i: values[i] / weights[i])
        take = min(weights[best], W)
        total += values[best] * take / weights[best]
        W -= take
        left.remove(best)
    return total
`,
      time: "O(n²)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Greedy by value density.** With fractions allowed, any kilo of a lower-ratio item can be swapped for a kilo of a higher-ratio one, so the best plan fills up by ratio.", "(For the 0/1 version, where items can't be split, greedy fails. That needs DP, in Step 17.)"],
      code: `def fractional_knapsack(values: list[int], weights: list[int], W: int) -> float:
    items = sorted(zip(values, weights), key=lambda vw: vw[0] / vw[1], reverse=True)
    total = 0.0
    for v, w in items:
        if W <= 0:
            break
        take = min(w, W)
        total += v * take / w
        W -= take
    return total
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "One sort, one pass.",
    },
  ],
  vizInput: "[60, 100, 120], [10, 20, 30], 50",
};

export default content;
