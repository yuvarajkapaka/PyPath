import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-rat-in-a-maze",
  story: "A lab rat in a square maze looks for every route from the top-left corner to the cheese in the bottom-right.",
  task: [
    "`maze` is an `n × n` grid of 1 (open) and 0 (blocked). Starting at `(0, 0)`, find every path to `(n-1, n-1)` that moves **D**own, **L**eft, **R**ight or **U**p through open cells, never visiting a cell twice.",
    "Return the paths as strings of moves, **sorted** alphabetically. If the start or end is blocked, or there's no path, return `[]`.",
  ],
  examples: [
    { input: "a 4 × 4 maze", output: "['DDRDRR', 'DRDDRR']", why: "DDRDRR and DRDDRR." },
    { input: "maze = [[1, 0], [1, 0]]", output: "[]", why: "The exit is blocked." },
    { input: "maze = [[1]]", output: "['']", why: "Already there: one empty path." },
  ],
  constraints: ["1 ≤ n ≤ 6"],
  starter: `def find_paths(maze: list[list[int]]) -> list[str]:
    # Return all D/L/R/U move strings from top-left to bottom-right, sorted.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_paths",
    complexity: "O(4^(n²))",
    reference: `def find_paths(maze: list[list[int]]) -> list[str]:
    n = len(maze)
    if maze[0][0] == 0 or maze[n - 1][n - 1] == 0:
        return []
    out = []
    seen = [[False] * n for _ in range(n)]
    moves = (("D", 1, 0), ("L", 0, -1), ("R", 0, 1), ("U", -1, 0))

    def go(r: int, c: int, path: str) -> None:
        if r == n - 1 and c == n - 1:
            out.append(path)
            return
        seen[r][c] = True
        for ch, dr, dc in moves:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and maze[nr][nc] == 1 and not seen[nr][nc]:
                go(nr, nc, path + ch)
        seen[r][c] = False

    go(0, 0, "")
    return out
`,
    tests: [
      { args: "[[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]]", visible: true, note: "example 1" },
      { args: "[[1, 0], [1, 0]]", visible: true, note: "example 2 – exit blocked" },
      { args: "[[1]]", visible: true, note: "example 3" },
      { args: "[[0, 1], [1, 1]]", note: "start blocked" },
      { args: "[[1, 1], [1, 1]]", note: "2 × 2 open: DR and RD" },
      { args: "[[1, 1, 1], [1, 0, 1], [1, 1, 1]]", note: "around a pillar" },
      { args: "[[1, 0, 1], [0, 1, 0], [1, 0, 1]]", note: "no route" },
      { args: "[[1] * 4 for _ in range(4)]", note: "4 × 4 open: 184 paths" },
      { args: "[[1] * 5 for _ in range(5)]", large: true, note: "5 × 5 open: 8,512 paths" },
    ],
  },
  hints: [
    "Explore like a DFS, but undo your 'visited' mark when you back out, so other paths may use that cell.",
    "Try the moves in alphabetical order (D, L, R, U) and the paths come out sorted for free.",
    "go(r, c, path):\n    if (r, c) is the exit: save path\n    mark (r, c)\n    for move in D, L, R, U: if next cell is open and unmarked: go(next, path + move)\n    unmark (r, c)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Backtracking.** DFS with a visited grid that's cleared on the way back. Trying D, L, R, U in that order produces the answers already sorted.", "(Sorting at the end with `sorted(out)` works too.)"],
      code: `def find_paths(maze: list[list[int]]) -> list[str]:
    n = len(maze)
    if maze[0][0] == 0 or maze[n - 1][n - 1] == 0:
        return []
    out = []
    seen = [[False] * n for _ in range(n)]
    moves = (("D", 1, 0), ("L", 0, -1), ("R", 0, 1), ("U", -1, 0))

    def go(r: int, c: int, path: str) -> None:
        if r == n - 1 and c == n - 1:
            out.append(path)
            return
        seen[r][c] = True
        for ch, dr, dc in moves:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and maze[nr][nc] == 1 and not seen[nr][nc]:
                go(nr, nc, path + ch)
        seen[r][c] = False

    go(0, 0, "")
    return out
`,
      time: "O(4^(n²)) worst case",
      space: "O(n²)",
      why: "Exponential, but n is tiny, and every path must be listed anyway.",
    },
  ],
  vizInput: "[[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]]",
};

export default content;
