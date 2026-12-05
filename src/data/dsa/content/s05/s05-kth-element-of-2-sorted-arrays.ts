import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-kth-element-of-2-sorted-arrays",
  story: "Two sorted leaderboards from two servers: who's k-th overall without building the combined board?",
  task: [
    "Given two sorted lists `a` and `b` and an integer `k` (1-based), return the k-th smallest number of the two lists combined.",
  ],
  examples: [
    { input: "a = [2, 3, 6, 7, 9], b = [1, 4, 8, 10], k = 5", output: "6", why: "Combined: 1 2 3 4 6 … the 5th is 6." },
    { input: "a = [100, …], b = [72, …], k = 7", output: "256", why: "The 7th is 256." },
    { input: "a = [1], b = [2], k = 2", output: "2", why: "2." },
  ],
  constraints: ["0 ≤ m, n ≤ 10⁶", "1 ≤ k ≤ m + n"],
  starter: `def kth_element(a: list[int], b: list[int], k: int) -> int:
    # Return the k-th smallest (1-based) of both lists combined.
    pass
`,
  judge: {
    mode: "exact",
    fn: "kth_element",
    complexity: "O(log min(m, n))",
    reference: `def kth_element(a: list[int], b: list[int], k: int) -> int:
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    inf = float("inf")
    lo, hi = max(0, k - n), min(k, m)
    while lo <= hi:
        i = (lo + hi) // 2
        j = k - i
        a_left = a[i - 1] if i > 0 else -inf
        a_right = a[i] if i < m else inf
        b_left = b[j - 1] if j > 0 else -inf
        b_right = b[j] if j < n else inf
        if a_left <= b_right and b_left <= a_right:
            return max(a_left, b_left)
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1
    return -1
`,
    tests: [
      { args: "[2, 3, 6, 7, 9], [1, 4, 8, 10], 5", visible: true, note: "example 1" },
      { args: "[100, 112, 256, 349, 770], [72, 86, 113, 119, 265, 445, 892], 7", visible: true, note: "example 2" },
      { args: "[1], [2], 2", visible: true, note: "example 3" },
      { args: "[], [4, 5], 1", note: "one empty" },
      { args: "[1, 2], [3, 4], 4", note: "the very last" },
      { args: "[1, 2], [3, 4], 1", note: "the very first" },
      { args: "[5, 5], [5], 3", note: "all equal" },
      { gen: "a = sorted(random.randint(0, 10**9) for _ in range(10**6))\nb = sorted(random.randint(0, 10**9) for _ in range(10**6))\nargs = (a, b, 1234567)", large: true, note: "two lists of a million" },
    ],
  },
  hints: [
    "Same trick as the median: choose how many of the first k come from `a`.",
    "If `i` items come from `a`, then `k - i` come from `b`. Binary search `i` in `[max(0, k - n), min(k, m)]` until the borders are in order; the answer is the bigger left border.",
    "lo, hi = max(0, k - n), min(k, m)\nwhile lo <= hi:\n    i = (lo + hi) // 2; j = k - i\n    borders aL, aR, bL, bR\n    aL <= bR and bL <= aR: return max(aL, bL)\n    aL > bR: hi = i - 1   else: lo = i + 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Merge and index."],
      code: `def kth_element(a: list[int], b: list[int], k: int) -> int:
    return sorted(a + b)[k - 1]
`,
      time: "O((m + n) log(m + n))",
      space: "O(m + n)",
    },
    {
      name: "Better",
      idea: ["Two-pointer walk for k steps."],
      code: `def kth_element(a: list[int], b: list[int], k: int) -> int:
    i = j = 0
    cur = 0
    for _ in range(k):
        if j >= len(b) or (i < len(a) and a[i] <= b[j]):
            cur = a[i]
            i += 1
        else:
            cur = b[j]
            j += 1
    return cur
`,
      time: "O(k)",
      space: "O(1)",
      why: "No copy, but still linear.",
    },
    {
      name: "Optimal",
      idea: ["Binary search the split, exactly like the median problem with k in place of half."],
      code: `def kth_element(a: list[int], b: list[int], k: int) -> int:
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    inf = float("inf")
    lo, hi = max(0, k - n), min(k, m)
    while lo <= hi:
        i = (lo + hi) // 2
        j = k - i
        a_left = a[i - 1] if i > 0 else -inf
        a_right = a[i] if i < m else inf
        b_left = b[j - 1] if j > 0 else -inf
        b_right = b[j] if j < n else inf
        if a_left <= b_right and b_left <= a_right:
            return max(a_left, b_left)
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1
    return -1
`,
      time: "O(log min(m, n))",
      space: "O(1)",
      why: "Logarithmic whatever k is.",
    },
  ],
  vizInput: "[2, 3, 6, 7, 9], [1, 4, 8, 10], 5",
};

export default content;
