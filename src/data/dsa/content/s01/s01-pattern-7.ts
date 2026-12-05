import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-7",
  story: "Stacking oranges in a shop window: each layer is two wider, and the whole stack is centred.",
  task: [
    "Write `print_pyramid(n)` that prints a centred pyramid of `n` rows.",
    "Row `i` (from 0) has `n - i - 1` spaces, then `2·i + 1` stars. No spaces between stars.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "   *\n  ***\n *****\n*******", why: "4 rows; each row is 2 stars wider and centred." },
    { input: "n = 1", output: "*", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_pyramid(n: int) -> None:
    # Row i: (n - i - 1) spaces, then (2i + 1) stars.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_pyramid",
    reference: `def print_pyramid(n: int) -> None:
    for i in range(n):
        print(" " * (n - i - 1) + "*" * (2 * i + 1))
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
    "Each row has two parts: some spaces to push it right, then the stars. Count both for n = 4.",
    "Spaces shrink by one per row (`n - i - 1`); stars grow by two (`2i + 1`).",
    "for i in 0..n-1:\n    print (n-i-1) spaces + (2i+1) stars",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Two inner loops per row: one for the spaces, one for the stars, printing a character at a time."],
      code: `def print_pyramid(n: int) -> None:
    for i in range(n):
        for _ in range(n - i - 1):
            print(" ", end="")
        for _ in range(2 * i + 1):
            print("*", end="")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["String repetition builds the row: `\" \" * (n - i - 1) + \"*\" * (2 * i + 1)`."],
      code: `def print_pyramid(n: int) -> None:
    for i in range(n):
        print(" " * (n - i - 1) + "*" * (2 * i + 1))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
