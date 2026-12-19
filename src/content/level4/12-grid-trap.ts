import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-grid-trap",
  level: 4,
  title: "Grids and the [[0]*m]*n trap",
  summary: "Make 2-D grids that don't share rows, and walk their neighbours safely.",
  glyph: "[[0]*m]",
  topic: "Grids",
  minutes: 14,

  visual: VISUALS["dsa-grid-trap"],
  talk: TALKS["dsa-grid-trap"],

  idea: {
    text: [
      "Imagine three classroom windows that all look into the **same** room. Put a chair in the room and you see it through every window. That's what `[[0] * 3] * 3` builds: three references to **one** row. Change `grid[0][1]` and the whole column changes.",
      "The fix is to build a new row for every line: `[[0] * cols for _ in range(rows)]`. (`[0] * cols` on its own is fine: numbers can't change, so sharing them is harmless.)",
      "Grid problems (mazes, islands, DP tables) read `grid[r][c]`, with `rows = len(grid)` and `cols = len(grid[0])`. To visit neighbours, loop over a list of directions and skip any cell outside `0 <= r < rows` and `0 <= c < cols`.",
    ],
    example: {
      title: "Copying a grid",
      text: ["`grid2 = grid[:]` copies only the outer list: the rows are still shared. Copy each row too: `[row[:] for row in grid]`."],
    },
  },

  example: {
    intro: "The trap, the fix, and a safe way to visit the four neighbours of a cell.",
    code: `bad = [[0] * 3] * 3
bad[0][1] = 5
print("trap:", bad)

good = [[0] * 3 for _ in range(3)]
good[0][1] = 5
print("fixed:", good)

grid = [
    [1, 1, 0],
    [0, 1, 0],
    [1, 0, 1],
]
rows, cols = len(grid), len(grid[0])
DIRS = [(-1, 0), (1, 0), (0, -1), (0, 1)]     # up, down, left, right

r, c = 1, 1
for dr, dc in DIRS:
    nr, nc = r + dr, c + dc
    if 0 <= nr < rows and 0 <= nc < cols:
        print(f"neighbour ({nr}, {nc}) = {grid[nr][nc]}")
`,
    tryThis: ["Check the neighbours of the corner (0, 0): how many are printed?", "Add the four diagonals to DIRS."],
  },

  keyPoints: [
    "`[[0] * cols] * rows` repeats **one** row. Use `[[0] * cols for _ in range(rows)]`.",
    "`rows = len(grid)`, `cols = len(grid[0])`, and a cell is `grid[r][c]` (row first).",
    "Visit neighbours with a list of `(dr, dc)` steps and a bounds check `0 <= nr < rows and 0 <= nc < cols`.",
    "Copy a grid with `[row[:] for row in grid]`; `grid[:]` alone still shares the rows.",
  ],
  mistake: {
    title: "Rows that are secretly the same",
    wrong: `dp = [[0] * 4] * 3
dp[0][0] = 1
print(dp)    # [[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]`,
    right: `dp = [[0] * 4 for _ in range(3)]
dp[0][0] = 1
print(dp)    # [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]`,
    why: "Multiplying a list of lists copies the reference, not the row. The comprehension runs `[0] * 4` again for each row.",
  },

  predict: {
    code: `grid = [[0] * 3] * 2
grid[0][1] = 5
print(grid)
`,
    options: ["[[0, 5, 0], [0, 5, 0]]", "[[0, 5, 0], [0, 0, 0]]", "[[5, 5, 5], [0, 0, 0]]", "An error"],
    answer: 0,
    explanation: "Both rows are the same list object, so the change shows up in both.",
  },

  exercises: [
    {
      id: "dsapy-grid-1",
      title: "Make a grid",
      difficulty: "easy",
      prompt: ["Write `make_grid(rows, cols, fill)` that returns a grid of `rows` × `cols` cells, all set to `fill`, where every row is its **own** list."],
      starter: `def make_grid(rows, cols, fill):
    return [[fill] * cols] * rows      # looks right, but the rows are shared

g = make_grid(2, 3, 0)
g[0][0] = 9
print(g)   # [[9, 0, 0], [0, 0, 0]]
`,
      tests: `
_g = make_grid(2, 3, 0)
assert _g == [[0, 0, 0], [0, 0, 0]], f"make_grid(2, 3, 0) should be [[0, 0, 0], [0, 0, 0]], got {_g}."
_g[0][0] = 9
assert _g[1][0] == 0, "Changing grid[0][0] also changed grid[1][0]: the rows are shared. Build each row separately."
assert make_grid(0, 5, 1) == [], "Zero rows: an empty list."
assert make_grid(1, 2, "#") == [["#", "#"]], "Works for any fill value."
`,
      hints: ["Use a list comprehension for the rows.", "`return [[fill] * cols for _ in range(rows)]`."],
      solution: `def make_grid(rows, cols, fill):
    return [[fill] * cols for _ in range(rows)]

g = make_grid(2, 3, 0)
g[0][0] = 9
print(g)   # [[9, 0, 0], [0, 0, 0]]
`,
    },
    {
      id: "dsapy-grid-2",
      title: "Count land neighbours",
      difficulty: "medium",
      prompt: [
        "`grid` holds 1 for land and 0 for water. `land_neighbours(grid, r, c)` counts how many of the cell's 4 neighbours (up, down, left, right) are land.",
        "Cells on the edge have fewer neighbours: skip anything outside the grid.",
      ],
      starter: `def land_neighbours(grid, r, c):
    pass

grid = [
    [1, 1, 0],
    [0, 1, 0],
    [1, 0, 1],
]
print(land_neighbours(grid, 1, 1))   # 1
`,
      tests: `
_g = [[1, 1, 0], [0, 1, 0], [1, 0, 1]]
assert land_neighbours(_g, 1, 1) == 1, "Around (1, 1): up is 1, down 0, left 0, right 0 → 1."
assert land_neighbours(_g, 0, 0) == 1, "The corner (0, 0) has two neighbours: right is 1, down is 0 → 1."
assert land_neighbours(_g, 2, 2) == 0, "The corner (2, 2): up is 0, left is 0 → 0."
assert land_neighbours([[1]], 0, 0) == 0, "A 1 × 1 grid has no neighbours."
assert land_neighbours([[1, 1, 1]], 0, 1) == 2, "In a single row, (0, 1) has land on both sides: 2."
`,
      hints: ["Loop over `[(-1, 0), (1, 0), (0, -1), (0, 1)]` and compute `nr, nc`.", "Count it when `0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] == 1`."],
      solution: `def land_neighbours(grid, r, c):
    rows, cols = len(grid), len(grid[0])
    count = 0
    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
            count += 1
    return count

grid = [
    [1, 1, 0],
    [0, 1, 0],
    [1, 0, 1],
]
print(land_neighbours(grid, 1, 1))   # 1
`,
    },
    {
      id: "dsapy-grid-3",
      title: "Paint bucket",
      difficulty: "tricky",
      prompt: [
        "Like the paint bucket in a drawing app: `fill(grid, r, c, new)` changes the cell `(r, c)` and every cell **connected** to it (up, down, left, right) with the same starting colour to `new`. Change the grid in place and return nothing.",
        "Use a stack (a list) instead of recursion, so big areas don't hit the recursion limit. If the cell already has colour `new`, do nothing.",
      ],
      starter: `def fill(grid, r, c, new):
    pass

picture = [
    [1, 1, 0],
    [1, 0, 0],
    [1, 1, 1],
]
fill(picture, 0, 0, 7)
for row in picture:
    print(row)
`,
      tests: `
_p = [[1, 1, 0], [1, 0, 0], [1, 1, 1]]
_r = fill(_p, 0, 0, 7)
assert _p == [[7, 7, 0], [7, 0, 0], [7, 7, 7]], f"Every 1 connected to (0, 0) should become 7, got {_p}."
assert _r is None, "Change the grid in place and return nothing."
_q = [[0, 0], [0, 0]]
fill(_q, 1, 1, 0)
assert _q == [[0, 0], [0, 0]], "Filling with the colour it already has changes nothing (and mustn't loop forever)."
_d = [[1, 0], [0, 1]]
fill(_d, 0, 0, 5)
assert _d == [[5, 0], [0, 1]], "Diagonal cells aren't connected: only (0, 0) changes."
_big = [[3] * 60 for _ in range(60)]
fill(_big, 30, 30, 4)
assert all(v == 4 for row in _big for v in row), "A 60 × 60 area must be filled completely. (3,600 cells: use a stack, not recursion.)"
`,
      hints: [
        "Remember `old = grid[r][c]`; if `old == new`, return. Then `stack = [(r, c)]`.",
        "While the stack isn't empty: pop a cell; if it's inside the grid and still `old`, set it to `new` and push its 4 neighbours.",
      ],
      solution: `def fill(grid, r, c, new):
    old = grid[r][c]
    if old == new:
        return
    rows, cols = len(grid), len(grid[0])
    stack = [(r, c)]
    while stack:
        cr, cc = stack.pop()
        if 0 <= cr < rows and 0 <= cc < cols and grid[cr][cc] == old:
            grid[cr][cc] = new
            stack.extend([(cr - 1, cc), (cr + 1, cc), (cr, cc - 1), (cr, cc + 1)])

picture = [
    [1, 1, 0],
    [1, 0, 0],
    [1, 1, 1],
]
fill(picture, 0, 0, 7)
for row in picture:
    print(row)
`,
    },
  ],

  quiz: [
    {
      question: "Which line makes a 3 × 4 grid with independent rows?",
      options: ["[[0] * 4] * 3", "[[0] * 4 for _ in range(3)]", "[0] * 12", "[[0] * 3] * 4"],
      answer: 1,
      explanation: "The comprehension builds a fresh `[0] * 4` for each of the 3 rows.",
    },
    {
      question: "In `grid[r][c]`, what does r pick?",
      options: ["The column", "The row", "The cell's value", "The diagonal"],
      answer: 1,
      explanation: "The outer list holds rows, so the first index picks the row and the second the column.",
    },
    {
      question: "How do you copy a grid so changes to the copy don't affect the original?",
      options: ["grid2 = grid", "grid2 = grid[:]", "grid2 = [row[:] for row in grid]", "grid2 = list(grid)"],
      answer: 2,
      explanation: "`grid[:]` and `list(grid)` copy only the outer list; the rows inside are still shared.",
    },
  ],
};

export default lesson;
