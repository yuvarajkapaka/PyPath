import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-frog-jump",
  story: "A frog hops along stones of different heights. Each hop costs energy equal to the height difference. What's the cheapest way to the last stone?",
  task: [
    "The frog starts on stone 0 and must reach stone n − 1. From stone i it can jump to i + 1 or i + 2, costing `|heights[i] − heights[j]|`. Return the minimum total energy.",
  ],
  examples: [
    { input: "heights = [10, 20, 30, 10]", output: "20", why: "0 → 1 → 3 costs 10 + 10 = 20." },
    { input: "heights = [10, 50, 10]", output: "0", why: "Jump straight from 0 to 2: 0." },
    { input: "heights = [7]", output: "0", why: "One stone: 0." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ heights[i] ≤ 10⁴"],
  starter: `def frog_jump(heights: list[int]) -> int:
    # Return the minimum energy to reach the last stone.
    pass
`,
  judge: {
    mode: "exact",
    fn: "frog_jump",
    complexity: "O(n)",
    reference: `def frog_jump(heights: list[int]) -> int:
    prev2, prev = 0, 0  # cheapest cost to reach stones i - 2 and i - 1
    for i in range(1, len(heights)):
        one = prev + abs(heights[i] - heights[i - 1])
        two = prev2 + abs(heights[i] - heights[i - 2]) if i > 1 else float("inf")
        prev2, prev = prev, min(one, two)
    return prev
`,
    tests: [
      { args: "[10, 20, 30, 10]", visible: true, note: "example 1" },
      { args: "[10, 50, 10]", visible: true, note: "example 2" },
      { args: "[7]", visible: true, note: "example 3" },
      { args: "[1, 2]", note: "two stones" },
      { args: "[30, 10, 60, 10, 60, 50]", note: "six stones" },
      { args: "[5, 5, 5, 5, 5]", note: "flat" },
      { args: "[0, 100, 0, 100, 0, 100, 0]", note: "alternating" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 random stones" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(60)],)", large: true, note: "60 stones (too many paths to try)" },
    ],
  },
  hints: [
    "Think about the **last** jump: it came from stone n − 2 or n − 3 (counting from 0).",
    "Let dp[i] be the cheapest cost to reach stone i: `dp[i] = min(dp[i − 1] + |h[i] − h[i − 1]|, dp[i − 2] + |h[i] − h[i − 2]|)`. Fill it left to right, keeping only the last two values.",
    "dp[0] = 0\ndp[i] = min(dp[i-1] + |h[i]-h[i-1]|, dp[i-2] + |h[i]-h[i-2]|)\nreturn dp[n-1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every sequence of jumps."],
      code: `def frog_jump(heights: list[int]) -> int:
    n = len(heights)
    best = float("inf")
    stack = [(0, 0)]  # try every sequence of jumps
    while stack:
        i, cost = stack.pop()
        if i == n - 1:
            best = min(best, cost)
            continue
        for j in (i + 1, i + 2):
            if j < n:
                stack.append((j, cost + abs(heights[j] - heights[i])))
    return best
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Tabulation with an array."],
      code: `def frog_jump(heights: list[int]) -> int:
    n = len(heights)
    dp = [0] * n
    for i in range(1, n):
        dp[i] = dp[i - 1] + abs(heights[i] - heights[i - 1])
        if i > 1:
            dp[i] = min(dp[i], dp[i - 2] + abs(heights[i] - heights[i - 2]))
    return dp[-1]
`,
      time: "O(n)",
      space: "O(n)",
      why: "Each stone's best cost is computed once.",
    },
    {
      name: "Optimal",
      idea: ["**Tabulation with two variables.**"],
      code: `def frog_jump(heights: list[int]) -> int:
    prev2, prev = 0, 0  # cheapest cost to reach stones i - 2 and i - 1
    for i in range(1, len(heights)):
        one = prev + abs(heights[i] - heights[i - 1])
        two = prev2 + abs(heights[i] - heights[i - 2]) if i > 1 else float("inf")
        prev2, prev = prev, min(one, two)
    return prev
`,
      time: "O(n)",
      space: "O(1)",
      why: "dp[i] only looks two stones back.",
    },
  ],
  vizInput: "[10, 20, 30, 10]",
};

export default content;
