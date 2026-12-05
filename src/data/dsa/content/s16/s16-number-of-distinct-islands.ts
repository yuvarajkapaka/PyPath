import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-number-of-distinct-islands",
  story: "A cartographer counts island **shapes**: two islands count as the same if one can be slid (not rotated or flipped) onto the other.",
  task: [
    "`grid` has 1 for land. Islands are **4-directionally** connected land. Return how many **distinct shapes** there are, where shapes are equal if one is a translation of the other.",
    "Grids can be large: Python allows only about 1000 nested calls, so prefer BFS or an explicit stack over recursion.",
  ],
  examples: [
    { input: "grid = [[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]]", output: "1", why: "Same shape: 1." },
    { input: "grid = [[1, 1, 0, 1, 1], [1, 0, 0, 0, 0], [0, 0, 0, 0, 1], [1, 1, 0, 1, 1]]", output: "3", why: "The bars match; the Ls are rotations of each other, so they differ: 3." },
    { input: "grid = [[0]]", output: "0", why: "No land: 0." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 300"],
  starter: `def count_distinct_islands(grid: list[list[int]]) -> int:
    # Count distinct island shapes (up to translation).
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_distinct_islands",
    complexity: "O(rows · cols)",
    reference: `def count_distinct_islands(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    seen = [[False] * C for _ in range(R)]
    shapes = set()
    for r in range(R):
        for c in range(C):
            if grid[r][c] != 1 or seen[r][c]:
                continue
            seen[r][c] = True
            cells = []
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                cells.append((y - r, x - c))  # relative to the island's first cell
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == 1 and not seen[ny][nx]:
                        seen[ny][nx] = True
                        stack.append((ny, nx))
            shapes.add(tuple(sorted(cells)))
    return len(shapes)
`,
    tests: [
      { args: "[[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]]", visible: true, note: "example 1" },
      { args: "[[1, 1, 0, 1, 1], [1, 0, 0, 0, 0], [0, 0, 0, 0, 1], [1, 1, 0, 1, 1]]", visible: true, note: "example 2" },
      { args: "[[0]]", visible: true, note: "example 3" },
      { args: "[[1, 0, 1, 0, 1]]", note: "three dots" },
      { args: "[[1, 1, 0, 1], [0, 0, 0, 1]]", note: "a bar and a rotated bar" },
      { args: "[[1, 0], [0, 1]]", note: "diagonal dots" },
      { args: "[[1, 1, 1], [1, 0, 1], [1, 1, 1]]", note: "a ring" },
      { gen: "grid = [[1 if random.random() < 0.35 else 0 for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300 random" },
      { gen: "grid = [[1 if (r % 3 < 2 and c % 3 < 2) else 0 for c in range(300)] for r in range(300)]\nargs = (grid,)", large: true, note: "10,000 identical squares" },
    ],
  },
  hints: [
    "Two islands have the same shape if their cells, measured relative to some fixed corner, are the same set.",
    "While flooding an island, record each cell's offset from the island's first scanned cell (its top-left-most start). Put the sorted tuple of offsets into a set; the set's size is the answer.",
    "for each new island starting at (r, c):\n    cells = [(y - r, x - c) for each cell]\n    shapes.add(tuple(sorted(cells)))\nreturn len(shapes)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Normalise each island by its starting cell and hash it.** Because the scan always starts an island at its first cell in row-major order, equal shapes produce identical offset lists."],
      code: `def count_distinct_islands(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    seen = [[False] * C for _ in range(R)]
    shapes = set()
    for r in range(R):
        for c in range(C):
            if grid[r][c] != 1 or seen[r][c]:
                continue
            seen[r][c] = True
            cells = []
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                cells.append((y - r, x - c))  # relative to the island's first cell
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < R and 0 <= nx < C and grid[ny][nx] == 1 and not seen[ny][nx]:
                        seen[ny][nx] = True
                        stack.append((ny, nx))
            shapes.add(tuple(sorted(cells)))
    return len(shapes)
`,
      time: "O(rows · cols · log)",
      space: "O(rows · cols)",
      why: "Canonical forms make 'same shape' a set lookup.",
    },
  ],
  vizInput: "[[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]]",
};

export default content;
