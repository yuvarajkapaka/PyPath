import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-cherry-pickup-ii",
  story: "Two harvesting robots start at the top corners of an orchard and move down row by row, picking cherries. If both stand on the same tree, it's only picked once.",
  task: [
    "`grid[r][c]` is the number of cherries. Robot A starts at (0, 0), robot B at (0, cols − 1). Each step, both move to the next row, to column c − 1, c or c + 1. Both stay inside the grid.",
    "Return the most cherries they can collect together (a cell visited by both counts once).",
  ],
  examples: [
    { input: "grid = [[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]", output: "24", why: "A takes 3 + 2 + 5 + 2, B takes 1 + 5 + 5 + 1: 24." },
    { input: "grid = [[1, 0, 0, 3], [0, 0, 0, 3], [0, 0, 3, 3], [9, 0, 3, 3]]", output: "22", why: "4 × 4: 22." },
    { input: "grid = [[5, 7]]", output: "12", why: "One row: 12." },
  ],
  constraints: ["1 ≤ rows ≤ 70", "2 ≤ cols ≤ 70", "0 ≤ grid ≤ 100"],
  starter: `def cherry_pickup(grid: list[list[int]]) -> int:
    # Return the most cherries the two robots can collect.
    pass
`,
  judge: {
    mode: "exact",
    fn: "cherry_pickup",
    complexity: "O(rows · cols² · 9)",
    reference: `def cherry_pickup(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    NEG = float("-inf")
    dp = [[NEG] * C for _ in range(C)]  # dp[a][b]: best total with the robots at columns a and b
    dp[0][C - 1] = grid[0][0] + grid[0][C - 1]
    for r in range(1, R):
        new = [[NEG] * C for _ in range(C)]
        row = grid[r]
        for a in range(C):
            for b in range(C):
                prev = max((dp[pa][pb] for pa in (a - 1, a, a + 1) if 0 <= pa < C for pb in (b - 1, b, b + 1) if 0 <= pb < C), default=NEG)
                if prev != NEG:
                    new[a][b] = prev + row[a] + (row[b] if a != b else 0)
        dp = new
    return max(max(line) for line in dp)
`,
    tests: [
      { args: "[[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]", visible: true, note: "example 1" },
      { args: "[[1, 0, 0, 3], [0, 0, 0, 3], [0, 0, 3, 3], [9, 0, 3, 3]]", visible: true, note: "example 2" },
      { args: "[[5, 7]]", visible: true, note: "example 3" },
      { args: "[[1, 1], [1, 1]]", note: "two columns" },
      { args: "[[0, 0, 0], [0, 100, 0], [0, 0, 0]]", note: "one tree in the middle (counted once)" },
      { args: "[[1, 2, 3], [4, 5, 6]]", note: "two rows" },
      { args: "[[0, 0], [0, 0], [0, 0]]", note: "no cherries" },
      { gen: "args = ([[random.randint(0, 100) for _ in range(70)] for _ in range(70)],)", large: true, note: "70 × 70" },
      { gen: "args = ([[random.randint(0, 100) for _ in range(5)] for _ in range(9)],)", large: true, note: "9 × 5 (too many routes)" },
    ],
  },
  hints: [
    "Move both robots together, one row at a time. What do you need to know about them?",
    "State: (row, column of A, column of B). From each state there are 3 × 3 moves. Add both cells' cherries, once if they share a cell.",
    "dp[a][b] for the current row\nnew[a][b] = cherries(a, b) + max over the 9 previous (pa, pb)\nanswer = max of the last row's dp",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try all 9 joint moves recursively at every row."],
      code: `def cherry_pickup(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])

    def best(r: int, a: int, b: int) -> int:
        here = grid[r][a] + (grid[r][b] if a != b else 0)
        if r == R - 1:
            return here
        return here + max(best(r + 1, na, nb) for na in (a - 1, a, a + 1) if 0 <= na < C for nb in (b - 1, b, b + 1) if 0 <= nb < C)

    return best(0, 0, C - 1)
`,
      time: "O(9^rows)",
      space: "O(rows)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**3D DP over (row, colA, colB), one row at a time.** Moving the robots in lockstep keeps them on the same row, so a shared cell is easy to detect."],
      code: `def cherry_pickup(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    NEG = float("-inf")
    dp = [[NEG] * C for _ in range(C)]  # dp[a][b]: best total with the robots at columns a and b
    dp[0][C - 1] = grid[0][0] + grid[0][C - 1]
    for r in range(1, R):
        new = [[NEG] * C for _ in range(C)]
        row = grid[r]
        for a in range(C):
            for b in range(C):
                prev = max((dp[pa][pb] for pa in (a - 1, a, a + 1) if 0 <= pa < C for pb in (b - 1, b, b + 1) if 0 <= pb < C), default=NEG)
                if prev != NEG:
                    new[a][b] = prev + row[a] + (row[b] if a != b else 0)
        dp = new
    return max(max(line) for line in dp)
`,
      time: "O(rows · cols² · 9)",
      space: "O(cols²)",
      why: "Two walkers become one state with two coordinates.",
    },
  ],
  vizInput: "[[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]",
};

export default content;
