import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-trapping-rainwater",
  story: "A city skyline of flat-topped blocks after a storm: how much rainwater is trapped between them?",
  task: [
    "`height[i]` is the height of a bar of width 1. Return how many units of water are trapped after rain.",
  ],
  examples: [
    { input: "height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]", output: "6", why: "6 units." },
    { input: "height = [4, 2, 0, 3, 2, 5]", output: "9", why: "9 units." },
    { input: "height = [1, 2, 3]", output: "0", why: "Water runs off: 0." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ height[i] ≤ 10⁵"],
  starter: `def trap(height: list[int]) -> int:
    # Return the total trapped water.
    pass
`,
  judge: {
    mode: "exact",
    fn: "trap",
    complexity: "O(n)",
    reference: `def trap(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    left_max = right_max = water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1
    return water
`,
    tests: [
      { args: "[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]", visible: true, note: "example 1" },
      { args: "[4, 2, 0, 3, 2, 5]", visible: true, note: "example 2" },
      { args: "[1, 2, 3]", visible: true, note: "example 3 – rising" },
      { args: "[5]", note: "one bar" },
      { args: "[3, 0, 3]", note: "a single pit" },
      { args: "[5, 4, 1, 2]", note: "partly enclosed" },
      { args: "[2, 0, 2, 0, 2]", note: "two pits" },
      { args: "[0, 0, 0]", note: "flat ground" },
      { gen: "args = ([random.randint(0, 10**5) for _ in range(10**5)],)", large: true, note: "100,000 random bars" },
      { gen: "args = ([10**5] + [0] * 99998 + [10**5],)", large: true, note: "one huge pool" },
    ],
  },
  hints: [
    "Water above bar i is `min(tallest bar to its left, tallest to its right) − height[i]` (if positive).",
    "Prefix and suffix maximum arrays give that in O(n) with O(n) memory. For O(1) memory, use two pointers: the side with the lower wall is limited by its own running maximum, so you can settle it and move inward.",
    "left, right = 0, n - 1\nwhile left < right:\n    if height[left] < height[right]: left_max = max(...); water += left_max - height[left]; left += 1\n    else: same on the right side",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For every bar, scan left and right for the tallest walls."],
      code: `def trap(height: list[int]) -> int:
    water = 0
    for i in range(len(height)):
        water += max(0, min(max(height[:i + 1]), max(height[i:])) - height[i])
    return water
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Precompute prefix maximums and suffix maximums."],
      code: `def trap(height: list[int]) -> int:
    n = len(height)
    left = [0] * n
    right = [0] * n
    best = 0
    for i in range(n):
        best = max(best, height[i])
        left[i] = best
    best = 0
    for i in range(n - 1, -1, -1):
        best = max(best, height[i])
        right[i] = best
    return sum(min(left[i], right[i]) - height[i] for i in range(n))
`,
      time: "O(n)",
      space: "O(n)",
      why: "Linear time with two helper arrays.",
    },
    {
      name: "Optimal",
      idea: ["**Two pointers.** If `height[left] < height[right]`, there's a wall at least as tall on the right, so the water at `left` depends only on `left_max`. Settle it and move on; mirror that on the right."],
      code: `def trap(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    left_max = right_max = water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1
    return water
`,
      time: "O(n)",
      space: "O(1)",
      why: "Same idea without the arrays.",
    },
  ],
  vizInput: "[4, 2, 0, 3, 2, 5]",
};

export default content;
