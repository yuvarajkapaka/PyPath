import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-find-peak-element-ii",
  story: "A height map of hilly farmland: find any hilltop, higher than the plots to its north, south, east and west.",
  task: [
    "Given a grid where no two neighbouring cells are equal, return `[row, col]` of **any peak**: a cell strictly bigger than its up, down, left and right neighbours (cells outside the grid count as −∞).",
    "Aim for O(n log m). Any peak is accepted.",
  ],
  examples: [
    { input: "grid = [[1, 4], [3, 2]]", output: "[1, 0]", why: "4 at [0, 1] (3 at [1, 0] is also a peak)." },
    { input: "grid = [[10, 20, 15], [21, 30, 14], [7, 16, 32]]", output: "[1, 1]", why: "30 at [1, 1] or 32 at [2, 2]." },
    { input: "grid = [[5]]", output: "[0, 0]", why: "One cell is a peak." },
  ],
  constraints: ["1 ≤ n, m ≤ 500", "neighbours differ"],
  starter: `def find_peak_grid(grid: list[list[int]]) -> list[int]:
    # Return [row, col] of any cell bigger than its four neighbours.
    pass
`,
  judge: {
    mode: "custom",
    fn: "find_peak_grid",
    complexity: "O(n log m)",
    checker: `def check(args, result, expected):
    g = args[0]
    if not (isinstance(result, list) and len(result) == 2 and all(isinstance(v, int) for v in result)):
        return "return [row, col]"
    r, c = result
    if not (0 <= r < len(g) and 0 <= c < len(g[0])):
        return f"[{r}, {c}] is outside the grid"
    v = g[r][c]
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(g) and 0 <= nc < len(g[0]) and g[nr][nc] >= v:
            return f"[{r}, {c}] (value {v}) isn't bigger than its neighbour at [{nr}, {nc}]"
    return True
`,
    reference: `def find_peak_grid(grid: list[list[int]]) -> list[int]:
    n, m = len(grid), len(grid[0])
    lo, hi = 0, m - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        r = max(range(n), key=lambda i: grid[i][mid])
        left = grid[r][mid - 1] if mid > 0 else float("-inf")
        right = grid[r][mid + 1] if mid + 1 < m else float("-inf")
        if grid[r][mid] > left and grid[r][mid] > right:
            return [r, mid]
        if left > grid[r][mid]:
            hi = mid - 1
        else:
            lo = mid + 1
    return [-1, -1]
`,
    tests: [
      { args: "[[1, 4], [3, 2]]", visible: true, note: "example 1" },
      { args: "[[10, 20, 15], [21, 30, 14], [7, 16, 32]]", visible: true, note: "example 2" },
      { args: "[[5]]", visible: true, note: "example 3" },
      { args: "[[1, 2, 3]]", note: "one row" },
      { args: "[[3], [2], [1]]", note: "one column" },
      { args: "[[1, 2], [4, 3]]", note: "bottom-left" },
      { args: "[[9, 8, 7], [8, 7, 6], [7, 6, 5]]", note: "top-left" },
      { gen: "n = m = 500\nv = random.sample(range(10**7), n * m)\nargs = ([v[r * m:(r + 1) * m] for r in range(n)],)", large: true, note: "500 × 500 distinct values" },
    ],
  },
  hints: [
    "In one column, the biggest cell is already bigger than its up and down neighbours.",
    "Binary search the columns. In column `mid`, take the row with the maximum. If its left neighbour is bigger, a peak exists to the left; if the right one is, to the right; otherwise it's a peak.",
    "lo, hi = 0, m - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2; r = row of max in column mid\n    peak if bigger than left and right → return [r, mid]\n    left bigger: hi = mid - 1   else: lo = mid + 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Check every cell against its four neighbours."],
      code: `def find_peak_grid(grid: list[list[int]]) -> list[int]:
    n, m = len(grid), len(grid[0])
    for r in range(n):
        for c in range(m):
            v = grid[r][c]
            if all(not (0 <= r + dr < n and 0 <= c + dc < m) or grid[r + dr][c + dc] < v
                   for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                return [r, c]
    return [-1, -1]
`,
      time: "O(n · m)",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["**Binary search on columns + column maximum.** The column maximum beats its vertical neighbours, so only left and right are in doubt, and the bigger side always contains a peak (the same uphill argument as in 1D)."],
      code: `def find_peak_grid(grid: list[list[int]]) -> list[int]:
    n, m = len(grid), len(grid[0])
    lo, hi = 0, m - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        r = max(range(n), key=lambda i: grid[i][mid])
        left = grid[r][mid - 1] if mid > 0 else float("-inf")
        right = grid[r][mid + 1] if mid + 1 < m else float("-inf")
        if grid[r][mid] > left and grid[r][mid] > right:
            return [r, mid]
        if left > grid[r][mid]:
            hi = mid - 1
        else:
            lo = mid + 1
    return [-1, -1]
`,
      time: "O(n log m)",
      space: "O(1)",
      why: "Scans log m columns instead of every cell.",
    },
  ],
  vizInput: "[[10, 20, 15], [21, 30, 14], [7, 16, 32]]",
};

export default content;
