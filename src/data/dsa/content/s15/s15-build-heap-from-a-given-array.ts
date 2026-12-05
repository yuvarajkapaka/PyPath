import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-build-heap-from-a-given-array",
  story: "Turning a jumbled waiting list into a proper priority queue in one go.",
  task: [
    "Rearrange `nums` into a valid **min-heap** and return it. Any valid min-heap of the same values is accepted.",
  ],
  examples: [
    { input: "nums = [5, 3, 8, 1, 2]", output: "[1, 2, 8, 3, 5]", why: "One valid result is shown." },
    { input: "nums = [1, 2, 3]", output: "[1, 2, 3]", why: "Unchanged is fine." },
    { input: "nums = [9]", output: "[9]", why: "One item: [9]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def build_min_heap(nums: list[int]) -> list[int]:
    # Rearrange nums into a min-heap and return it.
    pass
`,
  judge: {
    mode: "custom",
    fn: "build_min_heap",
    complexity: "O(n)",
    checker: `def check(args, result, expected):
    if not isinstance(result, list):
        return "Return the list."
    if sorted(result) != sorted(expected):
        return "The list should hold exactly the expected values."
    for i in range(1, len(result)):
        p = (i - 1) // 2
        if result[p] > result[i]:
            return f"Not a min-heap: index {p} holds {result[p]} but its child at index {i} holds {result[i]}."
    return True
`,
    reference: `def build_min_heap(nums: list[int]) -> list[int]:
    n = len(nums)

    def sift_down(i: int) -> None:
        while True:
            small = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < n and nums[c] < nums[small]:
                    small = c
            if small == i:
                return
            nums[i], nums[small] = nums[small], nums[i]
            i = small

    for i in range(n // 2 - 1, -1, -1):  # the last parent down to the root
        sift_down(i)
    return nums
`,
    tests: [
      { args: "[5, 3, 8, 1, 2]", visible: true, note: "example 1" },
      { args: "[1, 2, 3]", visible: true, note: "example 2 – already a heap" },
      { args: "[9]", visible: true, note: "example 3" },
      { args: "[3, 2, 1]", note: "reversed" },
      { args: "[4, 4, 4, 4]", note: "all equal" },
      { args: "[-1, -5, 0, -3]", note: "negatives" },
      { args: "[10, 9, 8, 7, 6, 5, 4, 3, 2, 1]", note: "ten reversed" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**5)],)", large: true, note: "100,000 random values" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "100,000 reversed values" },
    ],
  },
  hints: [
    "Leaves are already tiny heaps. Which nodes need fixing?",
    "Sift down every parent, from the last parent (`n // 2 − 1`) back to the root. By the time you fix a node, both its subtrees are already heaps.",
    "for i in range(n // 2 - 1, -1, -1):\n    sift_down(i)\nreturn nums",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Push the items one by one into a new heap (sift up each time)."],
      code: `def build_min_heap(nums: list[int]) -> list[int]:
    heap = []
    for x in nums:
        heap.append(x)
        i = len(heap) - 1
        while i > 0 and heap[(i - 1) // 2] > heap[i]:
            p = (i - 1) // 2
            heap[i], heap[p] = heap[p], heap[i]
            i = p
    return heap
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Correct, a little slower in theory.",
    },
    {
      name: "Optimal",
      idea: ["**Bottom-up sift-down.** Half the nodes are leaves and need no work; nodes near the bottom sift only a step or two. The total is O(n). This is what `heapq.heapify` does."],
      code: `def build_min_heap(nums: list[int]) -> list[int]:
    n = len(nums)

    def sift_down(i: int) -> None:
        while True:
            small = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < n and nums[c] < nums[small]:
                    small = c
            if small == i:
                return
            nums[i], nums[small] = nums[small], nums[i]
            i = small

    for i in range(n // 2 - 1, -1, -1):  # the last parent down to the root
        sift_down(i)
    return nums
`,
      time: "O(n)",
      space: "O(1)",
      why: "Faster than n separate pushes.",
    },
  ],
  vizInput: "[5, 3, 8, 1, 2]",
};

export default content;
