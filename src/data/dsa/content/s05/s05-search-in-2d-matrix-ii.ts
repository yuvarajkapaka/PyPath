import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-search-in-2d-matrix-ii",
  story: "A seating chart where ages increase along each row and down each column. Find someone aged exactly t.",
  task: [
    "Each row of `matrix` is sorted left to right and each column is sorted top to bottom (but rows don't continue from each other). Return `True` if `target` is in it.",
  ],
  examples: [
    { input: "matrix = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], target = 5", output: "True", why: "5 is at row 1, column 1." },
    { input: "same matrix, target = 15", output: "False", why: "Not there." },
    { input: "matrix = [[-5]], target = -5", output: "True", why: "Found." },
  ],
  constraints: ["1 ≤ n, m ≤ 1000"],
  starter: `def search_matrix_ii(matrix: list[list[int]], target: int) -> bool:
    # Return True if target is in the row- and column-sorted matrix.
    pass
`,
  judge: {
    mode: "exact",
    fn: "search_matrix_ii",
    complexity: "O(n + m)",
    reference: `def search_matrix_ii(matrix: list[list[int]], target: int) -> bool:
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
        v = matrix[r][c]
        if v == target:
            return True
        if v > target:
            c -= 1
        else:
            r += 1
    return False
`,
    tests: [
      { args: "[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], 5", visible: true, note: "example 1" },
      { args: "[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], 15", visible: true, note: "example 2 – missing" },
      { args: "[[-5]], -5", visible: true, note: "example 3" },
      { args: "[[1, 2], [3, 4]], 3", note: "bottom-left" },
      { args: "[[1, 2], [3, 4]], 0", note: "too small" },
      { args: "[[1, 2], [3, 4]], 5", note: "too big" },
      { args: "[[1, 1], [1, 1]], 1", note: "all equal" },
      { gen: "args = ([[r + c for c in range(1000)] for r in range(1000)], 1500)", large: true, note: "1000 × 1000, found" },
      { gen: "args = ([[2 * (r + c) for c in range(1000)] for r in range(1000)], 1501)", large: true, note: "1000 × 1000, missing" },
    ],
  },
  hints: [
    "From the top-left corner both directions go up, so you can't decide. Is there a corner where one direction goes up and the other down?",
    "Start at the **top-right**. Bigger than the target → move left (the whole column below is even bigger). Smaller → move down (the whole row to the left is even smaller).",
    "r, c = 0, m - 1\nwhile r < n and c >= 0:\n    v = matrix[r][c]\n    equal: True;  v > target: c -= 1;  else: r += 1\nreturn False",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Check every cell."],
      code: `def search_matrix_ii(matrix: list[list[int]], target: int) -> bool:
    return any(target in row for row in matrix)
`,
      time: "O(n · m)",
      space: "O(1)",
    },
    {
      name: "Better",
      idea: ["Binary search every row."],
      code: `from bisect import bisect_left


def search_matrix_ii(matrix: list[list[int]], target: int) -> bool:
    for row in matrix:
        i = bisect_left(row, target)
        if i < len(row) and row[i] == target:
            return True
    return False
`,
      time: "O(n log m)",
      space: "O(1)",
      why: "Uses only the row order.",
    },
    {
      name: "Optimal",
      idea: ["**Staircase search from the top-right.** Each comparison throws away a whole row or a whole column."],
      code: `def search_matrix_ii(matrix: list[list[int]], target: int) -> bool:
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
        v = matrix[r][c]
        if v == target:
            return True
        if v > target:
            c -= 1
        else:
            r += 1
    return False
`,
      time: "O(n + m)",
      space: "O(1)",
      why: "At most 2000 steps for a 1000 × 1000 grid.",
    },
  ],
  vizInput: "[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], 5",
};

export default content;
