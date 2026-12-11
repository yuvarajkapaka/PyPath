import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-number-of-greater-elements-to-the-right",
  story: "For a few chosen days, how many later days were hotter?",
  task: [
    "For each index in `queries`, return how many values to the **right** of `nums[index]` are **strictly greater** than it.",
  ],
  examples: [
    { input: "nums = [3, 4, 2, 7, 5, 8, 10, 6], queries = [0, 5]", output: "[6, 1]", why: "After 3: 4, 7, 5, 8, 10, 6 (6 values). After 8: just 10." },
    { input: "nums = [1, 2, 3], queries = [0, 1, 2]", output: "[2, 1, 0]", why: "2, 1, 0." },
    { input: "nums = [5, 5, 5], queries = [0]", output: "[0]", why: "Equal values don't count." },
  ],
  constraints: ["1 ≤ n, q ≤ 10⁵", "0 ≤ queries[i] < n"],
  starter: `def count_greater_right(nums: list[int], queries: list[int]) -> list[int]:
    # For each queried index, count bigger values to its right.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_greater_right",
    complexity: "O((n + q) log n)",
    reference: `def count_greater_right(nums: list[int], queries: list[int]) -> list[int]:
    # Fenwick tree over value ranks, filled from the right.
    ranks = {v: r + 1 for r, v in enumerate(sorted(set(nums)))}
    m = len(ranks)
    tree = [0] * (m + 1)

    def add(i: int) -> None:
        while i <= m:
            tree[i] += 1
            i += i & -i

    def count_upto(i: int) -> int:  # how many seen values have rank <= i
        s = 0
        while i > 0:
            s += tree[i]
            i -= i & -i
        return s

    greater = [0] * len(nums)
    seen = 0
    for i in range(len(nums) - 1, -1, -1):
        r = ranks[nums[i]]
        greater[i] = seen - count_upto(r)  # seen so far, minus those <= nums[i]
        add(r)
        seen += 1
    return [greater[i] for i in queries]
`,
    tests: [
      { args: "[3, 4, 2, 7, 5, 8, 10, 6], [0, 5]", visible: true, note: "example 1" },
      { args: "[1, 2, 3], [0, 1, 2]", visible: true, note: "example 2" },
      { args: "[5, 5, 5], [0]", visible: true, note: "example 3 – equal values" },
      { args: "[9], [0]", note: "one item" },
      { args: "[3, 2, 1], [0, 1, 2]", note: "decreasing" },
      { args: "[1, 3, 2, 3, 1], [0, 2, 4]", note: "duplicates" },
      { args: "[-5, 0, -5, 5], [0, 1, 2, 3]", note: "negatives" },
      { args: "[2, 1, 2, 1], [1, 1, 3]", note: "a repeated query" },
      { gen: "n = 10**5\nargs = ([random.randint(1, 10**9) for _ in range(n)], [random.randrange(n) for _ in range(n)])", large: true, note: "100,000 values and queries" },
      { gen: "n = 10**5\nargs = (list(range(n)), list(range(n)))", large: true, note: "100,000 increasing values, every index queried" },
    ],
  },
  hints: [
    "With a few queries, a scan per query is fine. What if every index is queried?",
    "Answer for every index at once, from the right: keep a structure of the values seen so far that can count how many are greater than x. A Fenwick (binary indexed) tree over value ranks does each add and count in O(log n). Merge sort counting works too.",
    "rank the values\nfor i from n - 1 down to 0:\n    greater[i] = seen - count(rank <= rank(nums[i]))\n    add rank(nums[i]); seen += 1\nreturn [greater[i] for i in queries]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each query, scan everything to its right and count."],
      code: `def count_greater_right(nums: list[int], queries: list[int]) -> list[int]:
    out = []
    for i in queries:
        out.append(sum(1 for v in nums[i + 1:] if v > nums[i]))
    return out
`,
      time: "O(n · q)",
      space: "O(n)",
      why: "Fine for a handful of queries; 10⁵ queries on 10⁵ values is 10¹⁰ steps.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Fenwick tree over ranks.** Precompute the answer for every index in one right-to-left pass, then look up the queries."],
      code: `def count_greater_right(nums: list[int], queries: list[int]) -> list[int]:
    # Fenwick tree over value ranks, filled from the right.
    ranks = {v: r + 1 for r, v in enumerate(sorted(set(nums)))}
    m = len(ranks)
    tree = [0] * (m + 1)

    def add(i: int) -> None:
        while i <= m:
            tree[i] += 1
            i += i & -i

    def count_upto(i: int) -> int:  # how many seen values have rank <= i
        s = 0
        while i > 0:
            s += tree[i]
            i -= i & -i
        return s

    greater = [0] * len(nums)
    seen = 0
    for i in range(len(nums) - 1, -1, -1):
        r = ranks[nums[i]]
        greater[i] = seen - count_upto(r)  # seen so far, minus those <= nums[i]
        add(r)
        seen += 1
    return [greater[i] for i in queries]
`,
      time: "O((n + q) log n)",
      space: "O(n)",
      why: "The same counting trick as Count Inversions.",
    },
  ],
  vizInput: "[3, 4, 2, 7, 5, 8, 10, 6], [0, 5]",
};

export default content;
