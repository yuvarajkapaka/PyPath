import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-replace-elements-by-their-rank",
  story: "Turning exam marks into class positions: the lowest mark is rank 1, and equal marks share a rank.",
  task: [
    "Replace every value with its **rank**: the smallest value gets rank 1, the next distinct value rank 2, and so on. Equal values get the same rank. Return the list of ranks.",
  ],
  examples: [
    { input: "nums = [40, 10, 20, 30]", output: "[4, 1, 2, 3]", why: "10 → 1, 20 → 2, 30 → 3, 40 → 4." },
    { input: "nums = [100, 100, 100]", output: "[1, 1, 1]", why: "All equal: all rank 1." },
    { input: "nums = [37, 12, 28, 9, 100, 56, 80, 5, 12]", output: "[5, 3, 4, 2, 8, 6, 7, 1, 3]", why: "Both 12s share rank 3." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "−10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def rank_transform(nums: list[int]) -> list[int]:
    # Return each value's rank (1 = smallest, ties share).
    pass
`,
  judge: {
    mode: "exact",
    fn: "rank_transform",
    complexity: "O(n log n)",
    reference: `def rank_transform(nums: list[int]) -> list[int]:
    heap = list(set(nums))  # each distinct value once
    heapq.heapify(heap)
    rank = {}
    r = 1
    while heap:
        rank[heapq.heappop(heap)] = r  # popped smallest first
        r += 1
    return [rank[x] for x in nums]
`,
    tests: [
      { args: "[40, 10, 20, 30]", visible: true, note: "example 1" },
      { args: "[100, 100, 100]", visible: true, note: "example 2 – all equal" },
      { args: "[37, 12, 28, 9, 100, 56, 80, 5, 12]", visible: true, note: "example 3 – ties" },
      { args: "[]", note: "empty" },
      { args: "[7]", note: "one item" },
      { args: "[-5, 0, -5, 5]", note: "negatives" },
      { args: "[3, 2, 1]", note: "decreasing" },
      { args: "[1, 1, 2, 2, 3, 3]", note: "pairs" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**5)],)", large: true, note: "100,000 random values" },
      { gen: "args = ([random.randint(1, 100) for _ in range(10**5)],)", large: true, note: "100,000 values, many ties" },
    ],
  },
  hints: [
    "The rank of x is 1 + the number of **distinct** values smaller than x.",
    "Take the distinct values in increasing order (sort them, or pop them from a min-heap) and number them 1, 2, 3, …. Then look each value up.",
    "order = sorted(set(nums))  # or pop from a min-heap\nrank = {v: i + 1 for i, v in enumerate(order)}\nreturn [rank[x] for x in nums]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each value, count the distinct values smaller than it."],
      code: `def rank_transform(nums: list[int]) -> list[int]:
    distinct = set(nums)
    return [1 + sum(1 for v in distinct if v < x) for x in nums]
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Counts the smaller values again for every item.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Number the distinct values in order.** A min-heap pops them smallest first (sorting the set does the same)."],
      code: `def rank_transform(nums: list[int]) -> list[int]:
    heap = list(set(nums))  # each distinct value once
    heapq.heapify(heap)
    rank = {}
    r = 1
    while heap:
        rank[heapq.heappop(heap)] = r  # popped smallest first
        r += 1
    return [rank[x] for x in nums]
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "The dictionary makes each lookup O(1).",
    },
  ],
  vizInput: "[40, 10, 20, 30]",
};

export default content;
