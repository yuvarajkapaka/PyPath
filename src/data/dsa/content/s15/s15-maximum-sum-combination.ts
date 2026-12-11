import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-maximum-sum-combination",
  story: "Two menus of dishes with tastiness scores: list the k best pairs of one dish from each menu.",
  task: [
    "Given two lists `a` and `b` of the same length n, consider all n² sums `a[i] + b[j]`. Return the `k` largest sums in descending order.",
  ],
  examples: [
    { input: "a = [3, 2], b = [1, 4], k = 2", output: "[7, 6]", why: "Sums: 3+4 = 7, 2+4 = 6, 3+1 = 4, 2+1 = 3." },
    { input: "a = [1, 4, 2, 3], b = [2, 5, 1, 6], k = 4", output: "[10, 9, 9, 8]", why: "10, 9, 9, 8." },
    { input: "a = [5], b = [5], k = 1", output: "[10]", why: "Only one pair." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "1 ≤ k ≤ min(n², 10⁵)"],
  starter: `def max_sum_combinations(a: list[int], b: list[int], k: int) -> list[int]:
    # Return the k largest sums a[i] + b[j], largest first.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_sum_combinations",
    complexity: "O(n log n + k log k)",
    reference: `def max_sum_combinations(a: list[int], b: list[int], k: int) -> list[int]:
    a = sorted(a, reverse=True)
    b = sorted(b, reverse=True)
    heap = [(-(a[0] + b[0]), 0, 0)]
    seen = {(0, 0)}
    out = []
    while len(out) < k:
        s, i, j = heapq.heappop(heap)
        out.append(-s)
        for ni, nj in ((i + 1, j), (i, j + 1)):  # the two next-best neighbours
            if ni < len(a) and nj < len(b) and (ni, nj) not in seen:
                seen.add((ni, nj))
                heapq.heappush(heap, (-(a[ni] + b[nj]), ni, nj))
    return out
`,
    tests: [
      { args: "[3, 2], [1, 4], 2", visible: true, note: "example 1" },
      { args: "[1, 4, 2, 3], [2, 5, 1, 6], 4", visible: true, note: "example 2" },
      { args: "[5], [5], 1", visible: true, note: "example 3" },
      { args: "[1, 2], [3, 4], 4", note: "every pair" },
      { args: "[0, 0, 0], [0, 0, 0], 5", note: "all zeros" },
      { args: "[-1, -2], [-3, -4], 3", note: "negatives" },
      { args: "[10, 1, 1], [10, 1, 1], 3", note: "one big pair" },
      { args: "[4, 4, 4], [1, 2, 3], 6", note: "duplicates in a" },
      { gen: "args = ([random.randint(1, 10**9) for _ in range(10**5)], [random.randint(1, 10**9) for _ in range(10**5)], 10**5)", large: true, note: "n = 100,000, k = 100,000" },
      { gen: "args = ([1] * 10**5, [1] * 10**5, 10**5)", large: true, note: "all equal, k = 100,000" },
    ],
  },
  hints: [
    "Sort both lists from largest to smallest. Where is the largest sum, and what could the next one be?",
    "The best sum is a[0] + b[0]. After using (i, j), the next candidates are (i + 1, j) and (i, j + 1). Keep candidates in a max-heap and remember which index pairs you've already added.",
    "sort a and b descending\nheap = [(a[0] + b[0], 0, 0)]; seen = {(0, 0)}\nrepeat k times:\n    pop the best (i, j) into out\n    push (i + 1, j) and (i, j + 1) if new",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Look at every pair and keep the k largest sums in a small min-heap."],
      code: `def max_sum_combinations(a: list[int], b: list[int], k: int) -> list[int]:
    best = []  # min-heap of the k largest sums seen so far
    for x in a:
        for y in b:
            if len(best) < k:
                heapq.heappush(best, x + y)
            elif x + y > best[0]:
                heapq.heapreplace(best, x + y)
    return sorted(best, reverse=True)
`,
      time: "O(n² log k)",
      space: "O(k)",
      why: "Looks at all n² pairs: 10¹⁰ of them for n = 10⁵.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Best-first search on the sorted grid.** Only the frontier of the k best pairs ever enters the heap."],
      code: `def max_sum_combinations(a: list[int], b: list[int], k: int) -> list[int]:
    a = sorted(a, reverse=True)
    b = sorted(b, reverse=True)
    heap = [(-(a[0] + b[0]), 0, 0)]
    seen = {(0, 0)}
    out = []
    while len(out) < k:
        s, i, j = heapq.heappop(heap)
        out.append(-s)
        for ni, nj in ((i + 1, j), (i, j + 1)):  # the two next-best neighbours
            if ni < len(a) and nj < len(b) and (ni, nj) not in seen:
                seen.add((ni, nj))
                heapq.heappush(heap, (-(a[ni] + b[nj]), ni, nj))
    return out
`,
      time: "O(n log n + k log k)",
      space: "O(k)",
      why: "The same frontier idea finds the k-th smallest item in a sorted matrix.",
    },
  ],
  vizInput: "[1, 4, 2, 3], [2, 5, 1, 6], 4",
};

export default content;
