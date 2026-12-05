import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-number-of-enclaves",
  story: "On a map, some land is cut off from the coast. Count the land squares from which you can't walk off the edge of the map.",
  task: [
    "`grid` has 1 for land and 0 for sea. You can walk between land cells **4-directionally**, and walking off the edge of the grid counts as escaping. Return how many land cells **cannot** escape.",
    "Grids can be large: Python allows only about 1000 nested calls, so prefer BFS or an explicit stack over recursion.",
  ],
  examples: [
    { input: "grid = [[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]", output: "3", why: "The left 1 touches the border; the other 3 are trapped." },
    { input: "grid = [[0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]]", output: "0", why: "Connected to the top: 0." },
    { input: "grid = [[1]]", output: "0", why: "One cell on the border: 0." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 300"],
  starter: `def num_enclaves(grid: list[list[int]]) -> int:
    # Count land cells that can't reach the border.
    pass
`,
  judge: {
    mode: "exact",
    fn: "num_enclaves",
    complexity: "O(rows · cols)",
    reference: `def num_enclaves(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    seen = [[False] * C for _ in range(R)]
    stack = []
    for r in range(R):
        for c in range(C):
            if (r in (0, R - 1) or c in (0, C - 1)) and grid[r][c] == 1:
                seen[r][c] = True
                stack.append((r, c))
    while stack:  # everything reachable from the border can escape
        y, x = stack.pop()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == 1 and not seen[ny][nx]:
                seen[ny][nx] = True
                stack.append((ny, nx))
    return sum(grid[r][c] == 1 and not seen[r][c] for r in range(R) for c in range(C))
`,
    tests: [
      { args: "[[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]", visible: true, note: "example 1" },
      { args: "[[0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]]", visible: true, note: "example 2" },
      { args: "[[1]]", visible: true, note: "example 3" },
      { args: "[[0, 0, 0], [0, 1, 0], [0, 0, 0]]", note: "one trapped cell" },
      { args: "[[1, 1, 1], [1, 1, 1], [1, 1, 1]]", note: "all land" },
      { args: "[[0, 0, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 0, 0]]", note: "two trapped cells" },
      { args: "[[0, 0, 0, 0], [0, 1, 1, 1], [0, 1, 0, 0], [0, 0, 0, 0]]", note: "an arm reaching the edge" },
      { gen: "grid = [[1 if random.random() < 0.5 else 0 for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300, half land" },
      { gen: "grid = [[1 if random.random() < 0.75 else 0 for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300, mostly land" },
    ],
  },
  hints: [
    "Instead of asking every cell 'can you escape?', ask the border: which cells can it reach?",
    "Start a multi-source traversal from every border land cell and mark what it reaches. The land cells left unmarked are the enclaves.",
    "push every border land cell; flood over land\nanswer = number of land cells never reached",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Flood from the border inwards.** One traversal, started from all border land cells at once."],
      code: `def num_enclaves(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    seen = [[False] * C for _ in range(R)]
    stack = []
    for r in range(R):
        for c in range(C):
            if (r in (0, R - 1) or c in (0, C - 1)) and grid[r][c] == 1:
                seen[r][c] = True
                stack.append((r, c))
    while stack:  # everything reachable from the border can escape
        y, x = stack.pop()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == 1 and not seen[ny][nx]:
                seen[ny][nx] = True
                stack.append((ny, nx))
    return sum(grid[r][c] == 1 and not seen[r][c] for r in range(R) for c in range(C))
`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      why: "Reverse the question to do the work once.",
    },
  ],
  vizInput: "[[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]",
};

export default content;
