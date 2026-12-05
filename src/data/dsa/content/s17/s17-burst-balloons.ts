import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-burst-balloons",
  story: "A carnival game: bursting a balloon pays the product of its number and its two current neighbours' numbers. Choose the order to win the most.",
  task: [
    "Bursting balloon i pays `nums[left] · nums[i] · nums[right]`, where left and right are its current neighbours (a missing neighbour counts as 1). Return the most coins you can collect by bursting all of them.",
  ],
  examples: [
    { input: "nums = [3, 1, 5, 8]", output: "167", why: "Burst 1, 5, 3, 8: 15 + 120 + 24 + 8 = 167." },
    { input: "nums = [1, 5]", output: "10", why: "2 balloons: 10." },
    { input: "nums = [7]", output: "7", why: "One balloon: 7." },
  ],
  constraints: ["1 ≤ n ≤ 100", "0 ≤ nums[i] ≤ 100"],
  starter: `def max_coins(nums: list[int]) -> int:
    # Return the most coins from bursting every balloon.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_coins",
    complexity: "O(n³)",
    reference: `def max_coins(nums: list[int]) -> int:
    vals = [1] + nums + [1]
    n = len(vals)
    best = [[0] * n for _ in range(n)]  # best[l][r]: bursting everything strictly between l and r
    for gap in range(2, n):
        for l in range(n - gap):
            r = l + gap
            edge = vals[l] * vals[r]
            best[l][r] = max(best[l][k] + best[k][r] + edge * vals[k] for k in range(l + 1, r))  # k is burst last
    return best[0][n - 1]
`,
    tests: [
      { args: "[3, 1, 5, 8]", visible: true, note: "example 1" },
      { args: "[1, 5]", visible: true, note: "example 2" },
      { args: "[7]", visible: true, note: "example 3" },
      { args: "[0, 0]", note: "zeros" },
      { args: "[2, 3]", note: "two balloons" },
      { args: "[1, 1, 1, 1]", note: "all ones" },
      { args: "[9, 76, 64, 21]", note: "four" },
      { gen: "args = ([random.randint(0, 100) for _ in range(100)],)", large: true, note: "100 balloons" },
      { gen: "args = ([random.randint(0, 100) for _ in range(10)],)", large: true, note: "10 balloons (too many orders)" },
    ],
  },
  hints: [
    "Choosing which balloon to burst **first** leaves two halves that still affect each other. What if you choose which one bursts **last**?",
    "If k is the last balloon burst between walls l and r, its neighbours at that moment are exactly l and r, and the two sides are independent. `best[l][r] = max(best[l][k] + best[k][r] + v[l] · v[k] · v[r])`, with 1s added at both ends.",
    "vals = [1] + nums + [1]\nfor gap 2..: best[l][r] = max(best[l][k] + best[k][r] + vals[l]*vals[k]*vals[r])\nreturn best[0][n-1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every bursting order."],
      code: `def max_coins(nums: list[int]) -> int:
    best = 0
    stack = [(tuple(nums), 0)]
    while stack:
        left, coins = stack.pop()
        if not left:
            best = max(best, coins)
            continue
        for i in range(len(left)):
            l = left[i - 1] if i > 0 else 1
            r = left[i + 1] if i + 1 < len(left) else 1
            stack.append((left[:i] + left[i + 1:], coins + l * left[i] * r))
    return best
`,
      time: "O(n!)",
      space: "O(n²)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Interval DP on the balloon burst last.** Thinking backwards makes the subproblems independent."],
      code: `def max_coins(nums: list[int]) -> int:
    vals = [1] + nums + [1]
    n = len(vals)
    best = [[0] * n for _ in range(n)]  # best[l][r]: bursting everything strictly between l and r
    for gap in range(2, n):
        for l in range(n - gap):
            r = l + gap
            edge = vals[l] * vals[r]
            best[l][r] = max(best[l][k] + best[k][r] + edge * vals[k] for k in range(l + 1, r))  # k is burst last
    return best[0][n - 1]
`,
      time: "O(n³)",
      space: "O(n²)",
      why: "When 'first' couples the subproblems, try 'last'.",
    },
  ],
  vizInput: "[3, 1, 5, 8]",
};

export default content;
