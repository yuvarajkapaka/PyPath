import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-k-th-largest-element-in-an-array",
  story: "Picking the bronze medallist: the third-highest score from a pile of results.",
  task: [
    "Return the `k`-th largest value in `nums` (in sorted order, so duplicates count separately).",
  ],
  examples: [
    { input: "k = 2", output: "5", why: "Sorted descending: 6, 5, … → 5." },
    { input: "k = 4", output: "4", why: "6, 5, 5, 4 → 4." },
    { input: "nums = [1], k = 1", output: "1", why: "One item: 1." },
  ],
  constraints: ["1 ≤ k ≤ n ≤ 10⁵"],
  starter: `def find_kth_largest(nums: list[int], k: int) -> int:
    # Return the k-th largest value.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_kth_largest",
    complexity: "O(n log k)",
    reference: `def find_kth_largest(nums: list[int], k: int) -> int:
    import heapq

    heap = nums[:k]  # min-heap of the k largest seen so far
    heapq.heapify(heap)
    for x in nums[k:]:
        if x > heap[0]:
            heapq.heapreplace(heap, x)
    return heap[0]
`,
    tests: [
      { args: "[3, 2, 1, 5, 6, 4], 2", visible: true, note: "example 1" },
      { args: "[3, 2, 3, 1, 2, 4, 5, 5, 6], 4", visible: true, note: "example 2 – duplicates" },
      { args: "[1], 1", visible: true, note: "example 3" },
      { args: "[7, 7, 7], 2", note: "all equal" },
      { args: "[-1, -5, -3], 3", note: "the smallest" },
      { args: "[9, 1, 8, 2], 1", note: "the largest" },
      { args: "[2, 1], 2", note: "two items" },
      { gen: "args = ([random.randint(-10**4, 10**4) for _ in range(10**5)], 50000)", large: true, note: "100,000 values, the median" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**5)], 10)", large: true, note: "100,000 values, k = 10" },
    ],
  },
  hints: [
    "Sorting works in O(n log n). You only care about the top k.",
    "Keep a **min-heap of size k** holding the k largest values seen so far. Its root is the smallest of them, i.e. the k-th largest. A new value bigger than the root replaces it.",
    "heap = first k values, heapified\nfor x in the rest: if x > heap[0]: heapreplace(heap, x)\nreturn heap[0]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort descending and index."],
      code: `def find_kth_largest(nums: list[int], k: int) -> int:
    return sorted(nums, reverse=True)[k - 1]
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Simple and, in Python, very fast in practice.",
    },
    {
      name: "Better",
      idea: ["Quickselect: partition around a random pivot and recurse into the side holding the answer."],
      code: `def find_kth_largest(nums: list[int], k: int) -> int:
    import random as rnd

    a = nums[:]
    target = len(a) - k  # index in ascending order
    lo, hi = 0, len(a) - 1
    while True:
        pivot = a[rnd.randint(lo, hi)]
        lt, i, gt = lo, lo, hi  # three-way partition
        while i <= gt:
            if a[i] < pivot:
                a[lt], a[i] = a[i], a[lt]
                lt += 1
                i += 1
            elif a[i] > pivot:
                a[i], a[gt] = a[gt], a[i]
                gt -= 1
            else:
                i += 1
        if target < lt:
            hi = lt - 1
        elif target > gt:
            lo = gt + 1
        else:
            return pivot
`,
      time: "O(n) on average, O(n²) worst",
      space: "O(n)",
      why: "Fastest on average, but with no guarantee.",
    },
    {
      name: "Optimal",
      idea: ["**Size-k min-heap.** Only k items are ever stored, and each push/replace costs O(log k). It also works when the numbers arrive as a stream."],
      code: `def find_kth_largest(nums: list[int], k: int) -> int:
    import heapq

    heap = nums[:k]  # min-heap of the k largest seen so far
    heapq.heapify(heap)
    for x in nums[k:]:
        if x > heap[0]:
            heapq.heapreplace(heap, x)
    return heap[0]
`,
      time: "O(n log k)",
      space: "O(k)",
      why: "A guaranteed bound and small memory.",
    },
  ],
  vizInput: "[3, 2, 1, 5, 6, 4], 2",
};

export default content;
