import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-shortest-distance-in-a-binary-maze",
  story: "A robot in a warehouse grid, where some squares are blocked by shelves. How few moves to reach the packing station?",
  task: [
    "In a 0/1 grid, cells with 1 are open and 0 are blocked. Moving up, down, left or right costs 1. Return the fewest moves from `source` to `dest` (each `[row, col]`), or `-1` if impossible. Both cells are open.",
  ],
  examples: [
    { input: "grid = [[1, 1, 1, 1], [1, 1, 0, 1], [1, 1, 1, 1], [1, 1, 0, 0], [1, 0, 0, 1]], source = [0, 1], dest = [2, 2]", output: "3", why: "3 moves." },
    { input: "grid = [[1, 0], [0, 1]], source = [0, 0], dest = [1, 1]", output: "-1", why: "Walled in: -1." },
    { input: "grid = [[1]], source = [0, 0], dest = [0, 0]", output: "0", why: "Already there: 0." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 500"],
  starter: `def maze_distance(grid: list[list[int]], source: list[int], dest: list[int]) -> int:
    # Return the fewest moves, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "maze_distance",
    complexity: "O(rows · cols)",
    reference: `def maze_distance(grid: list[list[int]], source: list[int], dest: list[int]) -> int:
    from collections import deque

    R, C = len(grid), len(grid[0])
    sr, sc = source
    dist = [[-1] * C for _ in range(R)]
    dist[sr][sc] = 0
    queue = deque([(sr, sc)])
    while queue:
        y, x = queue.popleft()
        if [y, x] == dest:
            return dist[y][x]
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == 1 and dist[ny][nx] == -1:
                dist[ny][nx] = dist[y][x] + 1
                queue.append((ny, nx))
    return -1
`,
    tests: [
      { args: "[[1, 1, 1, 1], [1, 1, 0, 1], [1, 1, 1, 1], [1, 1, 0, 0], [1, 0, 0, 1]], [0, 1], [2, 2]", visible: true, note: "example 1" },
      { args: "[[1, 0], [0, 1]], [0, 0], [1, 1]", visible: true, note: "example 2 – blocked" },
      { args: "[[1]], [0, 0], [0, 0]", visible: true, note: "example 3" },
      { args: "[[1, 1, 1]], [0, 0], [0, 2]", note: "a corridor" },
      { args: "[[1, 1], [1, 1]], [0, 0], [1, 1]", note: "two moves" },
      { args: "[[1, 0, 1], [1, 0, 1], [1, 1, 1]], [0, 0], [0, 2]", note: "around a wall" },
      { args: "[[1, 1, 1], [0, 0, 1], [1, 1, 1]], [2, 0], [0, 0]", note: "a snake" },
      { gen: "grid = [[1 if random.random() < 0.7 else 0 for _ in range(500)] for _ in range(500)]\ngrid[0][0] = grid[499][499] = 1\nargs = (grid, [0, 0], [499, 499])", large: true, note: "500 × 500, 30% blocked" },
      { gen: "grid = [[1] * 500 for _ in range(500)]\nargs = (grid, [0, 0], [499, 499])", large: true, note: "500 × 500, open" },
    ],
  },
  hints: [
    "Every move costs the same.",
    "BFS from the source over open cells; the first time you reach the destination, its BFS level is the answer.",
    "BFS from source with dist grid\non reaching dest: return its dist\nreturn -1",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**BFS on the grid.** The sheet presents it as Dijkstra, but with every move costing 1 a plain queue already processes cells in distance order."],
      code: `def maze_distance(grid: list[list[int]], source: list[int], dest: list[int]) -> int:
    from collections import deque

    R, C = len(grid), len(grid[0])
    sr, sc = source
    dist = [[-1] * C for _ in range(R)]
    dist[sr][sc] = 0
    queue = deque([(sr, sc)])
    while queue:
        y, x = queue.popleft()
        if [y, x] == dest:
            return dist[y][x]
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == 1 and dist[ny][nx] == -1:
                dist[ny][nx] = dist[y][x] + 1
                queue.append((ny, nx))
    return -1
`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      why: "BFS is Dijkstra for unit weights.",
    },
  ],
  vizInput: "[[1, 1, 1, 1], [1, 1, 0, 1], [1, 1, 1, 1], [1, 1, 0, 0], [1, 0, 0, 1]], [0, 1], [2, 2]",
};

export default content;
