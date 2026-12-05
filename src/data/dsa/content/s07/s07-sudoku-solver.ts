import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-sudoku-solver",
  story: "The newspaper puzzle: fill the grid so every row, column and 3 × 3 box holds 1 to 9 exactly once.",
  task: [
    "Solve the sudoku `board` **in place**. Empty cells are `\".\"`; filled cells hold digit strings `\"1\"`–`\"9\"`. Every puzzle has exactly one solution. Return nothing.",
  ],
  examples: [
    { input: "an easy puzzle (30 blanks)", output: "[['6', '7', '8', '5', '4', '1', '9', '2', '3'], ['5', '4', '1', '9', '2', '3', '6', '7', '8'], ['9', '2', '3', '6', '7', '8', '5', '4', '1'], ['7', '8', '5', '4', '1', '9', '2', '3', '6'], ['4', '1', '9', '2', '3', '6', '7', '8', '5'], ['2…", why: "The board is filled in." },
    { input: "a puzzle with one blank", output: "[['2', '7', '8', '5', '1', '9', '4', '3', '6'], ['5', '1', '9', '4', '3', '6', '2', '7', '8'], ['4', '3', '6', '2', '7', '8', '5', '1', '9'], ['7', '8', '5', '1', '9', '4', '3', '6', '2'], ['1', '9', '4', '3', '6', '2', '7', '8', '5'], ['3…", why: "Only one digit fits." },
    { input: "a medium puzzle (40 blanks)", output: "[['4', '7', '5', '6', '8', '3', '9', '2', '1'], ['6', '8', '3', '9', '2', '1', '4', '7', '5'], ['9', '2', '1', '4', '7', '5', '6', '8', '3'], ['7', '5', '6', '8', '3', '9', '2', '1', '4'], ['8', '3', '9', '2', '1', '4', '7', '5', '6'], ['2…", why: "Filled in." },
  ],
  constraints: ["9 × 9 board", "exactly one solution"],
  starter: `def solve_sudoku(board: list[list[str]]) -> None:
    # Fill the board in place.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "solve_sudoku",
    arg: 0,
    complexity: "O(9^blanks) worst case",
    timeLimitMs: 4000,
    reference: `def solve_sudoku(board: list[list[str]]) -> None:
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empty = []
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == ".":
                empty.append((r, c))
            else:
                rows[r].add(d)
                cols[c].add(d)
                boxes[r // 3 * 3 + c // 3].add(d)
    digits = set("123456789")

    def go() -> bool:
        if not empty:
            return True
        # fill the most constrained cell first
        best = min(range(len(empty)), key=lambda i: len(digits - rows[empty[i][0]] - cols[empty[i][1]] - boxes[empty[i][0] // 3 * 3 + empty[i][1] // 3]))
        empty[best], empty[-1] = empty[-1], empty[best]
        r, c = empty.pop()
        b = r // 3 * 3 + c // 3
        for d in digits - rows[r] - cols[c] - boxes[b]:
            board[r][c] = d
            rows[r].add(d)
            cols[c].add(d)
            boxes[b].add(d)
            if go():
                return True
            rows[r].remove(d)
            cols[c].remove(d)
            boxes[b].remove(d)
        board[r][c] = "."
        empty.append((r, c))
        return False

    go()
`,
    tests: [
      { args: "[['6', '7', '8', '5', '.', '.', '9', '2', '.'], ['.', '.', '1', '9', '2', '3', '.', '.', '.'], ['9', '2', '.', '6', '7', '.', '.', '.', '1'], ['7', '8', '5', '.', '1', '9', '2', '3', '6'], ['4', '.', '.', '2', '3', '6', '.', '8', '.'], ['.', '3', '.', '7', '8', '5', '.', '1', '9'], ['8', '5', '.', '1', '.', '2', '3', '6', '7'], ['1', '9', '2', '.', '.', '7', '.', '.', '4'], ['.', '6', '.', '.', '.', '4', '1', '9', '2']]", visible: true, note: "example 1 – easy" },
      { args: "[['2', '7', '8', '5', '1', '9', '4', '3', '6'], ['5', '1', '9', '4', '3', '6', '2', '7', '8'], ['4', '3', '6', '2', '7', '8', '5', '1', '9'], ['7', '8', '5', '1', '9', '4', '3', '6', '2'], ['1', '9', '4', '.', '6', '2', '7', '8', '5'], ['3', '6', '2', '7', '8', '5', '1', '9', '4'], ['8', '5', '1', '9', '4', '3', '6', '2', '7'], ['9', '4', '3', '6', '2', '7', '8', '5', '1'], ['6', '2', '7', '8', '5', '1', '9', '4', '3']]", visible: true, note: "example 2 – one blank" },
      { args: "[['.', '7', '.', '6', '8', '.', '.', '.', '1'], ['.', '8', '3', '.', '.', '1', '4', '.', '.'], ['.', '.', '1', '.', '.', '5', '.', '.', '3'], ['7', '5', '.', '.', '.', '9', '2', '1', '4'], ['.', '.', '.', '.', '1', '.', '.', '5', '.'], ['.', '1', '4', '7', '.', '6', '.', '3', '.'], ['.', '6', '8', '3', '.', '2', '1', '4', '.'], ['3', '9', '2', '.', '.', '.', '5', '.', '8'], ['.', '4', '7', '5', '.', '8', '.', '9', '2']]", visible: true, note: "example 3 – medium" },
      { args: "[['.', '6', '7', '.', '.', '.', '8', '.', '4'], ['.', '.', '.', '.', '.', '.', '.', '.', '7'], ['8', '3', '4', '.', '.', '.', '1', '9', '.'], ['6', '.', '1', '9', '.', '.', '3', '.', '.'], ['.', '5', '8', '.', '.', '.', '.', '.', '.'], ['3', '4', '.', '6', '7', '1', '.', '5', '.'], ['.', '.', '.', '.', '.', '.', '4', '2', '.'], ['.', '.', '3', '4', '2', '6', '7', '1', '.'], ['.', '2', '.', '7', '1', '9', '5', '.', '3']]", note: "45 blanks" },
      { args: "[['.', '.', '7', '8', '.', '6', '.', '5', '4'], ['.', '9', '.', '1', '5', '.', '.', '.', '.'], ['1', '5', '.', '.', '3', '7', '.', '.', '.'], ['3', '7', '.', '.', '.', '.', '5', '4', '2'], ['.', '6', '1', '.', '4', '.', '.', '.', '.'], ['.', '4', '.', '.', '.', '.', '9', '.', '.'], ['7', '8', '9', '6', '.', '.', '.', '.', '.'], ['.', '.', '.', '4', '2', '3', '.', '8', '9'], ['.', '.', '.', '.', '.', '.', '.', '.', '.']]", note: "50 blanks" },
      { args: "[['.', '.', '7', '1', '8', '.', '9', '6', '.'], ['.', '.', '2', '.', '.', '.', '.', '3', '.'], ['.', '.', '.', '.', '.', '.', '1', '.', '2'], ['.', '.', '1', '8', '2', '.', '.', '4', '.'], ['.', '.', '.', '6', '.', '5', '3', '.', '.'], ['.', '4', '.', '.', '7', '.', '8', '2', '.'], ['.', '.', '.', '2', '9', '6', '.', '.', '3'], ['2', '9', '.', '.', '.', '.', '7', '1', '8'], ['.', '5', '3', '7', '.', '8', '.', '.', '.']]", note: "48 blanks" },
      { args: "[['3', '4', '.', '.', '.', '.', '7', '.', '5'], ['1', '.', '.', '.', '6', '5', '.', '.', '.'], ['7', '.', '5', '.', '.', '2', '.', '.', '.'], ['4', '2', '.', '.', '8', '.', '.', '.', '3'], ['.', '.', '.', '6', '.', '.', '.', '.', '.'], ['.', '.', '3', '4', '2', '.', '.', '8', '7'], ['.', '1', '.', '.', '7', '.', '5', '3', '4'], ['.', '.', '6', '.', '.', '.', '2', '.', '.'], ['.', '.', '.', '2', '.', '.', '.', '7', '.']]", large: true, note: "52 blanks" },
      { args: "[['.', '9', '4', '.', '.', '.', '.', '.', '.'], ['.', '.', '3', '7', '.', '.', '.', '.', '.'], ['7', '.', '.', '.', '.', '4', '5', '1', '.'], ['.', '.', '.', '.', '.', '.', '8', '2', '.'], ['.', '.', '.', '.', '2', '.', '9', '.', '5'], ['.', '2', '6', '9', '.', '.', '.', '3', '.'], ['4', '.', '.', '.', '7', '8', '.', '.', '9'], ['.', '.', '.', '.', '.', '9', '4', '.', '.'], ['.', '6', '9', '.', '.', '.', '3', '.', '.']]", large: true, note: "as many blanks as uniqueness allows" },
    ],
  },
  hints: [
    "Fill one empty cell at a time with a digit that isn't already in its row, column or box. If a cell has no options left, undo the last choice.",
    "Keep three lists of sets (rows, columns, boxes) so checking a digit is O(1). Box index: `r // 3 * 3 + c // 3`. Filling the cell with the **fewest options** first makes the search much smaller.",
    "go():\n    if no empty cells: return True\n    pick an empty cell (fewest options)\n    for d in allowed digits:\n        place d; if go(): return True; remove d\n    return False",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Scan for the first empty cell, try 1–9, checking the row, column and box by scanning them."],
      code: `def solve_sudoku(board: list[list[str]]) -> None:
    def ok(r: int, c: int, d: str) -> bool:
        br, bc = r // 3 * 3, c // 3 * 3
        for k in range(9):
            if board[r][k] == d or board[k][c] == d or board[br + k // 3][bc + k % 3] == d:
                return False
        return True

    def go() -> bool:
        for r in range(9):
            for c in range(9):
                if board[r][c] == ".":
                    for d in "123456789":
                        if ok(r, c, d):
                            board[r][c] = d
                            if go():
                                return True
                            board[r][c] = "."
                    return False
        return True

    go()
`,
      time: "O(9^blanks)",
      space: "O(blanks) depth",
      why: "Fine for easy puzzles, slow on hard ones.",
    },
    {
      name: "Optimal",
      idea: ["**Backtracking with sets and 'most constrained cell first'.** Sets make each check O(1). Choosing the cell with the fewest allowed digits means forced moves are made immediately, so the search tree stays tiny."],
      code: `def solve_sudoku(board: list[list[str]]) -> None:
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empty = []
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == ".":
                empty.append((r, c))
            else:
                rows[r].add(d)
                cols[c].add(d)
                boxes[r // 3 * 3 + c // 3].add(d)
    digits = set("123456789")

    def go() -> bool:
        if not empty:
            return True
        # fill the most constrained cell first
        best = min(range(len(empty)), key=lambda i: len(digits - rows[empty[i][0]] - cols[empty[i][1]] - boxes[empty[i][0] // 3 * 3 + empty[i][1] // 3]))
        empty[best], empty[-1] = empty[-1], empty[best]
        r, c = empty.pop()
        b = r // 3 * 3 + c // 3
        for d in digits - rows[r] - cols[c] - boxes[b]:
            board[r][c] = d
            rows[r].add(d)
            cols[c].add(d)
            boxes[b].add(d)
            if go():
                return True
            rows[r].remove(d)
            cols[c].remove(d)
            boxes[b].remove(d)
        board[r][c] = "."
        empty.append((r, c))
        return False

    go()
`,
      time: "O(9^blanks) worst case, fast in practice",
      space: "O(blanks)",
      why: "The heuristic is what turns hard puzzles from seconds into milliseconds.",
    },
  ],
  vizInput: "[['2', '7', '8', '5', '1', '9', '4', '3', '6'], ['5', '1', '9', '4', '3', '6', '2', '7', '8'], ['4', '3', '6', '2', '7', '8', '5', '1', '9'], ['7', '8', '5', '1', '9', '4', '3', '6', '2'], ['1', '9', '4', '.', '6', '2', '7', '8', '5'], ['3', '6', '2', '7', '8', '5', '1', '9', '4'], ['8', '5', '1', '9', '4', '3', '6', '2', '7'], ['9', '4', '3', '6', '2', '7', '8', '5', '1'], ['6', '2', '7', '8', '5', '1', '9', '4', '3']]",
};

export default content;
