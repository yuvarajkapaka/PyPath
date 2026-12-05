import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-number-of-islands",
  story: "A satellite photo of an archipelago: count the islands.",
  task: [
    "`grid` has 1 for land and 0 for water. An island is a group of land cells connected **horizontally or vertically** (not diagonally). Return the number of islands.",
    "Grids can be large: Python allows only about 1000 nested calls, so prefer BFS or an explicit stack over recursion.",
  ],
  examples: [
    { input: "grid = [[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]", output: "3", why: "3 islands." },
    { input: "grid = [[1, 0, 1], [0, 1, 0], [1, 0, 1]]", output: "5", why: "Diagonals don't join: 5." },
    { input: "grid = [[0]]", output: "0", why: "All water: 0." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 300"],
  starter: `def num_islands(grid: list[list[int]]) -> int:
    # Count islands (4-directional).
    pass
`,
  judge: {
    mode: "exact",
    fn: "num_islands",
    complexity: "O(rows · cols)",
    reference: `def num_islands(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    seen = [[False] * C for _ in range(R)]
    count = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] != 1 or seen[r][c]:
                continue
            count += 1
            seen[r][c] = True
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == 1 and not seen[ny][nx]:
                        seen[ny][nx] = True
                        stack.append((ny, nx))
    return count
`,
    tests: [
      { args: "[[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]", visible: true, note: "example 1" },
      { args: "[[1, 0, 1], [0, 1, 0], [1, 0, 1]]", visible: true, note: "example 2 – diagonals" },
      { args: "[[0]]", visible: true, note: "example 3" },
      { args: "[[1]]", note: "one land cell" },
      { args: "[[1, 1, 1], [0, 1, 0], [1, 1, 1]]", note: "one twisted island" },
      { args: "[[1, 0, 1, 0, 1]]", note: "one row" },
      { args: "[[1], [1], [0], [1]]", note: "one column" },
      { gen: "grid = [[1 if random.random() < 0.45 else 0 for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300, 45% land" },
      { gen: "grid = [[1 if random.random() < 0.7 else 0 for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300, mostly land" },
    ],
  },
  hints: [
    "Each island is a connected component of land cells.",
    "Scan the grid; on an unvisited land cell, count an island and flood it (BFS or a stack) to mark all its cells.",
    "for each cell: if land and unseen: count += 1; flood from it over 4-neighbours",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Flood fill from every new land cell.** Each cell is visited once."],
      code: `def num_islands(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    seen = [[False] * C for _ in range(R)]
    count = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] != 1 or seen[r][c]:
                continue
            count += 1
            seen[r][c] = True
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == 1 and not seen[ny][nx]:
                        seen[ny][nx] = True
                        stack.append((ny, nx))
    return count
`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      why: "Grids are graphs with implicit edges.",
    },
  ],
  vizInput: "[[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]",
};

export default content;
