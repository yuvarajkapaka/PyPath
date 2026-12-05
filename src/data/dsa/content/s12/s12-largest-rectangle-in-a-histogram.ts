import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-largest-rectangle-in-a-histogram",
  story: "A bar chart printed on a poster: what's the biggest rectangular sticker you could fit entirely inside the bars?",
  task: [
    "`heights[i]` is the height of a bar of width 1. Return the area of the largest rectangle that fits within the histogram.",
  ],
  examples: [
    { input: "heights = [2, 1, 5, 6, 2, 3]", output: "10", why: "Bars 5 and 6, at height 5: 10." },
    { input: "heights = [2, 4]", output: "4", why: "4." },
    { input: "heights = [3, 3, 3]", output: "9", why: "All equal: 9." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ heights[i] ≤ 10⁴"],
  starter: `def largest_rectangle_area(heights: list[int]) -> int:
    # Return the largest rectangle area in the histogram.
    pass
`,
  judge: {
    mode: "exact",
    fn: "largest_rectangle_area",
    complexity: "O(n)",
    reference: `def largest_rectangle_area(heights: list[int]) -> int:
    stack = []  # indexes of bars with increasing heights
    best = 0
    for i, h in enumerate(heights + [0]):
        while stack and heights[stack[-1]] >= h:
            top = heights[stack.pop()]
            left = stack[-1] if stack else -1
            best = max(best, top * (i - left - 1))
        stack.append(i)
    return best
`,
    tests: [
      { args: "[2, 1, 5, 6, 2, 3]", visible: true, note: "example 1" },
      { args: "[2, 4]", visible: true, note: "example 2" },
      { args: "[3, 3, 3]", visible: true, note: "example 3 – all equal" },
      { args: "[0]", note: "a zero bar" },
      { args: "[5]", note: "one bar" },
      { args: "[1, 2, 3, 4, 5]", note: "rising" },
      { args: "[5, 4, 3, 2, 1]", note: "falling" },
      { args: "[2, 0, 2]", note: "split by a zero" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 random bars" },
      { gen: "args = (list(range(1, 10**5 + 1)),)", large: true, note: "100,000 rising bars" },
    ],
  },
  hints: [
    "The best rectangle uses some bar's full height. For bar i, how far can it stretch left and right?",
    "It stretches until a **shorter** bar on each side. A stack of increasing heights finds both: when a shorter bar arrives, each popped bar's right limit is the current index and its left limit is the new stack top.",
    "for i, h in enumerate(heights + [0]):\n    while stack and heights[stack[-1]] >= h:\n        top = heights[stack.pop()]\n        left = stack[-1] if stack else -1\n        best = max(best, top * (i - left - 1))\n    stack.append(i)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For every start bar, extend right keeping the minimum height."],
      code: `def largest_rectangle_area(heights: list[int]) -> int:
    best = 0
    for i in range(len(heights)):
        low = heights[i]
        for j in range(i, len(heights)):
            low = min(low, heights[j])
            best = max(best, low * (j - i + 1))
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**One monotonic stack pass.** When a bar is popped, the bar below it in the stack is its previous smaller bar and the current bar is its next smaller one, so its widest rectangle is known right then. The sentinel 0 at the end flushes the stack."],
      code: `def largest_rectangle_area(heights: list[int]) -> int:
    stack = []  # indexes of bars with increasing heights
    best = 0
    for i, h in enumerate(heights + [0]):
        while stack and heights[stack[-1]] >= h:
            top = heights[stack.pop()]
            left = stack[-1] if stack else -1
            best = max(best, top * (i - left - 1))
        stack.append(i)
    return best
`,
      time: "O(n)",
      space: "O(n)",
      why: "A famous stack problem, and the engine of the next one.",
    },
  ],
  vizInput: "[2, 1, 5, 6, 2, 3]",
};

export default content;
