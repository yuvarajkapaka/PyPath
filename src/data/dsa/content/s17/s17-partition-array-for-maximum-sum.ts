import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-partition-array-for-maximum-sum",
  story: "Grouping consecutive workers into teams of at most k, where every member of a team is paid the team's top rate. Maximise the total payroll.",
  task: [
    "Split `arr` into contiguous pieces of length at most `k`. Each piece then becomes its maximum value repeated. Return the largest possible sum of the result.",
  ],
  examples: [
    { input: "arr = [1, 15, 7, 9, 2, 5, 10], k = 3", output: "84", why: "[15, 15, 15, 9, 10, 10, 10] sums to 84." },
    { input: "arr = [1, 4, 1, 5, 7, 3, 6, 1, 9, 9, 3], k = 4", output: "83", why: "83." },
    { input: "arr = [1], k = 1", output: "1", why: "One element: 1." },
  ],
  constraints: ["1 ≤ n ≤ 10⁴", "1 ≤ k ≤ 100", "0 ≤ arr[i] ≤ 10⁹"],
  starter: `def max_sum_after_partitioning(arr: list[int], k: int) -> int:
    # Return the best sum after partitioning into pieces of at most k.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_sum_after_partitioning",
    complexity: "O(n · k)",
    reference: `def max_sum_after_partitioning(arr: list[int], k: int) -> int:
    n = len(arr)
    best = [0] * (n + 1)  # best[i]: answer for the first i elements
    for i in range(1, n + 1):
        top = 0
        for size in range(1, min(k, i) + 1):  # the last piece is arr[i - size : i]
            top = max(top, arr[i - size])
            best[i] = max(best[i], best[i - size] + top * size)
    return best[n]
`,
    tests: [
      { args: "[1, 15, 7, 9, 2, 5, 10], 3", visible: true, note: "example 1" },
      { args: "[1, 4, 1, 5, 7, 3, 6, 1, 9, 9, 3], 4", visible: true, note: "example 2" },
      { args: "[1], 1", visible: true, note: "example 3" },
      { args: "[5, 1, 1], 1", note: "k = 1: unchanged" },
      { args: "[1, 2, 3], 3", note: "one piece" },
      { args: "[0, 0, 0], 2", note: "zeros" },
      { args: "[3, 9, 1, 1, 9], 2", note: "two peaks" },
      { gen: "args = ([random.randint(0, 10**9) for _ in range(10**4)], 100)", large: true, note: "10,000 values, k = 100" },
      { gen: "args = ([random.randint(0, 100) for _ in range(30)], 5)", large: true, note: "30 values (too many partitions)" },
    ],
  },
  hints: [
    "Decide the **last** piece: it has some length between 1 and k.",
    "`best[i] = max over size of best[i − size] + size · max(arr[i − size : i])`. Track the running max as size grows.",
    "for i in 1..n:\n    top = 0\n    for size in 1..min(k, i): top = max(top, arr[i-size]); best[i] = max(best[i], best[i-size] + top*size)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every way to cut the array."],
      code: `def max_sum_after_partitioning(arr: list[int], k: int) -> int:
    best = 0
    stack = [(0, 0)]  # start of the next piece, sum so far
    while stack:
        i, total = stack.pop()
        if i == len(arr):
            best = max(best, total)
            continue
        top = 0
        for size in range(1, min(k, len(arr) - i) + 1):
            top = max(top, arr[i + size - 1])
            stack.append((i + size, total + top * size))
    return best
`,
      time: "O(kⁿ)",
      space: "O(n · k)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Front partition DP over the last piece's length.**"],
      code: `def max_sum_after_partitioning(arr: list[int], k: int) -> int:
    n = len(arr)
    best = [0] * (n + 1)  # best[i]: answer for the first i elements
    for i in range(1, n + 1):
        top = 0
        for size in range(1, min(k, i) + 1):  # the last piece is arr[i - size : i]
            top = max(top, arr[i - size])
            best[i] = max(best[i], best[i - size] + top * size)
    return best[n]
`,
      time: "O(n · k)",
      space: "O(n)",
      why: "The same 'choose the last piece' structure as Palindrome Partitioning.",
    },
  ],
  vizInput: "[1, 15, 7, 9, 2, 5, 10], 3",
};

export default content;
