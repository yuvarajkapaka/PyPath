import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-jump-game-ii",
  story: "Stepping stones again, but now you want to cross in as few jumps as possible.",
  task: [
    "`nums[i]` is the maximum jump length from index i. Return the **minimum number of jumps** to reach the last index. It's always reachable.",
  ],
  examples: [
    { input: "nums = [2, 3, 1, 1, 4]", output: "2", why: "0 → 1 → 4: 2 jumps." },
    { input: "nums = [2, 3, 0, 1, 4]", output: "2", why: "Also 2." },
    { input: "nums = [0]", output: "0", why: "Already there: 0." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "0 ≤ nums[i] ≤ 1000", "the last index is reachable"],
  starter: `def min_jumps(nums: list[int]) -> int:
    # Return the fewest jumps from index 0 to the last index.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_jumps",
    complexity: "O(n)",
    reference: `def min_jumps(nums: list[int]) -> int:
    jumps = 0
    end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == end:
            jumps += 1
            end = farthest
    return jumps
`,
    tests: [
      { args: "[2, 3, 1, 1, 4]", visible: true, note: "example 1" },
      { args: "[2, 3, 0, 1, 4]", visible: true, note: "example 2" },
      { args: "[0]", visible: true, note: "example 3" },
      { args: "[1, 1, 1, 1]", note: "one step at a time" },
      { args: "[5, 1, 1, 1, 1]", note: "one big jump" },
      { args: "[1, 2]", note: "two indexes" },
      { args: "[1, 2, 1, 1, 1]", note: "choose the 2" },
      { gen: "args = ([1] * 10**5,)", large: true, note: "100,000 ones" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(10**5)],)", large: true, note: "100,000 random jumps" },
    ],
  },
  hints: [
    "Think in levels, like a breadth-first search: everything reachable in 1 jump, then in 2 jumps, …",
    "Track the end of the current level (`end`) and the farthest index reachable from it (`farthest`). When you reach `end`, you must jump: `jumps += 1`, `end = farthest`.",
    "jumps = end = farthest = 0\nfor i in range(n - 1):\n    farthest = max(farthest, i + nums[i])\n    if i == end: jumps += 1; end = farthest\nreturn jumps",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["DP: `best[j]` = fewest jumps to reach j, updated from every i that can reach j."],
      code: `def min_jumps(nums: list[int]) -> int:
    n = len(nums)
    best = [float("inf")] * n
    best[0] = 0
    for i in range(n):
        for j in range(i + 1, min(n, i + nums[i] + 1)):
            best[j] = min(best[j], best[i] + 1)
    return best[-1]
`,
      time: "O(n · max jump)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Greedy BFS by levels.** All indexes up to `end` take the same number of jumps. Scanning them tells you how far the next level reaches, so each index is looked at once."],
      code: `def min_jumps(nums: list[int]) -> int:
    jumps = 0
    end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == end:
            jumps += 1
            end = farthest
    return jumps
`,
      time: "O(n)",
      space: "O(1)",
      why: "Breadth-first search without a queue.",
    },
  ],
  vizInput: "[2, 3, 1, 1, 4]",
};

export default content;
