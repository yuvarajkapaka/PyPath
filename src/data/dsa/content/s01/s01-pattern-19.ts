import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-19",
  story: "Two curtains closing on a stage: the gap in the middle widens, then narrows again.",
  task: [
    "Write `print_symmetric_void(n)` that prints `2n` rows, no spaces between stars.",
    "Top half, row `i` (from 0): `n - i` stars, `2i` spaces, `n - i` stars. Bottom half, row `i` (from 0): `i + 1` stars, `2(n - i - 1)` spaces, `i + 1` stars.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "********\n***  ***\n**    **\n*      *\n*      *\n**    **\n***  ***\n********", why: "8 rows; the gap opens up to 6 spaces and closes again." },
    { input: "n = 1", output: "**\n**", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_symmetric_void(n: int) -> None:
    # Top half: the gap grows by 2. Bottom half: it shrinks by 2.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_symmetric_void",
    reference: `def print_symmetric_void(n: int) -> None:
    for i in range(n):
        side = "*" * (n - i)
        print(side + " " * (2 * i) + side)
    for i in range(n):
        side = "*" * (i + 1)
        print(side + " " * (2 * (n - i - 1)) + side)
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
    "Each row is stars, a gap, then the same number of stars. Track just two numbers: side width and gap width.",
    "Top half: sides shrink (`n - i`), gap grows (`2i`). Bottom half: the reverse.",
    "for i in 0..n-1: side = n-i, gap = 2i\nfor i in 0..n-1: side = i+1, gap = 2(n-i-1)\neach row: side stars + gap spaces + side stars",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Three inner loops per row (stars, spaces, stars), twice over for the two halves."],
      code: `def print_symmetric_void(n: int) -> None:
    for i in range(n):
        for _ in range(n - i):
            print("*", end="")
        for _ in range(2 * i):
            print(" ", end="")
        for _ in range(n - i):
            print("*", end="")
        print()
    for i in range(n):
        for _ in range(i + 1):
            print("*", end="")
        for _ in range(2 * (n - i - 1)):
            print(" ", end="")
        for _ in range(i + 1):
            print("*", end="")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Make one side with `\"*\" * width` and reuse it on both sides of the gap."],
      code: `def print_symmetric_void(n: int) -> None:
    for i in range(n):
        side = "*" * (n - i)
        print(side + " " * (2 * i) + side)
    for i in range(n):
        side = "*" * (i + 1)
        print(side + " " * (2 * (n - i - 1)) + side)
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
