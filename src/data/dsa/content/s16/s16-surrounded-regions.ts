import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-surrounded-regions",
  story: "In a board game, any group of white stones completely enclosed by black stones (not touching the edge) is captured.",
  task: [
    "`board` contains 'X' and 'O'. Every region of 'O's (connected **4-directionally**) that does **not** touch the border is captured: flip its cells to 'X'. Return the board.",
    "Grids can be large: Python allows only about 1000 nested calls, so prefer BFS or an explicit stack over recursion.",
  ],
  examples: [
    { input: "board = [['X', 'X', 'X', 'X'], ['X', 'O', 'O', 'X'], ['X', 'X', 'O', 'X'], ['X', 'O', 'X', 'X']]", output: "[['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'], ['X', 'O', 'X', 'X']]", why: "The middle group is captured; the bottom 'O' touches the edge." },
    { input: "board = [['O']]", output: "[['O']]", why: "On the border: kept." },
    { input: "board = [['X', 'O', 'X'], ['O', 'X', 'O'], ['X', 'O', 'X']]", output: "[['X', 'O', 'X'], ['O', 'X', 'O'], ['X', 'O', 'X']]", why: "All touch the border: unchanged." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 300"],
  starter: `def solve_regions(board: list[list[str]]) -> list[list[str]]:
    # Capture enclosed 'O' regions and return the board.
    pass
`,
  judge: {
    mode: "exact",
    fn: "solve_regions",
    complexity: "O(rows · cols)",
    reference: `def solve_regions(board: list[list[str]]) -> list[list[str]]:
    R, C = len(board), len(board[0])
    safe = [[False] * C for _ in range(R)]
    stack = [(r, c) for r in range(R) for c in range(C) if (r in (0, R - 1) or c in (0, C - 1)) and board[r][c] == "O"]
    for r, c in stack:
        safe[r][c] = True
    while stack:
        y, x = stack.pop()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and board[ny][nx] == "O" and not safe[ny][nx]:
                safe[ny][nx] = True
                stack.append((ny, nx))
    for r in range(R):
        for c in range(C):
            if board[r][c] == "O" and not safe[r][c]:
                board[r][c] = "X"
    return board
`,
    tests: [
      { args: "[[\"X\", \"X\", \"X\", \"X\"], [\"X\", \"O\", \"O\", \"X\"], [\"X\", \"X\", \"O\", \"X\"], [\"X\", \"O\", \"X\", \"X\"]]", visible: true, note: "example 1" },
      { args: "[[\"O\"]]", visible: true, note: "example 2" },
      { args: "[[\"X\", \"O\", \"X\"], [\"O\", \"X\", \"O\"], [\"X\", \"O\", \"X\"]]", visible: true, note: "example 3" },
      { args: "[[\"X\", \"X\", \"X\"], [\"X\", \"O\", \"X\"], [\"X\", \"X\", \"X\"]]", note: "one captured cell" },
      { args: "[[\"O\", \"O\"], [\"O\", \"O\"]]", note: "all O" },
      { args: "[[\"X\", \"X\", \"X\", \"X\"], [\"X\", \"O\", \"O\", \"O\"], [\"X\", \"X\", \"X\", \"X\"]]", note: "an arm reaching the edge" },
      { args: "[[\"X\", \"X\", \"X\", \"X\", \"X\"], [\"X\", \"O\", \"X\", \"O\", \"X\"], [\"X\", \"X\", \"X\", \"X\", \"X\"]]", note: "two captured regions" },
      { gen: "grid = [['O' if random.random() < 0.5 else 'X' for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300 random" },
    ],
  },
  hints: [
    "Which 'O's survive? Only those connected to an 'O' on the border.",
    "Flood from every border 'O' and mark what you reach as safe. Then every unmarked 'O' is captured.",
    "mark safe: flood from all border 'O's\nflip every 'O' that isn't safe to 'X'",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Flood from the border, flip the rest.** The same trick as Number of Enclaves."],
      code: `def solve_regions(board: list[list[str]]) -> list[list[str]]:
    R, C = len(board), len(board[0])
    safe = [[False] * C for _ in range(R)]
    stack = [(r, c) for r in range(R) for c in range(C) if (r in (0, R - 1) or c in (0, C - 1)) and board[r][c] == "O"]
    for r, c in stack:
        safe[r][c] = True
    while stack:
        y, x = stack.pop()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and board[ny][nx] == "O" and not safe[ny][nx]:
                safe[ny][nx] = True
                stack.append((ny, nx))
    for r in range(R):
        for c in range(C):
            if board[r][c] == "O" and not safe[r][c]:
                board[r][c] = "X"
    return board
`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      why: "One traversal plus one scan.",
    },
  ],
  vizInput: "[[\"X\", \"X\", \"X\", \"X\"], [\"X\", \"O\", \"O\", \"X\"], [\"X\", \"X\", \"O\", \"X\"], [\"X\", \"O\", \"X\", \"X\"]]",
};

export default content;
