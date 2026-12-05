import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-count-partitions-with-given-difference",
  story: "Splitting tasks between two teams so that one team's workload exceeds the other's by exactly d hours. How many ways are there?",
  task: [
    "Count the ways to split `nums` into two groups S1 and S2 (every element in exactly one) with `sum(S1) − sum(S2) == d` and sum(S1) ≥ sum(S2). The count can be large: return it modulo 10⁹ + 7.",
  ],
  examples: [
    { input: "nums = [5, 2, 6, 4], d = 3", output: "1", why: "{6, 4} vs {5, 2}: 1 way." },
    { input: "nums = [1, 1, 1, 1], d = 0", output: "6", why: "Choose which two 1s go in S2: 6." },
    { input: "nums = [1, 2], d = 4", output: "0", why: "Impossible: 0." },
  ],
  constraints: ["1 ≤ n ≤ 100", "0 ≤ nums[i] ≤ 100", "0 ≤ d ≤ 10⁴"],
  starter: `def count_partitions(nums: list[int], d: int) -> int:
    # Count splits whose sums differ by d (mod 1e9 + 7).
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_partitions",
    complexity: "O(n · sum)",
    reference: `def count_partitions(nums: list[int], d: int) -> int:
    total = sum(nums)
    if total < d or (total - d) % 2:
        return 0
    k = (total - d) // 2  # the sum the smaller group S2 must have
    MOD = 10**9 + 7
    ways = [0] * (k + 1)  # ways[s]: subsets of the items so far with sum s
    ways[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            ways[s] = (ways[s] + ways[s - x]) % MOD
    return ways[k]
`,
    tests: [
      { args: "[5, 2, 6, 4], 3", visible: true, note: "example 1" },
      { args: "[1, 1, 1, 1], 0", visible: true, note: "example 2" },
      { args: "[1, 2], 4", visible: true, note: "example 3 – impossible" },
      { args: "[0, 0, 1], 1", note: "zeros double the count" },
      { args: "[3], 3", note: "one number" },
      { args: "[1, 2, 3], 1", note: "odd mismatch" },
      { args: "[1, 2, 3, 4], 2", note: "two ways" },
      { gen: "args = ([random.randint(0, 30) for _ in range(100)], 10)", large: true, note: "100 small numbers" },
      { gen: "args = ([random.randint(0, 100) for _ in range(100)], 100)", large: true, note: "100 random numbers" },
    ],
  },
  hints: [
    "S1 + S2 = total and S1 − S2 = d. Solve for S2.",
    "S2 = (total − d) / 2. If that's negative or not a whole number, the answer is 0; otherwise count subsets with sum S2 (Count Subsets with Sum K).",
    "if total < d or (total - d) odd: return 0\nreturn count_subsets(nums, (total - d) // 2)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every split."],
      code: `def count_partitions(nums: list[int], d: int) -> int:
    total = sum(nums)
    count = 0
    stack = [(0, 0)]
    while stack:
        i, s = stack.pop()
        if i == len(nums):
            count += total - 2 * s == d
            continue
        stack.append((i + 1, s))
        stack.append((i + 1, s + nums[i]))
    return count % (10**9 + 7)
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Algebra, then Count Subsets.** Two equations turn the condition into a single target sum."],
      code: `def count_partitions(nums: list[int], d: int) -> int:
    total = sum(nums)
    if total < d or (total - d) % 2:
        return 0
    k = (total - d) // 2  # the sum the smaller group S2 must have
    MOD = 10**9 + 7
    ways = [0] * (k + 1)  # ways[s]: subsets of the items so far with sum s
    ways[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            ways[s] = (ways[s] + ways[s - x]) % MOD
    return ways[k]
`,
      time: "O(n · sum)",
      space: "O(sum)",
      why: "Rewrite the condition until it matches a known problem.",
    },
  ],
  vizInput: "[5, 2, 6, 4], 3",
};

export default content;
