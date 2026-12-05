import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-rotten-oranges",
  story: "A crate of oranges where rot spreads each minute to the fresh oranges next to a rotten one.",
  task: [
    "Each cell is 0 (empty), 1 (fresh orange) or 2 (rotten). Every minute, fresh oranges **4-directionally** next to a rotten one rot. Return the minutes until no fresh orange is left, or `-1` if some can never rot.",
  ],
  examples: [
    { input: "grid = [[2, 1, 1], [1, 1, 0], [0, 1, 1]]", output: "4", why: "4 minutes." },
    { input: "grid = [[2, 1, 1], [0, 1, 1], [1, 0, 1]]", output: "-1", why: "The bottom-left 1 never rots: -1." },
    { input: "grid = [[0, 2]]", output: "0", why: "No fresh oranges: 0." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 300"],
  starter: `def oranges_rotting(grid: list[list[int]]) -> int:
    # Return minutes until all oranges rot, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "oranges_rotting",
    complexity: "O(rows · cols)",
    reference: `def oranges_rotting(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    g = [row[:] for row in grid]
    frontier = [(r, c) for r in range(R) for c in range(C) if g[r][c] == 2]
    fresh = sum(row.count(1) for row in g)
    minutes = 0
    while frontier and fresh:
        nxt = []
        for y, x in frontier:
            for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= ny < R and 0 <= nx < C and g[ny][nx] == 1:
                    g[ny][nx] = 2
                    fresh -= 1
                    nxt.append((ny, nx))
        frontier = nxt
        minutes += 1
    return -1 if fresh else minutes
`,
    tests: [
      { args: "[[2, 1, 1], [1, 1, 0], [0, 1, 1]]", visible: true, note: "example 1" },
      { args: "[[2, 1, 1], [0, 1, 1], [1, 0, 1]]", visible: true, note: "example 2 – unreachable" },
      { args: "[[0, 2]]", visible: true, note: "example 3" },
      { args: "[[0]]", note: "empty crate" },
      { args: "[[1]]", note: "fresh, nothing rotten" },
      { args: "[[2, 2], [1, 1]]", note: "two sources" },
      { args: "[[1, 1, 1, 1, 2]]", note: "a long row" },
      { gen: "grid = [[1 if random.random() < 0.9 else 0 for _ in range(300)] for _ in range(300)]\ngrid[0][0] = 2\nfor r in range(300):\n    for c in range(300):\n        if grid[r][c] == 0 and random.random() < 0.9:\n            grid[r][c] = 1\nargs = (grid,)", large: true, note: "300 × 300, one rotten corner" },
      { gen: "grid = [[random.choice([1, 1, 1, 2, 0]) for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300, many sources" },
    ],
  },
  hints: [
    "All rotten oranges spread at the same time. Which traversal handles 'everything at distance 1, then distance 2, …'?",
    "Multi-source BFS: start with **all** rotten oranges in the first frontier. Each BFS round is one minute. Count fresh oranges, and at the end return −1 if any remain.",
    "frontier = all 2s; fresh = count of 1s\nwhile frontier and fresh: rot neighbours into nxt; minutes += 1\nreturn -1 if fresh else minutes",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Simulate minute by minute, scanning the whole grid each minute."],
      code: `def oranges_rotting(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    g = [row[:] for row in grid]
    minutes = 0
    while True:
        to_rot = [(ny, nx) for y in range(R) for x in range(C) if g[y][x] == 2
                  for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1))
                  if 0 <= ny < R and 0 <= nx < C and g[ny][nx] == 1]
        if not to_rot:
            break
        for y, x in to_rot:
            g[y][x] = 2
        minutes += 1
    return -1 if any(1 in row for row in g) else minutes
`,
      time: "O((rows · cols)²) worst case",
      space: "O(rows · cols)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Multi-source BFS by rounds.** Each orange rots exactly once, at its BFS distance from the nearest rotten one."],
      code: `def oranges_rotting(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    g = [row[:] for row in grid]
    frontier = [(r, c) for r in range(R) for c in range(C) if g[r][c] == 2]
    fresh = sum(row.count(1) for row in g)
    minutes = 0
    while frontier and fresh:
        nxt = []
        for y, x in frontier:
            for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= ny < R and 0 <= nx < C and g[ny][nx] == 1:
                    g[ny][nx] = 2
                    fresh -= 1
                    nxt.append((ny, nx))
        frontier = nxt
        minutes += 1
    return -1 if fresh else minutes
`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      why: "Simultaneous spreading = BFS from many starts.",
    },
  ],
  vizInput: "[[2, 1, 1], [1, 1, 0], [0, 1, 1]]",
};

export default content;
