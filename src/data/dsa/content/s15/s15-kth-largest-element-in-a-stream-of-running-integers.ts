import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-kth-largest-element-in-a-stream-of-running-integers",
  story: "A live leaderboard that only shows the score needed to make the top k.",
  task: [
    "Implement `KthLargest(k, nums)`, which starts with the scores in `nums`. `add(val)` adds a score and returns the **k-th largest** score so far. There are always at least k scores when `add` returns.",
  ],
  examples: [
    { input: "k = 3, start [4, 5, 8, 2]", output: "[None, 4, 5, 5, 8, 8]", why: "4, 5, 5, 8, 8." },
    { input: "k = 1, empty start", output: "[None, -3, -2]", why: "-3, then -2." },
    { input: "k = 2", output: "[None, -1]", why: "-1." },
  ],
  constraints: ["1 ≤ k ≤ 10⁴", "0 ≤ len(nums) ≤ 10⁴", "up to 10⁵ add calls"],
  starter: `class KthLargest:
    # Track the k-th largest value of a growing stream.
    def __init__(self, k: int, nums: list[int]):
        pass

    def add(self, val: int) -> int:
        pass
`,
  judge: {
    mode: "ops",
    cls: "KthLargest",
    complexity: "O(log k) per add",
    reference: `class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        import heapq

        self.k = k
        self.heap = sorted(nums)[-k:]  # the k largest, as a min-heap
        heapq.heapify(self.heap)

    def add(self, val: int) -> int:
        import heapq

        if len(self.heap) < self.k:
            heapq.heappush(self.heap, val)
        elif val > self.heap[0]:
            heapq.heapreplace(self.heap, val)
        return self.heap[0]
`,
    tests: [
      { args: "[\"KthLargest\", \"add\", \"add\", \"add\", \"add\", \"add\"], [[3, [4, 5, 8, 2]], [3], [5], [10], [9], [4]]", visible: true, note: "example 1" },
      { args: "[\"KthLargest\", \"add\", \"add\"], [[1, []], [-3], [-2]]", visible: true, note: "example 2" },
      { args: "[\"KthLargest\", \"add\"], [[2, [0]], [-1]]", visible: true, note: "example 3" },
      { args: "[\"KthLargest\", \"add\", \"add\", \"add\"], [[2, [1]], [5], [5], [1]]", note: "duplicates" },
      { args: "[\"KthLargest\", \"add\", \"add\"], [[1, [10, 20]], [5], [30]]", note: "k = 1 tracks the maximum" },
      { args: "[\"KthLargest\", \"add\", \"add\", \"add\"], [[3, [1, 2]], [3], [0], [4]]", note: "starts one short" },
      { args: "[\"KthLargest\", \"add\", \"add\"], [[2, [-5, -10, -1]], [-20], [0]]", note: "negatives" },
      { gen: "ops = ['KthLargest'] + ['add'] * 10**5\nparams = [[5000, [random.randint(-10**4, 10**4) for _ in range(10**4)]]] + [[random.randint(-10**4, 10**4)] for _ in range(10**5)]\nargs = (ops, params)", large: true, note: "100,000 adds, k = 5,000" },
    ],
  },
  hints: [
    "Re-sorting all scores on every add is O(n log n) per call.",
    "Keep a **min-heap of the k largest** scores. Its root is the k-th largest. A new score only matters if it beats the root.",
    "init: heap = k largest of nums, heapified\nadd: if len(heap) < k: push; elif val > heap[0]: heapreplace\nreturn heap[0]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep every score in a list; sort on every add."],
      code: `class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.k = k
        self.all = list(nums)

    def add(self, val: int) -> int:
        self.all.append(val)
        self.all.sort()
        return self.all[-self.k]
`,
      time: "O(n log n) per add",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Size-k min-heap.** Everything smaller than the k-th largest can be forgotten for good."],
      code: `class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        import heapq

        self.k = k
        self.heap = sorted(nums)[-k:]  # the k largest, as a min-heap
        heapq.heapify(self.heap)

    def add(self, val: int) -> int:
        import heapq

        if len(self.heap) < self.k:
            heapq.heappush(self.heap, val)
        elif val > self.heap[0]:
            heapq.heapreplace(self.heap, val)
        return self.heap[0]
`,
      time: "O(log k) per add",
      space: "O(k)",
      why: "Memory stays at k no matter how long the stream runs.",
    },
  ],
  vizInput: "[\"KthLargest\", \"add\", \"add\", \"add\"], [[3, [4, 5, 8, 2]], [3], [5], [10]]",
};

export default content;
