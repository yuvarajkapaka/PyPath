import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-find-row-with-maximum-1s",
  story: "Seats in a cinema, each row filled from the right: which row sold the most tickets?",
  task: [
    "Given an `n × m` grid of 0s and 1s where **each row is sorted** (all 0s, then all 1s), return the index of the row with the most 1s.",
    "On a tie, return the smallest index. If no row has a 1, return `-1`.",
  ],
  examples: [
    { input: "grid = [[0, 0, 1], [0, 1, 1], [0, 0, 0]]", output: "1", why: "Row 1 has two 1s." },
    { input: "grid = [[0, 0], [0, 0]]", output: "-1", why: "No 1s anywhere." },
    { input: "grid = [[0, 1], [0, 1]]", output: "0", why: "A tie: the first row wins." },
  ],
  constraints: ["1 ≤ n, m ≤ 1000", "each row sorted"],
  starter: `def row_with_max_ones(grid: list[list[int]]) -> int:
    # Return the index of the row with the most 1s (first on ties), or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "row_with_max_ones",
    complexity: "O(n + m)",
    reference: `def row_with_max_ones(grid: list[list[int]]) -> int:
    m = len(grid[0])
    best, col = -1, m
    for r, row in enumerate(grid):
        while col > 0 and row[col - 1] == 1:
            col -= 1
            best = r
    return best
`,
    tests: [
      { args: "[[0, 0, 1], [0, 1, 1], [0, 0, 0]]", visible: true, note: "example 1" },
      { args: "[[0, 0], [0, 0]]", visible: true, note: "example 2 – no 1s" },
      { args: "[[0, 1], [0, 1]]", visible: true, note: "example 3 – a tie" },
      { args: "[[1]]", note: "a single 1" },
      { args: "[[0]]", note: "a single 0" },
      { args: "[[0, 0, 0], [0, 0, 0], [1, 1, 1]]", note: "the last row" },
      { args: "[[1, 1], [0, 1], [1, 1]]", note: "a full row first" },
      { gen: "g = []\nfor _ in range(1000):\n    k = random.randint(0, 1000)\n    g.append([0] * (1000 - k) + [1] * k)\nargs = (g,)", large: true, note: "1000 × 1000" },
    ],
  },
  hints: [
    "Each row is sorted, so the number of 1s is `m` minus the position of the first 1.",
    "Option 1: a lower bound for 1 in each row (O(n log m)). Option 2: start at the top-right corner. Move left while you see a 1 (and remember this row); move down when you see a 0.",
    "best, col = -1, m\nfor r, row in enumerate(grid):\n    while col > 0 and row[col - 1] == 1:\n        col -= 1; best = r\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count the 1s in every row with `sum`."],
      code: `def row_with_max_ones(grid: list[list[int]]) -> int:
    best, most = -1, 0
    for r, row in enumerate(grid):
        if sum(row) > most:
            best, most = r, sum(row)
    return best
`,
      time: "O(n · m)",
      space: "O(1)",
    },
    {
      name: "Better",
      idea: ["Binary search each row for its first 1."],
      code: `from bisect import bisect_left


def row_with_max_ones(grid: list[list[int]]) -> int:
    best, most = -1, 0
    for r, row in enumerate(grid):
        ones = len(row) - bisect_left(row, 1)
        if ones > most:
            best, most = r, ones
    return best
`,
      time: "O(n log m)",
      space: "O(1)",
      why: "Uses the sorted rows.",
    },
    {
      name: "Optimal",
      idea: ["**Staircase walk.** The column pointer only moves left, and the row pointer only moves down, so the total work is n + m steps.", "Moving left only on a *strictly* longer run keeps the earliest row on ties."],
      code: `def row_with_max_ones(grid: list[list[int]]) -> int:
    m = len(grid[0])
    best, col = -1, m
    for r, row in enumerate(grid):
        while col > 0 and row[col - 1] == 1:
            col -= 1
            best = r
    return best
`,
      time: "O(n + m)",
      space: "O(1)",
      why: "At most 2000 steps for a 1000 × 1000 grid.",
    },
  ],
  vizInput: "[[0, 0, 1], [0, 1, 1], [0, 0, 0]]",
};

export default content;
