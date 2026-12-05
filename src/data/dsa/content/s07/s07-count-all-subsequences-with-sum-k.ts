import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-count-all-subsequences-with-sum-k",
  story: "How many different handfuls of coins pay exactly the price? (Coins are distinguishable, even if equal in value.)",
  task: [
    "Given a list of positive integers `nums` and a target `k`, return the **number** of subsequences that sum to `k`, modulo 10⁹ + 7. Items at different positions count as different even if equal.",
  ],
  examples: [
    { input: "nums = [1, 2, 3], k = 3", output: "2", why: "[1, 2] and [3]: 2." },
    { input: "nums = [1, 1, 1], k = 2", output: "3", why: "Three ways to choose two of the 1s." },
    { input: "nums = [4, 5], k = 3", output: "0", why: "None." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 100", "1 ≤ nums[i] ≤ 1000", "1 ≤ k ≤ 10⁴"],
  starter: `def count_subsequences_sum(nums: list[int], k: int) -> int:
    # Count selections that sum to k, modulo 1_000_000_007.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_subsequences_sum",
    complexity: "O(n · k)",
    reference: `def count_subsequences_sum(nums: list[int], k: int) -> int:
    MOD = 1_000_000_007
    ways = [0] * (k + 1)
    ways[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            ways[s] = (ways[s] + ways[s - x]) % MOD
    return ways[k]
`,
    tests: [
      { args: "[1, 2, 3], 3", visible: true, note: "example 1" },
      { args: "[1, 1, 1], 2", visible: true, note: "example 2 – equal values" },
      { args: "[4, 5], 3", visible: true, note: "example 3 – none" },
      { args: "[5], 5", note: "one item" },
      { args: "[2, 3, 5, 6, 8, 10], 10", note: "several ways" },
      { args: "[1, 2, 1], 2", note: "two kinds of answer" },
      { args: "[1] * 20, 10", note: "choose 10 of 20 ones" },
      { args: "[1] * 100, 50", large: true, note: "choose 50 of 100: needs the modulo" },
      { gen: "args = ([random.randint(1, 100) for _ in range(100)], 2500)", large: true, note: "100 numbers" },
    ],
  },
  hints: [
    "Counting is like checking existence, but you add up the ways instead of OR-ing them.",
    "`ways[s]` = number of selections (from the items so far) summing to s. Each new item x adds `ways[s - x]` to `ways[s]`. Loop s **downwards** so x isn't used twice.",
    "ways = [1] + [0] * k\nfor x in nums:\n    for s from k down to x:\n        ways[s] = (ways[s] + ways[s - x]) % MOD\nreturn ways[k]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Take-or-skip recursion that counts the leaves with sum k."],
      code: `def count_subsequences_sum(nums: list[int], k: int) -> int:
    def go(i: int, left: int) -> int:
        if left < 0:
            return 0
        if i == len(nums):
            return 1 if left == 0 else 0
        return go(i + 1, left - nums[i]) + go(i + 1, left)

    return go(0, k) % 1_000_000_007
`,
      time: "O(2ⁿ)",
      space: "O(n) depth",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Counting DP (0/1 knapsack).** Selections with the same running sum are merged into one count. The downward loop over s keeps each item to one use.", "You'll meet this again in Step 17 as 'count subsets with sum K'."],
      code: `def count_subsequences_sum(nums: list[int], k: int) -> int:
    MOD = 1_000_000_007
    ways = [0] * (k + 1)
    ways[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            ways[s] = (ways[s] + ways[s - x]) % MOD
    return ways[k]
`,
      time: "O(n · k)",
      space: "O(k)",
      why: "100 × 10,000 updates instead of 2¹⁰⁰ selections.",
    },
  ],
  vizInput: "[1, 2, 3], 3",
};

export default content;
