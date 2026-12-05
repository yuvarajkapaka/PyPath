import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-triangle",
  story: "Descending a pyramid of numbered stones: from each stone you step to one of the two stones directly below it.",
  task: [
    "`triangle[r]` has r + 1 numbers. From index i of row r you may move to index i or i + 1 of row r + 1. Return the minimum path sum from the top to the bottom row.",
  ],
  examples: [
    { input: "triangle = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]", output: "11", why: "2 + 3 + 5 + 1 = 11." },
    { input: "triangle = [[-10]]", output: "-10", why: "One row: -10." },
    { input: "triangle = [[1], [2, 3]]", output: "3", why: "Two rows: 3." },
  ],
  constraints: ["1 ≤ rows ≤ 200", "-10⁴ ≤ values ≤ 10⁴"],
  starter: `def minimum_total(triangle: list[list[int]]) -> int:
    # Return the minimum top-to-bottom path sum.
    pass
`,
  judge: {
    mode: "exact",
    fn: "minimum_total",
    complexity: "O(rows²)",
    reference: `def minimum_total(triangle: list[list[int]]) -> int:
    below = triangle[-1][:]  # work upwards from the bottom row
    for r in range(len(triangle) - 2, -1, -1):
        below = [triangle[r][i] + min(below[i], below[i + 1]) for i in range(r + 1)]
    return below[0]
`,
    tests: [
      { args: "[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]", visible: true, note: "example 1" },
      { args: "[[-10]]", visible: true, note: "example 2" },
      { args: "[[1], [2, 3]]", visible: true, note: "example 3" },
      { args: "[[1], [-5, 9], [10, 10, -20]]", note: "a greedy first step fails" },
      { args: "[[0], [0, 0], [0, 0, 0]]", note: "all zero" },
      { args: "[[5], [1, 2], [3, 4, 1], [9, 9, 9, 0]]", note: "the right edge" },
      { args: "[[-1], [-2, -3], [-4, -5, -6]]", note: "all negative" },
      { gen: "args = ([[random.randint(-10**4, 10**4) for _ in range(r + 1)] for r in range(200)],)", large: true, note: "200 rows" },
      { gen: "args = ([[random.randint(-10**4, 10**4) for _ in range(r + 1)] for r in range(24)],)", large: true, note: "24 rows (too many paths)" },
    ],
  },
  hints: [
    "Start from the bottom: the best path from a stone is its value plus the better of the two best paths below it.",
    "`best[r][i] = triangle[r][i] + min(best[r + 1][i], best[r + 1][i + 1])`, computed from the bottom row up. The top value is the answer.",
    "below = last row\nfor r from second-last up to 0: below = [t[r][i] + min(below[i], below[i+1])]\nreturn below[0]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every path recursively."],
      code: `def minimum_total(triangle: list[list[int]]) -> int:
    def best(r: int, i: int) -> int:
        if r == len(triangle) - 1:
            return triangle[r][i]
        return triangle[r][i] + min(best(r + 1, i), best(r + 1, i + 1))

    return best(0, 0)
`,
      time: "O(2^rows)",
      space: "O(rows)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Bottom-up DP.** Working upwards means the answer ends at a single cell, with no need to scan the last row."],
      code: `def minimum_total(triangle: list[list[int]]) -> int:
    below = triangle[-1][:]  # work upwards from the bottom row
    for r in range(len(triangle) - 2, -1, -1):
        below = [triangle[r][i] + min(below[i], below[i + 1]) for i in range(r + 1)]
    return below[0]
`,
      time: "O(rows²)",
      space: "O(rows)",
      why: "Direction can simplify a DP.",
    },
  ],
  vizInput: "[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]",
};

export default content;
