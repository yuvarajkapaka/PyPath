import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-top-k-frequent-elements",
  story: "Finding the k songs played most often this week.",
  task: [
    "Return the `k` values that appear most often in `nums`, in any order. The answer is guaranteed to be unique.",
  ],
  examples: [
    { input: "nums = [1, 1, 1, 2, 2, 3], k = 2", output: "[2, 1]", why: "1 appears 3 times and 2 appears twice." },
    { input: "nums = [1], k = 1", output: "[1]", why: "Only one value." },
    { input: "nums = [4, 4, 5, 5, 5, 6], k = 1", output: "[5]", why: "5 appears most." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "k ≤ number of distinct values"],
  starter: `def top_k_frequent(nums: list[int], k: int) -> list[int]:
    # Return the k most frequent values (any order).
    pass
`,
  judge: {
    mode: "unordered",
    fn: "top_k_frequent",
    complexity: "O(n log k)",
    reference: `def top_k_frequent(nums: list[int], k: int) -> list[int]:
    count = Counter(nums)
    heap = []  # min-heap of (frequency, value), at most k items
    for value, freq in count.items():
        heapq.heappush(heap, (freq, value))
        if len(heap) > k:
            heapq.heappop(heap)  # drop the least frequent
    return [value for _, value in heap]
`,
    tests: [
      { args: "[1, 1, 1, 2, 2, 3], 2", visible: true, note: "example 1" },
      { args: "[1], 1", visible: true, note: "example 2" },
      { args: "[4, 4, 5, 5, 5, 6], 1", visible: true, note: "example 3" },
      { args: "[7, 8, 9], 3", note: "every value" },
      { args: "[-1, -1, -2], 1", note: "negatives" },
      { args: "[3, 3, 3, 2, 2, 1, 4, 4, 4, 4], 2", note: "four values" },
      { args: "[5, 5, 6, 6, 6, 7, 7, 7, 7], 3", note: "all three values" },
      { args: "[0, 0, 1], 1", note: "zeros" },
      { gen: "nums = [v for v in range(1, 401) for _ in range(v)]\nrandom.shuffle(nums)\nargs = (nums, 10)", large: true, note: "80,200 values, every count different" },
      { gen: "nums = [v for v in range(50000) for _ in range(1 + (v < 5))]\nrandom.shuffle(nums)\nargs = (nums, 5)", large: true, note: "50,000 distinct values, 5 twice" },
    ],
  },
  hints: [
    "First count. Then: how do you pick the k biggest counts without sorting all of them?",
    "Count with a dictionary. Keep a **min-heap of size k** of (count, value): push each pair and pop the smallest whenever the heap grows past k. What's left are the k most frequent.",
    "count = Counter(nums)\nfor value, freq in count.items():\n    push (freq, value)\n    if len(heap) > k: pop\nreturn the values in the heap",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count, then sort all distinct values by count."],
      code: `def top_k_frequent(nums: list[int], k: int) -> list[int]:
    count = Counter(nums)
    return sorted(count, key=lambda v: -count[v])[:k]
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Sorts every distinct value when only k are needed.",
    },
    {
      name: "Better",
      idea: ["**Bucket sort by count.** Counts are between 1 and n, so put each value in bucket[count] and read buckets from the top."],
      code: `def top_k_frequent(nums: list[int], k: int) -> list[int]:
    count = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for value, freq in count.items():
        buckets[freq].append(value)
    out = []
    for freq in range(len(nums), 0, -1):
        out.extend(buckets[freq])
        if len(out) >= k:
            return out[:k]
    return out
`,
      time: "O(n)",
      space: "O(n)",
      why: "Linear time; the heap version is the one that works for streams.",
    },
    {
      name: "Optimal",
      idea: ["**Min-heap of size k.** The heap's smallest count is the bar to clear; anything below it is dropped."],
      code: `def top_k_frequent(nums: list[int], k: int) -> list[int]:
    count = Counter(nums)
    heap = []  # min-heap of (frequency, value), at most k items
    for value, freq in count.items():
        heapq.heappush(heap, (freq, value))
        if len(heap) > k:
            heapq.heappop(heap)  # drop the least frequent
    return [value for _, value in heap]
`,
      time: "O(n log k)",
      space: "O(n)",
      why: "`heapq.nlargest(k, count, key=count.get)` does the same in one line.",
    },
  ],
  vizInput: "[1, 1, 1, 2, 2, 3], 2",
};

export default content;
