import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-sliding-window-maximum",
  story: "A weather station reports the hottest reading of the last k hours, every hour.",
  task: [
    "Return a list of the maximum of each window of size `k` as it slides from left to right over `nums`.",
  ],
  examples: [
    { input: "nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3", output: "[3, 3, 5, 5, 6, 7]", why: "[3, 3, 5, 5, 6, 7]." },
    { input: "nums = [1], k = 1", output: "[1]", why: "One item: [1]." },
    { input: "nums = [9, 8, 7], k = 2", output: "[9, 8]", why: "Falling: [9, 8]." },
  ],
  constraints: ["1 ≤ k ≤ n ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴"],
  starter: `def max_sliding_window(nums: list[int], k: int) -> list[int]:
    # Return the max of every window of size k.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_sliding_window",
    complexity: "O(n)",
    reference: `def max_sliding_window(nums: list[int], k: int) -> list[int]:
    from collections import deque

    dq = deque()  # indexes; their values decrease from front to back
    out = []
    for i, v in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= v:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out
`,
    tests: [
      { args: "[1, 3, -1, -3, 5, 3, 6, 7], 3", visible: true, note: "example 1" },
      { args: "[1], 1", visible: true, note: "example 2" },
      { args: "[9, 8, 7], 2", visible: true, note: "example 3 – falling" },
      { args: "[1, 2, 3], 3", note: "the whole list" },
      { args: "[4, 4, 4], 1", note: "k = 1" },
      { args: "[1, 3, 1, 2, 0, 5], 3", note: "the maximum leaves the window" },
      { args: "[-7, -8, 7, 5, 7, 1, 6, 0], 4", note: "negatives" },
      { gen: "args = ([random.randint(-10**4, 10**4) for _ in range(10**5)], 50000)", large: true, note: "100,000 values, k = 50,000" },
      { gen: "args = (list(range(10**5, 0, -1)), 1000)", large: true, note: "100,000 falling values, k = 1000" },
    ],
  },
  hints: [
    "Recomputing `max` of each window costs O(k) per window.",
    "Keep a deque of **indexes** whose values decrease from front to back. A new value pops every smaller value off the back (they can never be a maximum again). The front is the current maximum; drop it once it slides out of the window.",
    "for i, v in enumerate(nums):\n    if dq[0] <= i - k: dq.popleft()\n    while dq and nums[dq[-1]] <= v: dq.pop()\n    dq.append(i)\n    if i >= k - 1: out.append(nums[dq[0]])",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Take `max` of every window."],
      code: `def max_sliding_window(nums: list[int], k: int) -> list[int]:
    return [max(nums[i:i + k]) for i in range(len(nums) - k + 1)]
`,
      time: "O(n · k)",
      space: "O(k)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["A max-heap of (−value, index); pop stale tops whose index has left the window."],
      code: `def max_sliding_window(nums: list[int], k: int) -> list[int]:
    import heapq

    heap = []
    out = []
    for i, v in enumerate(nums):
        heapq.heappush(heap, (-v, i))
        if i >= k - 1:
            while heap[0][1] <= i - k:
                heapq.heappop(heap)
            out.append(-heap[0][0])
    return out
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Fast enough, but the deque does better.",
    },
    {
      name: "Optimal",
      idea: ["**Monotonic deque.** Values behind a bigger, newer value are useless, so the deque only holds possible future maximums, in decreasing order. Each index enters and leaves once."],
      code: `def max_sliding_window(nums: list[int], k: int) -> list[int]:
    from collections import deque

    dq = deque()  # indexes; their values decrease from front to back
    out = []
    for i, v in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= v:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out
`,
      time: "O(n)",
      space: "O(k)",
      why: "A sliding window combined with a monotonic stack.",
    },
  ],
  vizInput: "[1, 3, -1, -3, 5, 3, 6, 7], 3",
};

export default content;
