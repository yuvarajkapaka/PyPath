import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-target-sum",
  story: "Put a + or − sign in front of every number. How many sign choices make the total land on the target?",
  task: [
    "Return the number of ways to assign `+` or `−` to every element of `nums` so that the resulting expression equals `target`.",
  ],
  examples: [
    { input: "nums = [1, 1, 1, 1, 1], target = 3", output: "5", why: "Make one 1 negative: 5 ways." },
    { input: "nums = [1], target = 1", output: "1", why: "1 way." },
    { input: "nums = [1, 2], target = 4", output: "0", why: "Target 4: 0." },
  ],
  constraints: ["1 ≤ n ≤ 60", "0 ≤ nums[i] ≤ 50", "-3000 ≤ target ≤ 3000"],
  starter: `def find_target_sum_ways(nums: list[int], target: int) -> int:
    # Count +/- assignments reaching target.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_target_sum_ways",
    complexity: "O(n · sum)",
    reference: `def find_target_sum_ways(nums: list[int], target: int) -> int:
    total = sum(nums)
    # P - N = target and P + N = total, so the negative group N sums to (total - target) / 2
    if total < abs(target) or (total - target) % 2:
        return 0
    k = (total - target) // 2
    ways = [0] * (k + 1)
    ways[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            ways[s] += ways[s - x]
    return ways[k]
`,
    tests: [
      { args: "[1, 1, 1, 1, 1], 3", visible: true, note: "example 1" },
      { args: "[1], 1", visible: true, note: "example 2" },
      { args: "[1, 2], 4", visible: true, note: "example 3" },
      { args: "[0, 0, 1], 1", note: "zeros double the count" },
      { args: "[1, 2, 3], -6", note: "all negative" },
      { args: "[2, 3, 5], 0", note: "zero target" },
      { args: "[1, 2, 3], 1", note: "an odd mismatch" },
      { gen: "args = ([random.randint(0, 50) for _ in range(60)], 30)", large: true, note: "60 numbers" },
      { gen: "args = ([1] * 60, 0)", large: true, note: "sixty 1s, target 0" },
    ],
  },
  hints: [
    "Split the numbers into a positive group P and a negative group N. What two equations do their sums satisfy?",
    "P − N = target and P + N = total, so N = (total − target) / 2. Count subsets with that sum (impossible if negative or odd). Zeros are handled naturally.",
    "if total < |target| or (total - target) odd: return 0\nreturn count_subsets(nums, (total - target) // 2)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try all 2ⁿ sign choices."],
      code: `def find_target_sum_ways(nums: list[int], target: int) -> int:
    count = 0
    stack = [(0, 0)]
    while stack:
        i, s = stack.pop()
        if i == len(nums):
            count += s == target
            continue
        stack.append((i + 1, s + nums[i]))
        stack.append((i + 1, s - nums[i]))
    return count
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Reduce to Count Subsets with a given sum.** It's Count Partitions with Given Difference under another name."],
      code: `def find_target_sum_ways(nums: list[int], target: int) -> int:
    total = sum(nums)
    # P - N = target and P + N = total, so the negative group N sums to (total - target) / 2
    if total < abs(target) or (total - target) % 2:
        return 0
    k = (total - target) // 2
    ways = [0] * (k + 1)
    ways[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            ways[s] += ways[s - x]
    return ways[k]
`,
      time: "O(n · sum)",
      space: "O(sum)",
      why: "Three problems, one DP.",
    },
  ],
  vizInput: "[1, 1, 1, 1, 1], 3",
};

export default content;
