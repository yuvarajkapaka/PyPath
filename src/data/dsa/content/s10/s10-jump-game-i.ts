import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-jump-game-i",
  story: "Stepping stones across a river: each stone says how far you may jump from it. Can you reach the far bank?",
  task: [
    "`nums[i]` is the maximum jump length from index i. Starting at index 0, return `True` if you can reach the last index.",
  ],
  examples: [
    { input: "nums = [2, 3, 1, 1, 4]", output: "True", why: "0 → 1 → 4." },
    { input: "nums = [3, 2, 1, 0, 4]", output: "False", why: "Every route lands on the 0 at index 3." },
    { input: "nums = [0]", output: "True", why: "You start on the last index." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "0 ≤ nums[i] ≤ 10⁵"],
  starter: `def can_jump(nums: list[int]) -> bool:
    # Return True if the last index is reachable from index 0.
    pass
`,
  judge: {
    mode: "exact",
    fn: "can_jump",
    complexity: "O(n)",
    reference: `def can_jump(nums: list[int]) -> bool:
    reach = 0
    for i, step in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + step)
    return True
`,
    tests: [
      { args: "[2, 3, 1, 1, 4]", visible: true, note: "example 1" },
      { args: "[3, 2, 1, 0, 4]", visible: true, note: "example 2 – stuck" },
      { args: "[0]", visible: true, note: "example 3" },
      { args: "[0, 1]", note: "stuck at the start" },
      { args: "[1, 0]", note: "just enough" },
      { args: "[2, 0, 0]", note: "a jump over zeros" },
      { args: "[1, 1, 0, 1]", note: "stuck near the end" },
      { gen: "args = ([1] * 10**5,)", large: true, note: "100,000 ones" },
      { gen: "args = ([2] * (10**5 - 2) + [0, 0],)", large: true, note: "100,000 numbers, just reachable" },
      { gen: "v = [1] * 10**5\nv[50000] = 0\nargs = (v,)", large: true, note: "100,000 numbers with a gap" },
      { gen: "args = ([10**5] * 10**5,)", large: true, note: "100,000 long jumps" },
    ],
  },
  hints: [
    "Trying every jump recursively explodes. What's the farthest index you can reach so far?",
    "Walk left to right keeping `reach`, the farthest index reachable. If you ever stand at i > reach, you're stuck. Otherwise update `reach = max(reach, i + nums[i])`.",
    "reach = 0\nfor i, step in enumerate(nums):\n    if i > reach: return False\n    reach = max(reach, i + step)\nreturn True",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Mark reachable indexes: from each reachable index, mark every index it can jump to."],
      code: `def can_jump(nums: list[int]) -> bool:
    ok = [False] * len(nums)
    ok[0] = True
    for i in range(len(nums)):
        if ok[i]:
            for j in range(i + 1, min(len(nums), i + nums[i] + 1)):
                ok[j] = True
    return ok[-1]
`,
      time: "O(n · max jump)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Greedy farthest reach.** Every index up to `reach` is reachable (you can always jump shorter), so one number captures the whole set."],
      code: `def can_jump(nums: list[int]) -> bool:
    reach = 0
    for i, step in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + step)
    return True
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass.",
    },
  ],
  vizInput: "[2, 3, 1, 1, 4]",
};

export default content;
