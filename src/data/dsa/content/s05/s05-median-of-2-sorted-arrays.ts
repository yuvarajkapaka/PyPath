import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-median-of-2-sorted-arrays",
  story: "Two sorted class lists of heights, merged in your head: what's the middle height of everyone together?",
  task: [
    "Given two sorted lists `a` and `b`, return the **median** of all their numbers combined, as a float.",
    "Aim for O(log(min(m, n))).",
  ],
  examples: [
    { input: "a = [1, 3], b = [2]", output: "2.0", why: "Combined 1, 2, 3: median 2." },
    { input: "a = [1, 2], b = [3, 4]", output: "2.5", why: "(2 + 3) / 2 = 2.5." },
    { input: "a = [], b = [7]", output: "7.0", why: "One list can be empty." },
  ],
  constraints: ["0 ≤ m, n ≤ 10⁶", "1 ≤ m + n"],
  starter: `def find_median(a: list[int], b: list[int]) -> float:
    # Return the median of the combined sorted lists.
    pass
`,
  judge: {
    mode: "float",
    fn: "find_median",
    complexity: "O(log min(m, n))",
    reference: `def find_median(a: list[int], b: list[int]) -> float:
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    inf = float("inf")
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        a_left = a[i - 1] if i > 0 else -inf
        a_right = a[i] if i < m else inf
        b_left = b[j - 1] if j > 0 else -inf
        b_right = b[j] if j < n else inf
        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1
    return 0.0
`,
    tests: [
      { args: "[1, 3], [2]", visible: true, note: "example 1 – odd total" },
      { args: "[1, 2], [3, 4]", visible: true, note: "example 2 – even total" },
      { args: "[], [7]", visible: true, note: "example 3 – one empty" },
      { args: "[2], []", note: "the other empty" },
      { args: "[1, 1], [1, 1]", note: "all equal" },
      { args: "[5, 6, 7], [1, 2]", note: "b entirely before a" },
      { args: "[-5, 3, 6, 12, 15], [-12, -10, -6, -3, 4, 10]", note: "interleaved" },
      { gen: "a = sorted(random.randint(-10**9, 10**9) for _ in range(10**6))\nb = sorted(random.randint(-10**9, 10**9) for _ in range(999999))\nargs = (a, b)", large: true, note: "two lists of a million" },
      { gen: "args = (list(range(10**6)), [10**7])", large: true, note: "a million and one" },
    ],
  },
  hints: [
    "Merging is O(m + n). Instead, think about *where to cut* each list so the left parts together hold half the numbers.",
    "Binary search a cut `i` in the shorter list; the cut in the other is `j = half - i`. The cut is right when `a[i-1] <= b[j]` and `b[j-1] <= a[i]`. Then the median comes from the four border values.",
    "make a the shorter list; half = (m + n + 1) // 2\nbinary search i in 0..m, j = half - i\n    borders: aL, aR, bL, bR (use ±inf off the ends)\n    aL <= bR and bL <= aR: answer from max(aL, bL) / min(aR, bR)\n    aL > bR: hi = i - 1   else: lo = i + 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Merge both lists and take the middle."],
      code: `def find_median(a: list[int], b: list[int]) -> float:
    merged = sorted(a + b)
    n = len(merged)
    if n % 2:
        return float(merged[n // 2])
    return (merged[n // 2 - 1] + merged[n // 2]) / 2
`,
      time: "O((m + n) log(m + n))",
      space: "O(m + n)",
    },
    {
      name: "Better",
      idea: ["Two-pointer merge, stopping at the middle without storing anything."],
      code: `def find_median(a: list[int], b: list[int]) -> float:
    total = len(a) + len(b)
    i = j = 0
    prev = cur = 0
    for _ in range(total // 2 + 1):
        prev = cur
        if j >= len(b) or (i < len(a) and a[i] <= b[j]):
            cur = a[i]
            i += 1
        else:
            cur = b[j]
            j += 1
    return float(cur) if total % 2 else (prev + cur) / 2
`,
      time: "O(m + n)",
      space: "O(1)",
      why: "No merged copy.",
    },
    {
      name: "Optimal",
      idea: ["**Binary search on the partition.** Cut both lists so the left sides together hold half of everything and every left value ≤ every right value. Search only the shorter list.", "Borders off the end of a list are −∞ or +∞, which keeps the comparisons simple."],
      code: `def find_median(a: list[int], b: list[int]) -> float:
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    inf = float("inf")
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        a_left = a[i - 1] if i > 0 else -inf
        a_right = a[i] if i < m else inf
        b_left = b[j - 1] if j > 0 else -inf
        b_right = b[j] if j < n else inf
        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1
    return 0.0
`,
      time: "O(log min(m, n))",
      space: "O(1)",
      why: "About 20 steps for a million items. A classic hard interview question.",
    },
  ],
  vizInput: "[1, 3], [2]",
};

export default content;
