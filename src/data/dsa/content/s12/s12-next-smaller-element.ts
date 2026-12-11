import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-next-smaller-element",
  story: "Walking down a street of houses: for each house, which is the first house further along that's shorter?",
  task: [
    "For each index i, return the first value to the **right** of `nums[i]` that is **smaller** than it, or −1 if there's none.",
  ],
  examples: [
    { input: "nums = [4, 8, 5, 2, 25]", output: "[2, 5, 2, -1, -1]", why: "4 → 2, 8 → 5, 5 → 2, 2 → none, 25 → none." },
    { input: "nums = [13, 7, 6, 12]", output: "[7, 6, -1, -1]", why: "13 → 7, 7 → 6, nothing smaller after 6 or 12." },
    { input: "nums = [1, 2, 3]", output: "[-1, -1, -1]", why: "Increasing: nothing smaller to the right." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "−10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def next_smaller(nums: list[int]) -> list[int]:
    # Return the next smaller value to the right for every index.
    pass
`,
  judge: {
    mode: "exact",
    fn: "next_smaller",
    complexity: "O(n)",
    reference: `def next_smaller(nums: list[int]) -> list[int]:
    ans = [-1] * len(nums)
    stack = []  # values to the right, increasing from bottom to top
    for i in range(len(nums) - 1, -1, -1):
        while stack and stack[-1] >= nums[i]:  # can never be anyone's answer from here on
            stack.pop()
        if stack:
            ans[i] = stack[-1]
        stack.append(nums[i])
    return ans
`,
    tests: [
      { args: "[4, 8, 5, 2, 25]", visible: true, note: "example 1" },
      { args: "[13, 7, 6, 12]", visible: true, note: "example 2" },
      { args: "[1, 2, 3]", visible: true, note: "example 3 – increasing" },
      { args: "[3, 2, 1]", note: "decreasing" },
      { args: "[5]", note: "one item" },
      { args: "[2, 2, 2]", note: "equal values aren't smaller" },
      { args: "[-1, -3, 0, -5]", note: "negatives" },
      { args: "[6, 1, 6, 1, 6]", note: "alternating" },
      { gen: "args = (list(range(10**5)),)", large: true, note: "100,000 increasing" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**5)],)", large: true, note: "100,000 random values" },
    ],
  },
  hints: [
    "Scanning from the right, which values can still be someone's answer?",
    "Go right to left with a stack. Before answering for `nums[i]`, pop everything ≥ it: those can never be the next smaller value for anything further left. Whatever is on top is the answer. Then push `nums[i]`.",
    "for i from n - 1 down to 0:\n    while stack and stack[-1] >= nums[i]: pop\n    ans[i] = stack[-1] if stack else -1\n    push nums[i]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each index, scan to the right until a smaller value appears."],
      code: `def next_smaller(nums: list[int]) -> list[int]:
    ans = [-1] * len(nums)
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[j] < nums[i]:
                ans[i] = nums[j]
                break
    return ans
`,
      time: "O(n²)",
      space: "O(1)",
      why: "An increasing list makes every scan run to the end.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Monotonic stack.** Each value is pushed and popped at most once."],
      code: `def next_smaller(nums: list[int]) -> list[int]:
    ans = [-1] * len(nums)
    stack = []  # values to the right, increasing from bottom to top
    for i in range(len(nums) - 1, -1, -1):
        while stack and stack[-1] >= nums[i]:  # can never be anyone's answer from here on
            stack.pop()
        if stack:
            ans[i] = stack[-1]
        stack.append(nums[i])
    return ans
`,
      time: "O(n)",
      space: "O(n)",
      why: "The mirror image of Next Greater Element.",
    },
  ],
  vizInput: "[4, 8, 5, 2, 25]",
};

export default content;
