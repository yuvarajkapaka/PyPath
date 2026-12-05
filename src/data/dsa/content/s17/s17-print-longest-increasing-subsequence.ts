import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-print-longest-increasing-subsequence",
  story: "Not just how long the best winning streak could be, but which games were in it.",
  task: [
    "Return one longest strictly increasing subsequence of `nums` itself (as a list of values in order). Any longest one is accepted.",
  ],
  examples: [
    { input: "nums = [10, 9, 2, 5, 3, 7, 101, 18]", output: "[2, 3, 7, 18]", why: "For example [2, 3, 7, 18]." },
    { input: "nums = [5, 4, 11, 1, 16, 8]", output: "[4, 11, 16]", why: "For example [5, 11, 16]." },
    { input: "nums = [3]", output: "[3]", why: "One number: [3]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def print_lis(nums: list[int]) -> list[int]:
    # Return one longest strictly increasing subsequence.
    pass
`,
  judge: {
    mode: "custom",
    fn: "print_lis",
    complexity: "O(n log n)",
    checker: `def check(args, result, expected):
    nums = args[0]
    if not isinstance(result, list) or len(result) != len(expected):
        return f"The longest increasing subsequence here has length {len(expected)}."
    if any(b <= a for a, b in zip(result, result[1:])):
        return "Your sequence isn't strictly increasing."
    it = iter(nums)
    if not all(any(x == y for y in it) for x in result):
        return "Your sequence isn't a subsequence of nums (keep the original order)."
    return True
`,
    reference: `def print_lis(nums: list[int]) -> list[int]:
    from bisect import bisect_left

    tails, tail_idx = [], []  # tail values and the indices they came from
    parent = [-1] * len(nums)
    for i, x in enumerate(nums):
        k = bisect_left(tails, x)
        if k > 0:
            parent[i] = tail_idx[k - 1]  # the element before x in its subsequence
        if k == len(tails):
            tails.append(x)
            tail_idx.append(i)
        else:
            tails[k], tail_idx[k] = x, i
    out = []
    i = tail_idx[-1]
    while i != -1:
        out.append(nums[i])
        i = parent[i]
    return out[::-1]
`,
    tests: [
      { args: "[10, 9, 2, 5, 3, 7, 101, 18]", visible: true, note: "example 1" },
      { args: "[5, 4, 11, 1, 16, 8]", visible: true, note: "example 2" },
      { args: "[3]", visible: true, note: "example 3" },
      { args: "[1, 2, 3]", note: "increasing" },
      { args: "[3, 2, 1]", note: "decreasing" },
      { args: "[2, 2, 2]", note: "all equal" },
      { args: "[1, 9, 2, 8, 3, 7, 4]", note: "a slow climb" },
      { args: "[0, 8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15]", note: "sixteen numbers" },
      { gen: "args = ([random.randint(0, 1000000000) for _ in range(100000)],)", large: true, note: "100,000 random numbers" },
      { gen: "args = ([random.randint(0, 1000000) for _ in range(3000)],)", large: true, note: "3,000 random numbers" },
    ],
  },
  hints: [
    "Run an LIS algorithm, but remember for each element which element came before it in its best subsequence.",
    "With the O(n²) DP, store `prev[i]` = the j that gave lis[i]. With the binary-search version, store the index of each tail, and set each element's parent to the tail one length shorter. Follow parents back from the end.",
    "for each x: k = bisect_left(tails, x); parent[i] = index of tails[k-1]\nupdate tails / tail indices\nwalk parents from the last tail; reverse",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["O(n²) DP with predecessor links."],
      code: `def print_lis(nums: list[int]) -> list[int]:
    n = len(nums)
    lis, prev = [1] * n, [-1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i] and lis[j] + 1 > lis[i]:
                lis[i], prev[i] = lis[j] + 1, j
    i = max(range(n), key=lis.__getitem__)
    out = []
    while i != -1:
        out.append(nums[i])
        i = prev[i]
    return out[::-1]
`,
      time: "O(n²)",
      space: "O(n)",
      why: "The standard way to recover the sequence.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Patience sorting with parent pointers.** Each element links to the current tail one length shorter."],
      code: `def print_lis(nums: list[int]) -> list[int]:
    from bisect import bisect_left

    tails, tail_idx = [], []  # tail values and the indices they came from
    parent = [-1] * len(nums)
    for i, x in enumerate(nums):
        k = bisect_left(tails, x)
        if k > 0:
            parent[i] = tail_idx[k - 1]  # the element before x in its subsequence
        if k == len(tails):
            tails.append(x)
            tail_idx.append(i)
        else:
            tails[k], tail_idx[k] = x, i
    out = []
    i = tail_idx[-1]
    while i != -1:
        out.append(nums[i])
        i = parent[i]
    return out[::-1]
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Reconstruction costs only an extra array.",
    },
  ],
  vizInput: "[10, 9, 2, 5, 3, 7, 101, 18]",
};

export default content;
