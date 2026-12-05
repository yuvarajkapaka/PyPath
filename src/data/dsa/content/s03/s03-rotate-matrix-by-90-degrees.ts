import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-rotate-matrix-by-90-degrees",
  story: "Turning a photo on your phone a quarter turn clockwise.",
  task: [
    "Given an `n × n` matrix, rotate it **90 degrees clockwise, in place**. Return nothing.",
  ],
  examples: [
    { input: "matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]", output: "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]", why: "The first column (7, 4, 1) becomes the first row." },
    { input: "matrix = [[1, 2], [3, 4]]", output: "[[3, 1], [4, 2]]", why: "A 2 × 2 turn." },
    { input: "matrix = [[5]]", output: "[[5]]", why: "One cell doesn't change." },
  ],
  constraints: ["1 ≤ n ≤ 1000"],
  starter: `def rotate_matrix(matrix: list[list[int]]) -> None:
    # Rotate the square matrix clockwise in place.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "rotate_matrix",
    arg: 0,
    complexity: "O(n²)",
    reference: `def rotate_matrix(matrix: list[list[int]]) -> None:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
`,
    tests: [
      { args: "[[1, 2, 3], [4, 5, 6], [7, 8, 9]]", visible: true, note: "example 1" },
      { args: "[[1, 2], [3, 4]]", visible: true, note: "example 2" },
      { args: "[[5]]", visible: true, note: "example 3" },
      { args: "[[r * 4 + c for c in range(4)] for r in range(4)]", note: "4 × 4" },
      { args: "[[r * 5 + c for c in range(5)] for r in range(5)]", note: "5 × 5" },
      { args: "[[0, 0], [0, 0]]", note: "all zeros" },
      { args: "[[-1, 2], [3, -4]]", note: "negatives" },
      { gen: "args = ([[random.randint(0, 99) for _ in range(1000)] for _ in range(1000)],)", large: true, note: "1000 × 1000" },
    ],
  },
  hints: [
    "Where does the item at `(i, j)` end up after a clockwise turn?",
    "Two simple moves make a rotation: **transpose** (swap `(i, j)` with `(j, i)`), then **reverse each row**.",
    "for i in 0..n-1:\n    for j in i+1..n-1: swap matrix[i][j], matrix[j][i]\nfor each row: row.reverse()",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build a new matrix where `new[j][n-1-i] = old[i][j]`, then copy it back.", "Correct, but it isn't in place: it uses a second n × n matrix."],
      code: `def rotate_matrix(matrix: list[list[int]]) -> None:
    n = len(matrix)
    new = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            new[j][n - 1 - i] = matrix[i][j]
    for i in range(n):
        matrix[i][:] = new[i]
`,
      time: "O(n²)",
      space: "O(n²) for the copy",
    },
    {
      name: "Optimal",
      idea: ["**Transpose, then reverse each row.** The transpose swaps rows with columns; reversing each row then flips left and right. Together they make a clockwise quarter turn.", "(For anticlockwise, reverse each row first, then transpose.)"],
      code: `def rotate_matrix(matrix: list[list[int]]) -> None:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
`,
      time: "O(n²)",
      space: "O(1)",
      why: "In place, with no second matrix.",
    },
  ],
  vizInput: "[[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
};

export default content;
