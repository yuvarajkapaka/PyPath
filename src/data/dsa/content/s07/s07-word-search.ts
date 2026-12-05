import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-word-search",
  story: "A word-search puzzle: can you trace the word through neighbouring letters without reusing a square?",
  task: [
    "Given a grid of letters `board` and a `word`, return `True` if the word can be traced through cells that are **horizontally or vertically adjacent**, using each cell at most once.",
  ],
  examples: [
    { input: "board = [[A, B, C, E], [S, F, C, S], [A, D, E, E]], word = \"ABCCED\"", output: "True", why: "A→B→C→C→E→D works." },
    { input: "same board, word = \"ABCB\"", output: "False", why: "The second B would reuse a cell." },
    { input: "board = [[\"a\"]], word = \"a\"", output: "True", why: "Found." },
  ],
  constraints: ["1 ≤ m, n ≤ 6", "1 ≤ len(word) ≤ 15"],
  starter: `def exist(board: list[list[str]], word: str) -> bool:
    # Return True if word can be traced through adjacent cells without reuse.
    pass
`,
  judge: {
    mode: "exact",
    fn: "exist",
    complexity: "O(m · n · 3^len)",
    reference: `def exist(board: list[list[str]], word: str) -> bool:
    m, n = len(board), len(board[0])
    from collections import Counter
    have = Counter(ch for row in board for ch in row)
    if any(have[ch] < c for ch, c in Counter(word).items()):
        return False
    if have[word[0]] > have[word[-1]]:
        word = word[::-1]

    def go(r: int, c: int, i: int) -> bool:
        if board[r][c] != word[i]:
            return False
        if i == len(word) - 1:
            return True
        board[r][c] = "#"
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < m and 0 <= nc < n and go(nr, nc, i + 1):
                board[r][c] = word[i]
                return True
        board[r][c] = word[i]
        return False

    return any(go(r, c, 0) for r in range(m) for c in range(n))
`,
    tests: [
      { args: "[[\"A\", \"B\", \"C\", \"E\"], [\"S\", \"F\", \"C\", \"S\"], [\"A\", \"D\", \"E\", \"E\"]], \"ABCCED\"", visible: true, note: "example 1" },
      { args: "[[\"A\", \"B\", \"C\", \"E\"], [\"S\", \"F\", \"C\", \"S\"], [\"A\", \"D\", \"E\", \"E\"]], \"ABCB\"", visible: true, note: "example 2 – no reuse" },
      { args: "[[\"a\"]], \"a\"", visible: true, note: "example 3" },
      { args: "[[\"a\"]], \"b\"", note: "one cell, wrong letter" },
      { args: "[[\"A\", \"B\", \"C\", \"E\"], [\"S\", \"F\", \"C\", \"S\"], [\"A\", \"D\", \"E\", \"E\"]], \"SEE\"", note: "ends at the edge" },
      { args: "[[\"a\", \"b\"], [\"c\", \"d\"]], \"abdc\"", note: "around a square" },
      { args: "[[\"a\", \"b\"], [\"c\", \"d\"]], \"abcd\"", note: "not adjacent" },
      { args: "[[\"a\", \"a\"]], \"aaa\"", note: "too long" },
      { args: "[[\"A\"] * 6 for _ in range(6)], \"AAAAAAAAAAAAAB\"", large: true, note: "all A's, the B is missing" },
      { args: "[[\"A\"] * 6 for _ in range(5)] + [[\"A\"] * 5 + [\"B\"]], \"BAAAAAAAAAAAAA\"", large: true, note: "the B is the rare corner" },
    ],
  },
  hints: [
    "Try every cell as the start. From there, explore neighbours that match the next letter.",
    "DFS with backtracking: mark the current cell as used (e.g. overwrite it with `#`), try the 4 neighbours for the next letter, then restore the cell.",
    "go(r, c, i):\n    if board[r][c] != word[i]: return False\n    if i is the last index: return True\n    mark (r, c); try 4 neighbours with i + 1; unmark\nreturn any(go(r, c, 0) for every cell)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["**Backtracking.** DFS from every cell, marking cells in use and restoring them on the way back."],
      code: `def exist(board: list[list[str]], word: str) -> bool:
    m, n = len(board), len(board[0])

    def go(r: int, c: int, i: int) -> bool:
        if i == len(word):
            return True
        if not (0 <= r < m and 0 <= c < n) or board[r][c] != word[i]:
            return False
        board[r][c] = "#"
        found = go(r + 1, c, i + 1) or go(r - 1, c, i + 1) or go(r, c + 1, i + 1) or go(r, c - 1, i + 1)
        board[r][c] = word[i]
        return found

    return any(go(r, c, 0) for r in range(m) for c in range(n))
`,
      time: "O(m · n · 3^len)",
      space: "O(len) depth",
      why: "The standard solution. It can still crawl on boards full of one letter.",
    },
    {
      name: "Optimal",
      idea: ["Backtracking plus two cheap prunes: give up at once if the board lacks enough of some letter, and search from the **rarer end** of the word (reverse it if its last letter is less common).", "On an all-A board the plain search explores millions of paths before failing; the letter count rejects it instantly."],
      code: `def exist(board: list[list[str]], word: str) -> bool:
    m, n = len(board), len(board[0])
    from collections import Counter
    have = Counter(ch for row in board for ch in row)
    if any(have[ch] < c for ch, c in Counter(word).items()):
        return False
    if have[word[0]] > have[word[-1]]:
        word = word[::-1]

    def go(r: int, c: int, i: int) -> bool:
        if board[r][c] != word[i]:
            return False
        if i == len(word) - 1:
            return True
        board[r][c] = "#"
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < m and 0 <= nc < n and go(nr, nc, i + 1):
                board[r][c] = word[i]
                return True
        board[r][c] = word[i]
        return False

    return any(go(r, c, 0) for r in range(m) for c in range(n))
`,
      time: "O(m · n · 3^len) worst case",
      space: "O(len) depth",
      why: "Same worst case, but the bad cases are caught before the search starts.",
    },
  ],
  vizInput: "[[\"A\", \"B\", \"C\", \"E\"], [\"S\", \"F\", \"C\", \"S\"], [\"A\", \"D\", \"E\", \"E\"]], \"ABCCED\"",
};

export default content;
