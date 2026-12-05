import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-check-if-an-array-represents-a-min-heap",
  story: "Auditing a priority queue someone else built: is the list really a heap?",
  task: [
    "Return `True` if the list, read as a complete binary tree (children of i at 2i + 1 and 2i + 2), satisfies the **min-heap** property: every parent ≤ its children.",
  ],
  examples: [
    { input: "nums = [10, 20, 30, 21, 23]", output: "True", why: "Every parent is ≤ its children." },
    { input: "nums = [10, 20, 30, 25, 15]", output: "False", why: "15 is a child of 20." },
    { input: "nums = []", output: "True", why: "Empty: True." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def is_min_heap(nums: list[int]) -> bool:
    # Return True if nums is a min-heap.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_min_heap",
    complexity: "O(n)",
    reference: `def is_min_heap(nums: list[int]) -> bool:
    for i in range(1, len(nums)):
        if nums[(i - 1) // 2] > nums[i]:
            return False
    return True
`,
    tests: [
      { args: "[10, 20, 30, 21, 23]", visible: true, note: "example 1" },
      { args: "[10, 20, 30, 25, 15]", visible: true, note: "example 2" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[1]", note: "one item" },
      { args: "[2, 1]", note: "two items, wrong" },
      { args: "[1, 1, 1]", note: "equal values" },
      { args: "[1, 5, 2, 8, 6, 3]", note: "valid but not sorted" },
      { gen: "v = [random.randint(0, 10**9) for _ in range(10**5)]\nheapq.heapify(v)\nargs = (v,)", large: true, note: "a 100,000-item heap" },
      { gen: "v = [random.randint(0, 10**9) for _ in range(10**5)]\nheapq.heapify(v)\nv[-1] = -1\nargs = (v,)", large: true, note: "broken at the very end" },
    ],
  },
  hints: [
    "Check every parent–child pair.",
    "Each item except the root has exactly one parent at `(i − 1) // 2`. Compare each item with its parent.",
    "for i in range(1, n):\n    if nums[(i - 1) // 2] > nums[i]: return False\nreturn True",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Compare each item with its parent.** n − 1 comparisons check every edge of the tree once."],
      code: `def is_min_heap(nums: list[int]) -> bool:
    for i in range(1, len(nums)):
        if nums[(i - 1) // 2] > nums[i]:
            return False
    return True
`,
      time: "O(n)",
      space: "O(1)",
      why: "No tree needs to be built.",
    },
  ],
  vizInput: "[10, 20, 30, 25, 15]",
};

export default content;
