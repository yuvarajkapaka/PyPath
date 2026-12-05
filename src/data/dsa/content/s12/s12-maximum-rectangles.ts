import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-maximum-rectangles",
  story: "A pixel grid of filled (1) and empty (0) cells: find the biggest solid rectangle of filled cells.",
  task: [
    "Given a matrix of 0s and 1s, return the area of the largest rectangle containing only 1s.",
  ],
  examples: [
    { input: "matrix = [[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]", output: "6", why: "A 2 × 3 block of 1s: 6." },
    { input: "matrix = [[0]]", output: "0", why: "One empty cell: 0." },
    { input: "matrix = [[1, 1], [1, 1]]", output: "4", why: "All filled: 4." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 200"],
  starter: `def maximal_rectangle(matrix: list[list[int]]) -> int:
    # Return the largest all-1 rectangle area.
    pass
`,
  judge: {
    mode: "exact",
    fn: "maximal_rectangle",
    complexity: "O(rows · cols)",
    reference: `def maximal_rectangle(matrix: list[list[int]]) -> int:
    def largest(heights: list[int]) -> int:
        stack = []
        best = 0
        for i, h in enumerate(heights + [0]):
            while stack and heights[stack[-1]] >= h:
                top = heights[stack.pop()]
                left = stack[-1] if stack else -1
                best = max(best, top * (i - left - 1))
            stack.append(i)
        return best

    heights = [0] * len(matrix[0])
    best = 0
    for row in matrix:
        for j, cell in enumerate(row):
            heights[j] = heights[j] + 1 if cell else 0
        best = max(best, largest(heights))
    return best
`,
    tests: [
      { args: "[[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]", visible: true, note: "example 1" },
      { args: "[[0]]", visible: true, note: "example 2" },
      { args: "[[1, 1], [1, 1]]", visible: true, note: "example 3" },
      { args: "[[1]]", note: "one filled cell" },
      { args: "[[1, 1, 1, 1]]", note: "one row" },
      { args: "[[1], [1], [0], [1]]", note: "one column" },
      { args: "[[0, 1, 1], [1, 1, 1], [1, 1, 0]]", note: "an L shape" },
      { gen: "args = ([[1] * 200 for _ in range(200)],)", large: true, note: "200 × 200 all ones" },
      { gen: "args = ([[1 if random.random() < 0.8 else 0 for _ in range(200)] for _ in range(200)],)", large: true, note: "200 × 200 random" },
    ],
  },
  hints: [
    "Process the grid row by row. If you knew, for each column, how many 1s stack up ending at the current row, what problem would each row become?",
    "Those column heights form a histogram. The answer is the best 'largest rectangle in a histogram' over all rows. Update heights: +1 for a 1, reset to 0 for a 0.",
    "heights = [0] * cols\nfor row in matrix:\n    heights[j] = heights[j] + 1 if row[j] else 0\n    best = max(best, largest_rectangle(heights))",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From every top-left cell, grow downwards, tracking the narrowest run of 1s so far."],
      code: `def maximal_rectangle(matrix: list[list[int]]) -> int:
    R, C = len(matrix), len(matrix[0])
    best = 0
    for i in range(R):
        for j in range(C):
            width = C
            for r in range(i, R):
                w = 0
                while j + w < C and w < width and matrix[r][j + w] == 1:
                    w += 1
                width = w
                if width == 0:
                    break
                best = max(best, width * (r - i + 1))
    return best
`,
      time: "O(R² · C²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Histogram per row.** Each row turns the problem into Largest Rectangle in a Histogram, solved in O(cols) with a stack."],
      code: `def maximal_rectangle(matrix: list[list[int]]) -> int:
    def largest(heights: list[int]) -> int:
        stack = []
        best = 0
        for i, h in enumerate(heights + [0]):
            while stack and heights[stack[-1]] >= h:
                top = heights[stack.pop()]
                left = stack[-1] if stack else -1
                best = max(best, top * (i - left - 1))
            stack.append(i)
        return best

    heights = [0] * len(matrix[0])
    best = 0
    for row in matrix:
        for j, cell in enumerate(row):
            heights[j] = heights[j] + 1 if cell else 0
        best = max(best, largest(heights))
    return best
`,
      time: "O(rows · cols)",
      space: "O(cols)",
      why: "Reduces a 2D problem to n 1D ones.",
    },
  ],
  vizInput: "[[1, 0, 1], [1, 1, 1], [1, 1, 0]]",
};

export default content;
