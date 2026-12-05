import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-count-subsets-with-sum-k",
  story: "How many different handfuls of coins from a jar add up to exactly the bus fare?",
  task: [
    "Return the number of subsets of `nums` whose sum equals `k`. Elements at different positions count as different, even if equal; zeros count too. The count can be large: return it modulo 10⁹ + 7.",
  ],
  examples: [
    { input: "nums = [1, 2, 2, 3], k = 3", output: "3", why: "{1, 2}, {1, 2'}, {3}: 3." },
    { input: "nums = [1, 1, 4, 5], k = 5", output: "3", why: "{1, 4}, {1', 4}, {5}: 3." },
    { input: "nums = [0, 1], k = 1", output: "2", why: "{1} and {0, 1}: 2." },
  ],
  constraints: ["1 ≤ n ≤ 100", "0 ≤ nums[i] ≤ 1000", "1 ≤ k ≤ 1000"],
  starter: `def count_subsets(nums: list[int], k: int) -> int:
    # Count subsets with sum k (mod 1e9 + 7).
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_subsets",
    complexity: "O(n · k)",
    reference: `def count_subsets(nums: list[int], k: int) -> int:
    MOD = 10**9 + 7
    ways = [0] * (k + 1)  # ways[s]: subsets of the items so far with sum s
    ways[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            ways[s] = (ways[s] + ways[s - x]) % MOD
    return ways[k]
`,
    tests: [
      { args: "[1, 2, 2, 3], 3", visible: true, note: "example 1" },
      { args: "[1, 1, 4, 5], 5", visible: true, note: "example 2" },
      { args: "[0, 1], 1", visible: true, note: "example 3 – a zero" },
      { args: "[5], 3", note: "none" },
      { args: "[0, 0, 2], 2", note: "two zeros" },
      { args: "[1, 1, 1, 1], 2", note: "choose 2 of 4" },
      { args: "[3, 3, 3], 9", note: "all of them" },
      { gen: "args = ([random.randint(0, 30) for _ in range(100)], 1000)", large: true, note: "100 small numbers (a huge count)" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(100)], 1000)", large: true, note: "100 random numbers" },
    ],
  },
  hints: [
    "Like Subset Sum, but count the ways instead of recording yes/no.",
    "`ways[s] += ways[s − x]` for each item x, looping s downwards. Start with ways[0] = 1 (the empty subset). Zeros then correctly double the count.",
    "ways = [1] + [0] * k\nfor x: for s from k down to x: ways[s] += ways[s - x]\nreturn ways[k] % MOD",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every subset and count those with sum k."],
      code: `def count_subsets(nums: list[int], k: int) -> int:
    count = 0
    stack = [(0, 0)]
    while stack:
        i, s = stack.pop()
        if s > k:
            continue
        if i == len(nums):
            count += s == k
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
      idea: ["**Counting DP over sums.** Same loops as Subset Sum, adding instead of OR-ing."],
      code: `def count_subsets(nums: list[int], k: int) -> int:
    MOD = 10**9 + 7
    ways = [0] * (k + 1)  # ways[s]: subsets of the items so far with sum s
    ways[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            ways[s] = (ways[s] + ways[s - x]) % MOD
    return ways[k]
`,
      time: "O(n · k)",
      space: "O(k)",
      why: "Switch the operation, keep the structure.",
    },
  ],
  vizInput: "[1, 2, 2, 3], 3",
};

export default content;
