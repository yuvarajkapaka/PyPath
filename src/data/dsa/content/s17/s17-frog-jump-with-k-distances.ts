import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-frog-jump-with-k-distances",
  story: "The same frog has grown stronger: now it can leap up to k stones ahead.",
  task: [
    "From stone i the frog can jump to any of i + 1 … i + k, costing `|heights[i] − heights[j]|`. Return the minimum total energy to get from stone 0 to stone n − 1.",
  ],
  examples: [
    { input: "heights = [10, 30, 40, 50, 20], k = 3", output: "30", why: "0 → 1 → 4 costs 20 + 10 = 30." },
    { input: "heights = [10, 20, 10], k = 1", output: "20", why: "Every stone: 20." },
    { input: "heights = [40, 10, 20, 70, 80, 10, 20, 70, 80, 60], k = 4", output: "40", why: "40." },
  ],
  constraints: ["1 ≤ n ≤ 10⁴", "1 ≤ k ≤ 100"],
  starter: `def frog_jump_k(heights: list[int], k: int) -> int:
    # Return the minimum energy with jumps of up to k stones.
    pass
`,
  judge: {
    mode: "exact",
    fn: "frog_jump_k",
    complexity: "O(n · k)",
    reference: `def frog_jump_k(heights: list[int], k: int) -> int:
    n = len(heights)
    dp = [0] * n
    for i in range(1, n):
        hi = heights[i]
        dp[i] = min(dp[j] + abs(hi - heights[j]) for j in range(max(0, i - k), i))
    return dp[-1]
`,
    tests: [
      { args: "[10, 30, 40, 50, 20], 3", visible: true, note: "example 1" },
      { args: "[10, 20, 10], 1", visible: true, note: "example 2" },
      { args: "[40, 10, 20, 70, 80, 10, 20, 70, 80, 60], 4", visible: true, note: "example 3" },
      { args: "[5], 3", note: "one stone" },
      { args: "[1, 100, 1], 2", note: "skip the peak" },
      { args: "[1, 2, 3, 4, 5], 10", note: "k bigger than n" },
      { args: "[3, 3, 3, 3], 1", note: "flat" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**4)], 100)", large: true, note: "10,000 stones, k = 100" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(40)], 3)", large: true, note: "40 stones (too many paths to try)" },
    ],
  },
  hints: [
    "The last jump into stone i came from one of the k stones before it.",
    "`dp[i] = min(dp[j] + |h[i] − h[j]|)` over j from i − k to i − 1. Fill left to right.",
    "dp[0] = 0\nfor i in 1..n-1: dp[i] = min(dp[j] + |h[i] - h[j]| for j in max(0, i-k)..i-1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every sequence of jumps."],
      code: `def frog_jump_k(heights: list[int], k: int) -> int:
    n = len(heights)
    best = float("inf")
    stack = [(0, 0)]
    while stack:
        i, cost = stack.pop()
        if i == n - 1:
            best = min(best, cost)
            continue
        for j in range(i + 1, min(n, i + k + 1)):
            stack.append((j, cost + abs(heights[j] - heights[i])))
    return best
`,
      time: "O(kⁿ)",
      space: "O(n · k)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Tabulation over the last k stones.**"],
      code: `def frog_jump_k(heights: list[int], k: int) -> int:
    n = len(heights)
    dp = [0] * n
    for i in range(1, n):
        hi = heights[i]
        dp[i] = min(dp[j] + abs(hi - heights[j]) for j in range(max(0, i - k), i))
    return dp[-1]
`,
      time: "O(n · k)",
      space: "O(n)",
      why: "The same idea as Frog Jump, with a wider window.",
    },
  ],
  vizInput: "[10, 30, 40, 50, 20], 3",
};

export default content;
