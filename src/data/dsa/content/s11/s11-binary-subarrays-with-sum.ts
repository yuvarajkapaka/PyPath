import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-binary-subarrays-with-sum",
  story: "A log of minutes, each with (1) or without (0) a sale. How many continuous stretches contain exactly `goal` sales?",
  task: [
    "`nums` contains only 0s and 1s. Return the number of non-empty subarrays whose sum is exactly `goal`.",
  ],
  examples: [
    { input: "nums = [1, 0, 1, 0, 1], goal = 2", output: "4", why: "4 subarrays." },
    { input: "goal = 0", output: "15", why: "Every subarray: 15." },
    { input: "goal = 3", output: "0", why: "0." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "0 ≤ goal ≤ len(nums)"],
  starter: `def num_subarrays_with_sum(nums: list[int], goal: int) -> int:
    # Count subarrays of a 0/1 list that sum to goal.
    pass
`,
  judge: {
    mode: "exact",
    fn: "num_subarrays_with_sum",
    complexity: "O(n)",
    reference: `def num_subarrays_with_sum(nums: list[int], goal: int) -> int:
    def at_most(g: int) -> int:
        if g < 0:
            return 0
        left = total = count = 0
        for right, v in enumerate(nums):
            total += v
            while total > g:
                total -= nums[left]
                left += 1
            count += right - left + 1
        return count

    return at_most(goal) - at_most(goal - 1)
`,
    tests: [
      { args: "[1, 0, 1, 0, 1], 2", visible: true, note: "example 1" },
      { args: "[0, 0, 0, 0, 0], 0", visible: true, note: "example 2 – goal 0" },
      { args: "[1, 1], 3", visible: true, note: "example 3 – impossible" },
      { args: "[1], 1", note: "one item" },
      { args: "[0, 1, 0], 1", note: "zeros around" },
      { args: "[1, 1, 1], 0", note: "no zero stretch" },
      { args: "[1, 0, 0, 1], 1", note: "padding counts" },
      { gen: "args = ([random.randint(0, 1) for _ in range(10**5)], 25000)", large: true, note: "100,000 bits, goal 25,000" },
      { gen: "args = ([0] * 10**5, 0)", large: true, note: "100,000 zeros, goal 0" },
    ],
  },
  hints: [
    "Counting 'exactly' directly with a window is awkward, because zeros let a window grow without changing the sum.",
    "Count windows with sum **at most** g: for each `right`, after shrinking, every start from `left` to `right` works, i.e. `right − left + 1` subarrays. Then exactly(goal) = at_most(goal) − at_most(goal − 1). (Prefix sums with a dict also work, as in Step 4.)",
    "def at_most(g):\n    if g < 0: return 0\n    for right: total += v; while total > g: shrink; count += right - left + 1\nreturn at_most(goal) - at_most(goal - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Every start, every end, with a running sum (stop when it passes goal)."],
      code: `def num_subarrays_with_sum(nums: list[int], goal: int) -> int:
    count = 0
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            if total > goal:
                break
            if total == goal:
                count += 1
    return count
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Prefix sums with a count map: subarrays ending at i with sum goal = earlier prefixes equal to `prefix − goal`."],
      code: `def num_subarrays_with_sum(nums: list[int], goal: int) -> int:
    seen = {0: 1}
    prefix = count = 0
    for v in nums:
        prefix += v
        count += seen.get(prefix - goal, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count
`,
      time: "O(n)",
      space: "O(n)",
      why: "Works for any integers, not just 0/1.",
    },
    {
      name: "Optimal",
      idea: ["**At most g minus at most g − 1.** Because all values are non-negative, 'sum ≤ g' is a valid window rule. Two linear passes, no dictionary."],
      code: `def num_subarrays_with_sum(nums: list[int], goal: int) -> int:
    def at_most(g: int) -> int:
        if g < 0:
            return 0
        left = total = count = 0
        for right, v in enumerate(nums):
            total += v
            while total > g:
                total -= nums[left]
                left += 1
            count += right - left + 1
        return count

    return at_most(goal) - at_most(goal - 1)
`,
      time: "O(n)",
      space: "O(1)",
      why: "The 'exactly = at most − at most' trick you'll reuse in the next two problems.",
    },
  ],
  vizInput: "[1, 0, 1, 0, 1], 2",
};

export default content;
