import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-partition-a-set-into-two-subsets-with-minimum-absolute-sum-difference",
  story: "Two teams are formed from players with different skill points. Make the teams as balanced as possible.",
  task: [
    "Split `nums` into two groups (either may be empty). Return the minimum possible `|sum(group1) − sum(group2)|`.",
  ],
  examples: [
    { input: "nums = [1, 6, 11, 5]", output: "1", why: "{1, 5, 6} and {11}: 1." },
    { input: "nums = [3, 9, 7, 3]", output: "2", why: "{3, 7} and {9, 3}: 2." },
    { input: "nums = [8]", output: "8", why: "One number: 8." },
  ],
  constraints: ["1 ≤ n ≤ 100", "0 ≤ nums[i] ≤ 100"],
  starter: `def min_subset_difference(nums: list[int]) -> int:
    # Return the smallest possible difference of the two group sums.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_subset_difference",
    complexity: "O(n · sum)",
    reference: `def min_subset_difference(nums: list[int]) -> int:
    total = sum(nums)
    can = [False] * (total + 1)
    can[0] = True
    for x in nums:
        for s in range(total, x - 1, -1):
            if can[s - x]:
                can[s] = True
    # pick the reachable sum closest to half; the other group gets the rest
    return min(abs(total - 2 * s) for s in range(total + 1) if can[s])
`,
    tests: [
      { args: "[1, 6, 11, 5]", visible: true, note: "example 1" },
      { args: "[3, 9, 7, 3]", visible: true, note: "example 2" },
      { args: "[8]", visible: true, note: "example 3" },
      { args: "[0, 0]", note: "zeros" },
      { args: "[1, 2]", note: "two numbers" },
      { args: "[5, 5, 5, 5]", note: "a perfect split" },
      { args: "[1, 2, 3, 100]", note: "one giant" },
      { gen: "args = ([random.randint(0, 100) for _ in range(100)],)", large: true, note: "100 random numbers" },
      { gen: "args = ([random.randint(0, 100) for _ in range(30)],)", large: true, note: "30 numbers (too many splits)" },
    ],
  },
  hints: [
    "If one group sums to s, the difference is |total − 2s|. Which sums s are possible?",
    "Compute every reachable subset sum with the Subset Sum table, then choose the one closest to total / 2.",
    "can = reachable subset sums up to total\nreturn min(|total - 2s| for reachable s)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every split."],
      code: `def min_subset_difference(nums: list[int]) -> int:
    total = sum(nums)
    best = total
    stack = [(0, 0)]
    while stack:
        i, s = stack.pop()
        if i == len(nums):
            best = min(best, abs(total - 2 * s))
            continue
        stack.append((i + 1, s))
        stack.append((i + 1, s + nums[i]))
    return best
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**All reachable subset sums, then the one nearest half.**"],
      code: `def min_subset_difference(nums: list[int]) -> int:
    total = sum(nums)
    can = [False] * (total + 1)
    can[0] = True
    for x in nums:
        for s in range(total, x - 1, -1):
            if can[s - x]:
                can[s] = True
    # pick the reachable sum closest to half; the other group gets the rest
    return min(abs(total - 2 * s) for s in range(total + 1) if can[s])
`,
      time: "O(n · sum)",
      space: "O(sum)",
      why: "The last row of the Subset Sum table answers many questions at once.",
    },
  ],
  vizInput: "[1, 6, 11, 5]",
};

export default content;
