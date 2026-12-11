import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-count-square-submatrices-with-all-ones",
  story: "A solar farm map marks working panels with 1. How many square blocks of working panels are there, of any size?",
  task: [
    "Given a grid of 0s and 1s, return how many **square** sub-grids contain only 1s (count squares of every size).",
  ],
  examples: [
    { input: "matrix = [[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]", output: "15", why: "10 squares of side 1, 4 of side 2, 1 of side 3: 15." },
    { input: "matrix = [[1, 0, 1], [1, 1, 0], [1, 1, 0]]", output: "7", why: "6 of side 1 and 1 of side 2: 7." },
    { input: "matrix = [[0]]", output: "0", why: "No 1s." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 300"],
  starter: `def count_squares(matrix: list[list[int]]) -> int:
    # Count all-ones squares of every size.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_squares",
    complexity: "O(rows · cols)",
    reference: `def count_squares(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    # dp[r][c]: side of the biggest all-ones square whose bottom-right corner is (r, c)
    dp = [[0] * cols for _ in range(rows)]
    total = 0
    for r in range(rows):
        for c in range(cols):
            if matrix[r][c]:
                if r == 0 or c == 0:
                    dp[r][c] = 1
                else:
                    dp[r][c] = 1 + min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])
                total += dp[r][c]  # one square of each side 1 .. dp[r][c] ends here
    return total
`,
    tests: [
      { args: "[[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]", visible: true, note: "example 1" },
      { args: "[[1, 0, 1], [1, 1, 0], [1, 1, 0]]", visible: true, note: "example 2" },
      { args: "[[0]]", visible: true, note: "example 3" },
      { args: "[[1]]", note: "one 1" },
      { args: "[[1, 1], [1, 1]]", note: "a full 2 × 2" },
      { args: "[[1, 1, 1, 1, 1]]", note: "one row" },
      { args: "[[1], [1], [0], [1]]", note: "one column" },
      { args: "[[1, 1, 1], [1, 1, 1], [1, 1, 1]]", note: "a full 3 × 3" },
      { gen: "args = ([[1] * 300 for _ in range(300)],)", large: true, note: "300 × 300, all ones" },
      { gen: "args = ([[int(random.random() < 0.9) for _ in range(300)] for _ in range(300)],)", large: true, note: "300 × 300, 90% ones" },
    ],
  },
  hints: [
    "Count squares by their bottom-right corner. If a 3 × 3 square ends at a cell, what else ends there?",
    "Let dp[r][c] be the side of the largest all-ones square ending at (r, c). It's 1 + the smallest of its top, left and top-left neighbours. A cell with dp = k is the corner of k squares (sides 1 … k), so add up every dp value.",
    "for each cell with a 1:\n    dp[r][c] = 1 + min(top, left, top-left)   (1 on the first row/column)\n    total += dp[r][c]\nreturn total",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For every cell and every size, check whether the square is all ones."],
      code: `def count_squares(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    total = 0
    for r in range(rows):
        for c in range(cols):
            size = 1
            while r + size <= rows and c + size <= cols:
                if all(matrix[i][j] for i in range(r, r + size) for j in range(c, c + size)):
                    total += 1
                    size += 1
                else:
                    break
    return total
`,
      time: "O(rows · cols · min(rows, cols)³)",
      space: "O(1)",
      why: "Re-checks the same cells for every bigger square.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**DP on the bottom-right corner.** Each cell's square size comes from three neighbours, and the sizes add up to the count."],
      code: `def count_squares(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    # dp[r][c]: side of the biggest all-ones square whose bottom-right corner is (r, c)
    dp = [[0] * cols for _ in range(rows)]
    total = 0
    for r in range(rows):
        for c in range(cols):
            if matrix[r][c]:
                if r == 0 or c == 0:
                    dp[r][c] = 1
                else:
                    dp[r][c] = 1 + min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])
                total += dp[r][c]  # one square of each side 1 .. dp[r][c] ends here
    return total
`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      why: "The same table answers 'largest square of 1s'.",
    },
  ],
  vizInput: "[[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]",
};

export default content;
