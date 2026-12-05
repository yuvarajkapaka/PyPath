import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-grid-unique-paths",
  story: "A delivery robot in a city of m × n blocks may only drive right or down. How many different routes lead from the top-left to the bottom-right corner?",
  task: [
    "Return the number of paths from the top-left to the bottom-right cell of an `m × n` grid, moving only right or down.",
  ],
  examples: [
    { input: "m = 3, n = 7", output: "28", why: "28 paths." },
    { input: "m = 3, n = 2", output: "3", why: "3 paths." },
    { input: "m = 1, n = 1", output: "1", why: "1 (stay put)." },
  ],
  constraints: ["1 ≤ m, n ≤ 100"],
  starter: `def unique_paths(m: int, n: int) -> int:
    # Return the number of right/down paths.
    pass
`,
  judge: {
    mode: "exact",
    fn: "unique_paths",
    complexity: "O(m · n)",
    reference: `def unique_paths(m: int, n: int) -> int:
    row = [1] * n  # paths to each cell of the current row
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]  # from above (old row[c]) + from the left
    return row[-1]
`,
    tests: [
      { args: "3, 7", visible: true, note: "example 1" },
      { args: "3, 2", visible: true, note: "example 2" },
      { args: "1, 1", visible: true, note: "example 3" },
      { args: "1, 10", note: "one row" },
      { args: "10, 1", note: "one column" },
      { args: "2, 2", note: "2 × 2" },
      { args: "7, 7", note: "7 × 7" },
      { args: "100, 100", large: true, note: "100 × 100: a huge number" },
      { args: "50, 60", large: true, note: "50 × 60" },
    ],
  },
  hints: [
    "The last move into a cell came from above or from the left.",
    "`paths[r][c] = paths[r − 1][c] + paths[r][c − 1]`, with 1 along the top row and left column. One row of memory is enough.",
    "row = [1] * n\nrepeat m - 1 times: for c in 1..n-1: row[c] += row[c-1]\nreturn row[-1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursion: paths(r, c) = paths(r − 1, c) + paths(r, c − 1)."],
      code: `def unique_paths(m: int, n: int) -> int:
    def paths(r: int, c: int) -> int:
        if r == 0 or c == 0:
            return 1
        return paths(r - 1, c) + paths(r, c - 1)

    return paths(m - 1, n - 1)
`,
      time: "O(2^(m + n))",
      space: "O(m + n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["The same recursion with a memo."],
      code: `def unique_paths(m: int, n: int) -> int:
    memo = {}

    def paths(r: int, c: int) -> int:
        if r == 0 or c == 0:
            return 1
        if (r, c) not in memo:
            memo[(r, c)] = paths(r - 1, c) + paths(r, c - 1)
        return memo[(r, c)]

    return paths(m - 1, n - 1)
`,
      time: "O(m · n)",
      space: "O(m · n)",
      why: "Each cell is computed once.",
    },
    {
      name: "Optimal",
      idea: ["**One-row tabulation.** (Combinatorics also works: choose which m − 1 of the m + n − 2 moves go down, `comb(m + n − 2, m − 1)`.)"],
      code: `def unique_paths(m: int, n: int) -> int:
    row = [1] * n  # paths to each cell of the current row
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]  # from above (old row[c]) + from the left
    return row[-1]
`,
      time: "O(m · n)",
      space: "O(n)",
      why: "Grid DP in its simplest form.",
    },
  ],
  vizInput: "3, 7",
};

export default content;
