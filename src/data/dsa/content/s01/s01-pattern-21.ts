import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-21",
  story: "A picture frame: a solid border with an empty middle.",
  task: [
    "Write `print_hollow_square(n)` that prints an `n × n` square, no spaces between characters.",
    "Cells on the first or last row, or the first or last column, are `*`. Every other cell is a space.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "****\n*  *\n*  *\n****", why: "A 4 × 4 frame." },
    { input: "n = 1", output: "*", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_hollow_square(n: int) -> None:
    # Border cells are '*', inside cells are spaces.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_hollow_square",
    reference: `def print_hollow_square(n: int) -> None:
    for i in range(n):
        if i == 0 or i == n - 1:
            print("*" * n)
        else:
            print("*" + " " * (n - 2) + "*")
`,
    tests: [
      { args: "4", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2 – n = 1" },
      { args: "3", visible: true, note: "n = 3" },
      { args: "2", note: "n = 2" },
      { args: "5", note: "n = 5" },
      { args: "7", note: "n = 7" },
      { args: "10", note: "n = 10" },
      { args: "20", note: "the largest allowed n" },
    ],
  },
  hints: [
    "Decide each cell on its own: is it on the edge?",
    "A cell `(i, j)` is on the border when `i` or `j` is `0` or `n - 1`. The top and bottom rows are full.",
    "for i in 0..n-1:\n    if first or last row: print n stars\n    else: print * + (n-2) spaces + *",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Visit every cell `(i, j)` and print `*` if it touches an edge, a space otherwise."],
      code: `def print_hollow_square(n: int) -> None:
    for i in range(n):
        for j in range(n):
            if i == 0 or j == 0 or i == n - 1 or j == n - 1:
                print("*", end="")
            else:
                print(" ", end="")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Only two kinds of row exist: a full row and a `*   *` row. Build each directly."],
      code: `def print_hollow_square(n: int) -> None:
    for i in range(n):
        if i == 0 or i == n - 1:
            print("*" * n)
        else:
            print("*" + " " * (n - 2) + "*")
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same O(n²) output, but the row-level view is easier to read and avoids n² `if` checks.",
    },
  ],
  vizInput: "3",
};

export default content;
