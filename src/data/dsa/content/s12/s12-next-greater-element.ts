import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-next-greater-element",
  story: "A row of buildings: from each roof, which is the first taller building to the right?",
  task: [
    "For every index i, return the first value **to the right** of `nums[i]` that is **strictly greater**, or `-1` if there is none.",
  ],
  examples: [
    { input: "nums = [4, 5, 2, 25]", output: "[5, 25, 25, -1]", why: "[5, 25, 25, -1]." },
    { input: "nums = [13, 7, 6, 12]", output: "[-1, 12, 12, -1]", why: "[-1, 12, 12, -1]." },
    { input: "nums = [3, 3]", output: "[-1, -1]", why: "Equal isn't greater: [-1, -1]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def next_greater(nums: list[int]) -> list[int]:
    # Return the next greater value to the right of each item (-1 if none).
    pass
`,
  judge: {
    mode: "exact",
    fn: "next_greater",
    complexity: "O(n)",
    reference: `def next_greater(nums: list[int]) -> list[int]:
    ans = [-1] * len(nums)
    stack = []  # values that are still waiting, scanning from the right
    for i in range(len(nums) - 1, -1, -1):
        while stack and stack[-1] <= nums[i]:
            stack.pop()
        if stack:
            ans[i] = stack[-1]
        stack.append(nums[i])
    return ans
`,
    tests: [
      { args: "[4, 5, 2, 25]", visible: true, note: "example 1" },
      { args: "[13, 7, 6, 12]", visible: true, note: "example 2" },
      { args: "[3, 3]", visible: true, note: "example 3 – equal values" },
      { args: "[1]", note: "one item" },
      { args: "[1, 2, 3, 4]", note: "rising" },
      { args: "[4, 3, 2, 1]", note: "falling" },
      { args: "[-5, -1, -3, 0]", note: "negatives" },
      { args: "[2, 7, 3, 5, 4, 6, 8]", note: "mixed" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "100,000 falling values" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**5)],)", large: true, note: "100,000 random values" },
    ],
  },
  hints: [
    "Scanning right from every index is O(n²) when the list falls.",
    "Go from right to left with a stack of candidates. Before answering for `nums[i]`, pop every candidate ≤ it: they can never be anyone's answer again, because `nums[i]` is closer and at least as big.",
    "for i from right to left:\n    while stack and stack[-1] <= nums[i]: stack.pop()\n    ans[i] = stack[-1] if stack else -1\n    stack.append(nums[i])",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each index, scan to the right for the first bigger value."],
      code: `def next_greater(nums: list[int]) -> list[int]:
    ans = []
    for i, v in enumerate(nums):
        nxt = -1
        for w in nums[i + 1:]:
            if w > v:
                nxt = w
                break
        ans.append(nxt)
    return ans
`,
      time: "O(n²)",
      space: "O(1) besides the answer",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Monotonic stack.** The stack always holds a decreasing run of 'still useful' values. Every value is pushed once and popped at most once, so the total work is O(n)."],
      code: `def next_greater(nums: list[int]) -> list[int]:
    ans = [-1] * len(nums)
    stack = []  # values that are still waiting, scanning from the right
    for i in range(len(nums) - 1, -1, -1):
        while stack and stack[-1] <= nums[i]:
            stack.pop()
        if stack:
            ans[i] = stack[-1]
        stack.append(nums[i])
    return ans
`,
      time: "O(n)",
      space: "O(n)",
      why: "The pattern behind the rest of this step.",
    },
  ],
  vizInput: "[4, 5, 2, 25]",
};

export default content;
