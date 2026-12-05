import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-leaders-in-an-array",
  story: "Standing on a row of hills: from which hilltops can you see the sea on the right, with no taller hill in the way?",
  task: [
    "Given a list `nums`, return all the **leaders** in their original order. A leader is strictly greater than every item to its right.",
    "The last item is always a leader.",
  ],
  examples: [
    { input: "nums = [16, 17, 4, 3, 5, 2]", output: "[17, 5, 2]", why: "17 beats 4, 3, 5, 2; 5 beats 2; 2 is last." },
    { input: "nums = [5, 5]", output: "[5]", why: "The first 5 isn't *strictly* greater than the second." },
    { input: "nums = [1, 2, 3]", output: "[3]", why: "Only the last item is a leader." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶"],
  starter: `def leaders(nums: list[int]) -> list[int]:
    # Return the items bigger than everything to their right, in order.
    pass
`,
  judge: {
    mode: "exact",
    fn: "leaders",
    complexity: "O(n)",
    reference: `def leaders(nums: list[int]) -> list[int]:
    out = []
    best = None
    for x in reversed(nums):
        if best is None or x > best:
            out.append(x)
            best = x
    out.reverse()
    return out
`,
    tests: [
      { args: "[16, 17, 4, 3, 5, 2]", visible: true, note: "example 1" },
      { args: "[5, 5]", visible: true, note: "example 2 – equal values" },
      { args: "[1, 2, 3]", visible: true, note: "example 3 – increasing" },
      { args: "[7]", note: "one item" },
      { args: "[3, 2, 1]", note: "decreasing: all leaders" },
      { args: "[-1, -5, -3]", note: "negatives" },
      { args: "[0, 0, 0, 1]", note: "zeros" },
      { gen: "args = ([random.randint(0, 10**9) for _ in range(10**6)],)", large: true, note: "a million numbers" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "100,000 decreasing numbers: every one leads" },
    ],
  },
  hints: [
    "Checking everything to the right of every item is slow. Which direction should you walk?",
    "Walk from the **right**, keeping the largest seen so far. An item is a leader if it beats that maximum. Reverse at the end to restore the order.",
    "best = none; out = []\nfor x from the right:\n    if x > best: out.append(x); best = x\nreturn reversed(out)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each item, check every item to its right."],
      code: `def leaders(nums: list[int]) -> list[int]:
    out = []
    for i in range(len(nums)):
        if all(nums[i] > nums[j] for j in range(i + 1, len(nums))):
            out.append(nums[i])
    return out
`,
      time: "O(n²)",
      space: "O(1) besides the answer",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["A leader only needs to beat the **maximum** of everything to its right. Walk from the right, keeping that maximum, and you know it at each step for free."],
      code: `def leaders(nums: list[int]) -> list[int]:
    out = []
    best = None
    for x in reversed(nums):
        if best is None or x > best:
            out.append(x)
            best = x
    out.reverse()
    return out
`,
      time: "O(n)",
      space: "O(1) besides the answer",
      why: "One backward pass replaces n forward scans.",
    },
  ],
  vizInput: "[16, 17, 4, 3, 5, 2]",
};

export default content;
