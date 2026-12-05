import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-minimum-falling-path-sum",
  story: "A ball drops through a board of numbered pegs, moving straight down or diagonally one column each row. Guide it to collect the smallest total.",
  task: [
    "In an n × n `matrix`, a falling path starts at any cell of the first row and moves each row to the cell directly below or diagonally below-left / below-right. Return the minimum sum of a falling path.",
  ],
  examples: [
    { input: "matrix = [[2, 1, 3], [6, 5, 4], [7, 8, 9]]", output: "13", why: "1 → 4 → 8 or 1 → 5 → 7: 13." },
    { input: "matrix = [[-19, 57], [-40, -5]]", output: "-59", why: "-19 + -40 = -59." },
    { input: "matrix = [[7]]", output: "7", why: "1 × 1: 7." },
  ],
  constraints: ["1 ≤ n ≤ 200", "-100 ≤ matrix[i][j] ≤ 100"],
  starter: `def min_falling_path_sum(matrix: list[list[int]]) -> int:
    # Return the minimum falling path sum.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_falling_path_sum",
    complexity: "O(n²)",
    reference: `def min_falling_path_sum(matrix: list[list[int]]) -> int:
    n = len(matrix)
    prev = matrix[0][:]
    for r in range(1, n):
        cur = [0] * n
        for c in range(n):
            best = prev[c]
            if c > 0:
                best = min(best, prev[c - 1])
            if c < n - 1:
                best = min(best, prev[c + 1])
            cur[c] = matrix[r][c] + best
        prev = cur
    return min(prev)
`,
    tests: [
      { args: "[[2, 1, 3], [6, 5, 4], [7, 8, 9]]", visible: true, note: "example 1" },
      { args: "[[-19, 57], [-40, -5]]", visible: true, note: "example 2" },
      { args: "[[7]]", visible: true, note: "example 3" },
      { args: "[[1, 2], [3, 4]]", note: "2 × 2" },
      { args: "[[100, 100, -100], [100, -100, 100], [-100, 100, 100]]", note: "a diagonal of -100" },
      { args: "[[0, 0, 0], [0, 0, 0], [0, 0, 0]]", note: "all zero" },
      { args: "[[5, 1, 5, 5], [5, 5, 5, 1], [1, 5, 5, 5], [5, 5, 1, 5]]", note: "the 1s are too far apart" },
      { gen: "args = ([[random.randint(-100, 100) for _ in range(200)] for _ in range(200)],)", large: true, note: "200 × 200" },
      { gen: "args = ([[random.randint(-100, 100) for _ in range(14)] for _ in range(14)],)", large: true, note: "14 × 14 (too many paths)" },
    ],
  },
  hints: [
    "The best path ending at (r, c) came from one of three cells in row r − 1.",
    "`dp[r][c] = matrix[r][c] + min(dp[r − 1][c − 1], dp[r − 1][c], dp[r − 1][c + 1])` (staying inside the grid). The answer is the minimum of the last row.",
    "prev = first row\nfor each next row: cur[c] = matrix[r][c] + min(prev[c-1..c+1])\nreturn min(prev)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every falling path recursively."],
      code: `def min_falling_path_sum(matrix: list[list[int]]) -> int:
    n = len(matrix)

    def best(r: int, c: int) -> int:
        if r == n - 1:
            return matrix[r][c]
        return matrix[r][c] + min(best(r + 1, cc) for cc in (c - 1, c, c + 1) if 0 <= cc < n)

    return min(best(0, c) for c in range(n))
`,
      time: "O(n · 3ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Row-by-row DP keeping only the previous row.**"],
      code: `def min_falling_path_sum(matrix: list[list[int]]) -> int:
    n = len(matrix)
    prev = matrix[0][:]
    for r in range(1, n):
        cur = [0] * n
        for c in range(n):
            best = prev[c]
            if c > 0:
                best = min(best, prev[c - 1])
            if c < n - 1:
                best = min(best, prev[c + 1])
            cur[c] = matrix[r][c] + best
        prev = cur
    return min(prev)
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Each cell's best is computed once.",
    },
  ],
  vizInput: "[[2, 1, 3], [6, 5, 4], [7, 8, 9]]",
};

export default content;
