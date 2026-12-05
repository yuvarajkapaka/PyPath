import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-22",
  story: "Rings of a tree trunk seen from above: the outer ring is n, each ring inward is one less.",
  task: [
    "Write `print_number_square(n)` that prints a `(2n - 1) × (2n - 1)` grid of numbers (`n` is at most 9), separated by single spaces.",
    "The outer border is all `n`, the next ring inside is all `n - 1`, and so on down to a single `1` in the centre.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "4 4 4 4 4 4 4\n4 3 3 3 3 3 4\n4 3 2 2 2 3 4\n4 3 2 1 2 3 4\n4 3 2 2 2 3 4\n4 3 3 3 3 3 4\n4 4 4 4 4 4 4", why: "A 7 × 7 grid with 4 rings." },
    { input: "n = 1", output: "1", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 9"],
  starter: `def print_number_square(n: int) -> None:
    # Each cell is n minus its distance to the nearest edge.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_number_square",
    reference: `def print_number_square(n: int) -> None:
    size = 2 * n - 1
    for i in range(size):
        row = []
        for j in range(size):
            edge = min(i, j, size - 1 - i, size - 1 - j)
            row.append(str(n - edge))
        print(" ".join(row))
`,
    tests: [
      { args: "4", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2 – n = 1" },
      { args: "3", visible: true, note: "n = 3" },
      { args: "2", note: "n = 2" },
      { args: "5", note: "n = 5" },
      { args: "6", note: "n = 6" },
      { args: "8", note: "n = 8" },
      { args: "9", note: "the largest allowed n" },
    ],
  },
  hints: [
    "Think of the grid as rings. Which ring is a cell in? It depends on how close it is to an edge.",
    "Distance to the nearest edge is `min(i, j, size-1-i, size-1-j)`. The value is `n` minus that distance.",
    "size = 2n - 1\nfor each cell (i, j):\n    d = min(i, j, size-1-i, size-1-j)\n    print n - d",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Paint the rings: fill the whole grid with `n`, then each inner square with one less, overwriting."],
      code: `def print_number_square(n: int) -> None:
    size = 2 * n - 1
    grid = [[0] * size for _ in range(size)]
    for ring in range(n):
        for i in range(ring, size - ring):
            for j in range(ring, size - ring):
                grid[i][j] = n - ring
    for row in grid:
        print(" ".join(str(v) for v in row))
`,
      time: "O(n³): inner rings are painted over again and again",
      space: "O(n²) for the grid",
    },
    {
      name: "Optimal",
      idea: ["Compute every cell straight from its distance to the nearest edge, with no grid to fill."],
      code: `def print_number_square(n: int) -> None:
    size = 2 * n - 1
    for i in range(size):
        row = []
        for j in range(size):
            edge = min(i, j, size - 1 - i, size - 1 - j)
            row.append(str(n - edge))
        print(" ".join(row))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "The brute paints cells up to n times (O(n³)); the formula touches each cell once: O(n²) time and O(n) extra space.",
    },
  ],
  vizInput: "3",
};

export default content;
