import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-distance-of-nearest-cell-having-one",
  story: "On a city grid, how many blocks is each square from the nearest fire station?",
  task: [
    "For every cell of a 0/1 grid, return the distance to the **nearest cell containing 1**, counting horizontal and vertical steps. There's at least one 1.",
  ],
  examples: [
    { input: "grid = [[0, 1, 1, 0], [1, 1, 0, 0], [0, 0, 1, 1]]", output: "[[1, 0, 0, 1], [0, 0, 1, 1], [1, 1, 0, 0]]", why: "Every 0 is next to a 1: distances 0 or 1." },
    { input: "grid = [[1, 0, 0], [0, 0, 0], [0, 0, 0]]", output: "[[0, 1, 2], [1, 2, 3], [2, 3, 4]]", why: "Distance grows with r + c." },
    { input: "grid = [[1]]", output: "[[0]]", why: "One cell: [[0]]." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 300", "at least one 1"],
  starter: `def nearest_one(grid: list[list[int]]) -> list[list[int]]:
    # Return each cell's step distance to the nearest 1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "nearest_one",
    complexity: "O(rows · cols)",
    reference: `def nearest_one(grid: list[list[int]]) -> list[list[int]]:
    from collections import deque

    R, C = len(grid), len(grid[0])
    dist = [[-1] * C for _ in range(R)]
    queue = deque()
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 1:
                dist[r][c] = 0
                queue.append((r, c))
    while queue:
        y, x = queue.popleft()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and dist[ny][nx] == -1:
                dist[ny][nx] = dist[y][x] + 1
                queue.append((ny, nx))
    return dist
`,
    tests: [
      { args: "[[0, 1, 1, 0], [1, 1, 0, 0], [0, 0, 1, 1]]", visible: true, note: "example 1" },
      { args: "[[1, 0, 0], [0, 0, 0], [0, 0, 0]]", visible: true, note: "example 2" },
      { args: "[[1]]", visible: true, note: "example 3" },
      { args: "[[0, 0, 1]]", note: "one row" },
      { args: "[[1, 1], [1, 1]]", note: "all ones" },
      { args: "[[0], [0], [0], [1]]", note: "one column" },
      { args: "[[0, 0, 0], [0, 1, 0], [0, 0, 0]]", note: "a centre one" },
      { gen: "grid = [[1 if random.random() < 0.01 else 0 for _ in range(300)] for _ in range(300)]\ngrid[0][0] = 1\nargs = (grid,)", large: true, note: "300 × 300, few ones" },
      { gen: "grid = [[0] * 300 for _ in range(300)]\ngrid[299][299] = 1\nargs = (grid,)", large: true, note: "300 × 300, a single one" },
    ],
  },
  hints: [
    "A BFS from each 0 is far too slow. Turn it around.",
    "Multi-source BFS from **all** the 1s at once: each cell's BFS distance is its distance to the nearest 1.",
    "queue = all cells with 1 (distance 0)\nBFS: a neighbour with no distance yet gets distance + 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each cell, BFS outwards until a 1 is found."],
      code: `def nearest_one(grid: list[list[int]]) -> list[list[int]]:
    from collections import deque

    R, C = len(grid), len(grid[0])
    out = [[0] * C for _ in range(R)]
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 1:
                continue
            seen = {(r, c)}
            queue = deque([(r, c, 0)])
            while queue:
                y, x, d = queue.popleft()
                if grid[y][x] == 1:
                    out[r][c] = d
                    break
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < R and 0 <= nx < C and (ny, nx) not in seen:
                        seen.add((ny, nx))
                        queue.append((ny, nx, d + 1))
    return out
`,
      time: "O((rows · cols)²)",
      space: "O(rows · cols)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Multi-source BFS from all 1s.** Every cell is reached first from its nearest 1."],
      code: `def nearest_one(grid: list[list[int]]) -> list[list[int]]:
    from collections import deque

    R, C = len(grid), len(grid[0])
    dist = [[-1] * C for _ in range(R)]
    queue = deque()
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 1:
                dist[r][c] = 0
                queue.append((r, c))
    while queue:
        y, x = queue.popleft()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and dist[ny][nx] == -1:
                dist[ny][nx] = dist[y][x] + 1
                queue.append((ny, nx))
    return dist
`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      why: "One BFS instead of one per cell.",
    },
  ],
  vizInput: "[[0, 0, 0], [0, 1, 0], [0, 0, 0]]",
};

export default content;
