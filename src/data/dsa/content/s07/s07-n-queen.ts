import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-n-queen",
  story: "Seating n rival queens at a chessboard so none can attack another.",
  task: [
    "Place `n` queens on an `n × n` board so that no two share a row, column or diagonal. Return **every** solution, each as a list of strings where `Q` is a queen and `.` an empty square. The order of solutions doesn't matter.",
  ],
  examples: [
    { input: "n = 4", output: "[['.Q..', '...Q', 'Q...', '..Q.'], ['..Q.', 'Q...', '...Q', '.Q..']]", why: "Two solutions: ['.Q..', '...Q', 'Q...', '..Q.'] and its mirror." },
    { input: "n = 1", output: "[['Q']]", why: "[['Q']]." },
    { input: "n = 3", output: "[]", why: "No solution." },
  ],
  constraints: ["1 ≤ n ≤ 9"],
  starter: `def solve_n_queens(n: int) -> list[list[str]]:
    # Return all boards with n non-attacking queens.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "solve_n_queens",
    complexity: "O(n!)",
    reference: `def solve_n_queens(n: int) -> list[list[str]]:
    out = []
    cols, diag, anti = set(), set(), set()
    place = []

    def go(r: int) -> None:
        if r == n:
            out.append(["." * c + "Q" + "." * (n - c - 1) for c in place])
            return
        for c in range(n):
            if c in cols or r - c in diag or r + c in anti:
                continue
            cols.add(c)
            diag.add(r - c)
            anti.add(r + c)
            place.append(c)
            go(r + 1)
            place.pop()
            cols.remove(c)
            diag.remove(r - c)
            anti.remove(r + c)

    go(0)
    return out
`,
    tests: [
      { args: "4", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2" },
      { args: "3", visible: true, note: "example 3 – none" },
      { args: "2", note: "none for 2" },
      { args: "5", note: "10 solutions" },
      { args: "6", note: "4 solutions" },
      { args: "7", note: "40 solutions" },
      { args: "8", large: true, note: "the classic: 92 solutions" },
      { args: "9", large: true, note: "352 solutions" },
    ],
  },
  hints: [
    "Each row holds exactly one queen. Place them row by row.",
    "For each row, try every column that isn't attacked. A square is attacked if its column, its `r - c` diagonal or its `r + c` anti-diagonal is taken. Keep three sets for O(1) checks.",
    "go(r):\n    if r == n: save the board\n    for c in 0..n-1:\n        if c, r-c or r+c is taken: skip\n        take them; go(r + 1); release them",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Backtracking that checks safety by scanning all earlier queens."],
      code: `def solve_n_queens(n: int) -> list[list[str]]:
    out, place = [], []

    def safe(r: int, c: int) -> bool:
        return all(pc != c and abs(pc - c) != r - pr for pr, pc in enumerate(place))

    def go(r: int) -> None:
        if r == n:
            out.append(["." * c + "Q" + "." * (n - c - 1) for c in place])
            return
        for c in range(n):
            if safe(r, c):
                place.append(c)
                go(r + 1)
                place.pop()

    go(0)
    return out
`,
      time: "O(n! · n)",
      space: "O(n)",
      why: "Simple and correct; each safety check costs O(n).",
    },
    {
      name: "Optimal",
      idea: ["**Backtracking with three 'taken' sets** (columns, `r − c` diagonals, `r + c` anti-diagonals). Every safety check becomes O(1)."],
      code: `def solve_n_queens(n: int) -> list[list[str]]:
    out = []
    cols, diag, anti = set(), set(), set()
    place = []

    def go(r: int) -> None:
        if r == n:
            out.append(["." * c + "Q" + "." * (n - c - 1) for c in place])
            return
        for c in range(n):
            if c in cols or r - c in diag or r + c in anti:
                continue
            cols.add(c)
            diag.add(r - c)
            anti.add(r + c)
            place.append(c)
            go(r + 1)
            place.pop()
            cols.remove(c)
            diag.remove(r - c)
            anti.remove(r + c)

    go(0)
    return out
`,
      time: "O(n!)",
      space: "O(n)",
      why: "The standard answer, and a good template for constraint puzzles.",
    },
  ],
  vizInput: "4",
};

export default content;
