import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-print-the-matrix-in-spiral-manner",
  story: "A snail crawling around the edge of a garden bed, spiralling inward until it reaches the centre.",
  task: [
    "Given an `m × n` matrix, return its elements in **spiral order**: along the top row to the right, down the right column, back along the bottom row, up the left column, then the same again further in.",
  ],
  examples: [
    { input: "matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]", output: "[1, 2, 3, 6, 9, 8, 7, 4, 5]", why: "Around the outside, then 5 in the middle." },
    { input: "matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]", output: "[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]", why: "A 3 × 4 matrix: the inner part is a single row." },
    { input: "matrix = [[7]]", output: "[7]", why: "One element." },
  ],
  constraints: ["1 ≤ m, n ≤ 1000"],
  starter: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    # Return the elements in clockwise spiral order.
    pass
`,
  judge: {
    mode: "exact",
    fn: "spiral_order",
    complexity: "O(m · n)",
    reference: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    out = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out
`,
    tests: [
      { args: "[[1, 2, 3], [4, 5, 6], [7, 8, 9]]", visible: true, note: "example 1" },
      { args: "[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]", visible: true, note: "example 2 – wide" },
      { args: "[[7]]", visible: true, note: "example 3" },
      { args: "[[1, 2, 3]]", note: "one row" },
      { args: "[[1], [2], [3]]", note: "one column" },
      { args: "[[1, 2], [3, 4], [5, 6]]", note: "tall" },
      { args: "[[1, 2], [3, 4]]", note: "2 × 2" },
      { args: "[[r * 5 + c for c in range(5)] for r in range(4)]", note: "4 × 5" },
      { gen: "args = ([[random.randint(-99, 99) for _ in range(1000)] for _ in range(1000)],)", large: true, note: "1000 × 1000" },
    ],
  },
  hints: [
    "Track four boundaries: `top`, `bottom`, `left`, `right`. Each side you walk shrinks one boundary.",
    "Right along `top` (then `top += 1`), down `right` (`right -= 1`), left along `bottom` (`bottom -= 1`), up `left` (`left += 1`). Check the boundaries before the last two walks: a single leftover row or column must not be walked twice.",
    "while top <= bottom and left <= right:\n    walk top row left→right; top += 1\n    walk right column top→bottom; right -= 1\n    if top <= bottom: walk bottom row right→left; bottom -= 1\n    if left <= right: walk left column bottom→top; left += 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Simulate a walker: move in the current direction, turning right when the next cell is outside the grid or already visited. A `seen` grid remembers visited cells."],
      code: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    m, n = len(matrix), len(matrix[0])
    seen = [[False] * n for _ in range(m)]
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    r = c = d = 0
    out = []
    for _ in range(m * n):
        out.append(matrix[r][c])
        seen[r][c] = True
        nr, nc = r + dirs[d][0], c + dirs[d][1]
        if not (0 <= nr < m and 0 <= nc < n) or seen[nr][nc]:
            d = (d + 1) % 4
            nr, nc = r + dirs[d][0], c + dirs[d][1]
        r, c = nr, nc
    return out
`,
      time: "O(m · n)",
      space: "O(m · n) for the seen grid",
    },
    {
      name: "Optimal",
      idea: ["**Four shrinking boundaries.** Each walk along a side consumes that row or column, so its boundary moves inward. No visited grid needed."],
      code: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    out = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out
`,
      time: "O(m · n): every cell once",
      space: "O(1) besides the answer",
      why: "Same time, no extra grid. The boundary checks handle odd shapes.",
    },
  ],
  vizInput: "[[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
};

export default content;
