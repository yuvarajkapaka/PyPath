import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-rod-cutting-problem",
  story: "A carpenter sells wooden rods; different lengths fetch different prices. How should a rod be cut to earn the most?",
  task: [
    "A rod has length n = `len(prices)`, and a piece of length i sells for `prices[i − 1]`. Cut it into pieces (or not at all) to maximise the total price.",
  ],
  examples: [
    { input: "prices = [1, 5, 8, 9, 10, 17, 17, 20]", output: "22", why: "2 + 6: 5 + 17 = 22." },
    { input: "prices = [3, 5, 8, 9, 10, 17, 17, 20]", output: "24", why: "Eight pieces of 1: 24." },
    { input: "prices = [4]", output: "4", why: "Length 1: 4." },
  ],
  constraints: ["1 ≤ n ≤ 1000", "1 ≤ prices[i] ≤ 10⁵"],
  starter: `def cut_rod(prices: list[int]) -> int:
    # Return the best total price for the rod.
    pass
`,
  judge: {
    mode: "exact",
    fn: "cut_rod",
    complexity: "O(n²)",
    reference: `def cut_rod(prices: list[int]) -> int:
    n = len(prices)
    best = [0] * (n + 1)  # best[L]: top price for a rod of length L
    for L in range(1, n + 1):
        best[L] = max(prices[p - 1] + best[L - p] for p in range(1, L + 1))  # first piece of length p
    return best[n]
`,
    tests: [
      { args: "[1, 5, 8, 9, 10, 17, 17, 20]", visible: true, note: "example 1" },
      { args: "[3, 5, 8, 9, 10, 17, 17, 20]", visible: true, note: "example 2" },
      { args: "[4]", visible: true, note: "example 3" },
      { args: "[1, 10]", note: "keep it whole" },
      { args: "[5, 1]", note: "cut it in two" },
      { args: "[2, 5, 7, 8]", note: "length 4" },
      { args: "[1, 1, 1, 100]", note: "the whole rod is precious" },
      { gen: "args = ([random.randint(1, 10**5) for _ in range(1000)],)", large: true, note: "length 1000" },
      { gen: "args = ([random.randint(1, 100) for _ in range(22)],)", large: true, note: "length 22 (too many cuttings)" },
    ],
  },
  hints: [
    "It's an unbounded knapsack: piece lengths are items (usable many times), the rod length is the capacity.",
    "`best[L] = max(prices[p − 1] + best[L − p])` over first-piece lengths p = 1 … L.",
    "best[0] = 0\nfor L in 1..n: best[L] = max(prices[p-1] + best[L-p] for p in 1..L)\nreturn best[n]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every way to cut the rod."],
      code: `def cut_rod(prices: list[int]) -> int:
    best = 0
    stack = [(len(prices), 0)]  # length left, money so far
    while stack:
        left, money = stack.pop()
        if left == 0:
            best = max(best, money)
            continue
        for p in range(1, left + 1):
            stack.append((left - p, money + prices[p - 1]))
    return best
`,
      time: "O(2ⁿ)",
      space: "O(n²)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**DP over rod lengths (an unbounded knapsack).**"],
      code: `def cut_rod(prices: list[int]) -> int:
    n = len(prices)
    best = [0] * (n + 1)  # best[L]: top price for a rod of length L
    for L in range(1, n + 1):
        best[L] = max(prices[p - 1] + best[L - p] for p in range(1, L + 1))  # first piece of length p
    return best[n]
`,
      time: "O(n²)",
      space: "O(n)",
      why: "A classic in a new story.",
    },
  ],
  vizInput: "[1, 5, 8, 9, 10, 17, 17, 20]",
};

export default content;
