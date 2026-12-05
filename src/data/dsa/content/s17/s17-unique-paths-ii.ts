import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-unique-paths-ii",
  story: "The delivery robot again, but some blocks are closed for roadworks.",
  task: [
    "`grid[r][c] == 1` marks an obstacle. Moving only right or down, return the number of paths from the top-left to the bottom-right cell that avoid obstacles.",
  ],
  examples: [
    { input: "grid = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]", output: "2", why: "2 paths around the centre." },
    { input: "grid = [[0, 1], [0, 0]]", output: "1", why: "A 2 × 2 grid: 1." },
    { input: "grid = [[1]]", output: "0", why: "The start is blocked: 0." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 100"],
  starter: `def unique_paths_obstacles(grid: list[list[int]]) -> int:
    # Return the number of paths avoiding obstacles.
    pass
`,
  judge: {
    mode: "exact",
    fn: "unique_paths_obstacles",
    complexity: "O(rows · cols)",
    reference: `def unique_paths_obstacles(grid: list[list[int]]) -> int:
    cols = len(grid[0])
    row = [0] * cols
    row[0] = 1
    for line in grid:
        for c in range(cols):
            if line[c] == 1:
                row[c] = 0  # no path goes through an obstacle
            elif c > 0:
                row[c] += row[c - 1]
    return row[-1]
`,
    tests: [
      { args: "[[0, 0, 0], [0, 1, 0], [0, 0, 0]]", visible: true, note: "example 1" },
      { args: "[[0, 1], [0, 0]]", visible: true, note: "example 2" },
      { args: "[[1]]", visible: true, note: "example 3" },
      { args: "[[0]]", note: "one open cell" },
      { args: "[[0, 0], [0, 1]]", note: "the end is blocked" },
      { args: "[[0, 0, 0, 0], [0, 1, 1, 0], [0, 0, 0, 0]]", note: "a wall in the middle" },
      { args: "[[0, 1, 0], [1, 0, 0], [0, 0, 0]]", note: "boxed in" },
      { gen: "grid = [[1 if random.random() < 0.1 else 0 for _ in range(100)] for _ in range(100)]\ngrid[0][0] = grid[99][99] = 0\nargs = (grid,)", large: true, note: "100 × 100, 10% obstacles" },
      { gen: "args = ([[0] * 100 for _ in range(100)],)", large: true, note: "100 × 100, open" },
    ],
  },
  hints: [
    "Same as Grid Unique Paths, but a blocked cell has 0 paths through it.",
    "Use the one-row DP: for each cell, set it to 0 if blocked, otherwise add the count from the left (the old value is the count from above).",
    "row = [1, 0, 0, ...]\nfor each row: for c: row[c] = 0 if blocked else row[c] + row[c-1]\nreturn row[-1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursion over every path."],
      code: `def unique_paths_obstacles(grid: list[list[int]]) -> int:
    def paths(r: int, c: int) -> int:
        if r < 0 or c < 0 or grid[r][c] == 1:
            return 0
        if r == 0 and c == 0:
            return 1
        return paths(r - 1, c) + paths(r, c - 1)

    return paths(len(grid) - 1, len(grid[0]) - 1)
`,
      time: "O(2^(rows + cols))",
      space: "O(rows + cols)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**One-row tabulation with obstacles reset to 0.**"],
      code: `def unique_paths_obstacles(grid: list[list[int]]) -> int:
    cols = len(grid[0])
    row = [0] * cols
    row[0] = 1
    for line in grid:
        for c in range(cols):
            if line[c] == 1:
                row[c] = 0  # no path goes through an obstacle
            elif c > 0:
                row[c] += row[c - 1]
    return row[-1]
`,
      time: "O(rows · cols)",
      space: "O(cols)",
      why: "An obstacle is just a base case inside the grid.",
    },
  ],
  vizInput: "[[0, 0, 0], [0, 1, 0], [0, 0, 0]]",
};

export default content;
