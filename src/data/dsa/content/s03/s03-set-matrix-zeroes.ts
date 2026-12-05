import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-set-matrix-zeroes",
  story: "A spreadsheet where one broken cell invalidates its whole row and column.",
  task: [
    "Given an `m × n` matrix, if a cell is `0`, set its **entire row and column** to `0`. Do it in place and return nothing.",
    "Only zeros that were in the original matrix count. Zeros you write don't spread further.",
  ],
  examples: [
    { input: "matrix = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]", output: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]", why: "The middle 0 clears the middle row and column." },
    { input: "matrix = [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]", output: "[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]", why: "Two zeros in the top row clear that row and two columns." },
    { input: "matrix = [[5]]", output: "[[5]]", why: "No zeros: nothing changes." },
  ],
  constraints: ["1 ≤ m, n ≤ 500"],
  starter: `def set_zeroes(matrix: list[list[int]]) -> None:
    # Zero the row and column of every original 0, in place.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "set_zeroes",
    arg: 0,
    complexity: "O(m · n)",
    reference: `def set_zeroes(matrix: list[list[int]]) -> None:
    m, n = len(matrix), len(matrix[0])
    first_row = any(matrix[0][c] == 0 for c in range(n))
    first_col = any(matrix[r][0] == 0 for r in range(m))
    for r in range(1, m):
        for c in range(1, n):
            if matrix[r][c] == 0:
                matrix[r][0] = 0
                matrix[0][c] = 0
    for r in range(1, m):
        for c in range(1, n):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
    if first_row:
        for c in range(n):
            matrix[0][c] = 0
    if first_col:
        for r in range(m):
            matrix[r][0] = 0
`,
    tests: [
      { args: "[[1, 1, 1], [1, 0, 1], [1, 1, 1]]", visible: true, note: "example 1" },
      { args: "[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]", visible: true, note: "example 2" },
      { args: "[[5]]", visible: true, note: "example 3" },
      { args: "[[0]]", note: "a single zero" },
      { args: "[[1, 0]]", note: "one row" },
      { args: "[[1], [0], [2]]", note: "one column" },
      { args: "[[1, 2], [3, 4]]", note: "no zeros" },
      { args: "[[0, 0], [0, 0]]", note: "all zeros" },
      { args: "[[1, 2, 3], [4, 5, 6], [7, 8, 0]]", note: "zero in the corner" },
      { gen: "m = n = 500\ng = [[random.randint(1, 9) for _ in range(n)] for _ in range(m)]\nfor _ in range(20):\n    g[random.randrange(m)][random.randrange(n)] = 0\nargs = (g,)", large: true, note: "500 × 500 with 20 zeros" },
    ],
  },
  hints: [
    "If you zero things as you find them, the new zeros trick you into clearing more. First *find*, then *clear*.",
    "Record which rows and which columns contain a zero (two sets), then clear them in a second pass. To save memory, use the first row and column of the matrix itself as those records.",
    "rows, cols = set(), set()\nfor each cell (r, c) == 0: rows.add(r); cols.add(c)\nfor each cell: if r in rows or c in cols: set to 0",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For every zero, mark its row and column with a placeholder (`None`), then turn the placeholders into zeros at the end. Every zero walks a whole row and column."],
      code: `def set_zeroes(matrix: list[list[int]]) -> None:
    m, n = len(matrix), len(matrix[0])
    for r in range(m):
        for c in range(n):
            if matrix[r][c] == 0:
                for k in range(n):
                    if matrix[r][k] != 0:
                        matrix[r][k] = None
                for k in range(m):
                    if matrix[k][c] != 0:
                        matrix[k][c] = None
    for r in range(m):
        for c in range(n):
            if matrix[r][c] is None:
                matrix[r][c] = 0
`,
      time: "O(m · n · (m + n)) in the worst case",
      space: "O(1)",
    },
    {
      name: "Better",
      idea: ["Two marker sets: rows to clear and columns to clear."],
      code: `def set_zeroes(matrix: list[list[int]]) -> None:
    rows, cols = set(), set()
    for r, row in enumerate(matrix):
        for c, v in enumerate(row):
            if v == 0:
                rows.add(r)
                cols.add(c)
    for r, row in enumerate(matrix):
        for c in range(len(row)):
            if r in rows or c in cols:
                row[c] = 0
`,
      time: "O(m · n)",
      space: "O(m + n) for the sets",
      why: "Each cell is visited twice instead of triggering row and column sweeps.",
    },
    {
      name: "Optimal",
      idea: ["Use the matrix's **own first row and first column** as the marker arrays. Two booleans remember whether that row and column had zeros themselves.", "Clear the inner cells from the markers, and the first row and column last, so the markers aren't destroyed while you still need them."],
      code: `def set_zeroes(matrix: list[list[int]]) -> None:
    m, n = len(matrix), len(matrix[0])
    first_row = any(matrix[0][c] == 0 for c in range(n))
    first_col = any(matrix[r][0] == 0 for r in range(m))
    for r in range(1, m):
        for c in range(1, n):
            if matrix[r][c] == 0:
                matrix[r][0] = 0
                matrix[0][c] = 0
    for r in range(1, m):
        for c in range(1, n):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
    if first_row:
        for c in range(n):
            matrix[0][c] = 0
    if first_col:
        for r in range(m):
            matrix[r][0] = 0
`,
      time: "O(m · n)",
      space: "O(1)",
      why: "Same time as the sets, with no extra memory.",
    },
  ],
  vizInput: "[[1, 1, 1], [1, 0, 1], [1, 1, 1]]",
};

export default content;
