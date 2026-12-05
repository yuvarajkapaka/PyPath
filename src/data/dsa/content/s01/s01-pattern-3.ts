import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-3",
  story: "Kids line up for a photo: row 1 holds card 1, row 2 holds cards 1 and 2, and so on.",
  task: [
    "Write `print_number_triangle(n)` that prints `n` rows.",
    "Row `i` holds the numbers `1` to `i`, separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "1\n1 2\n1 2 3\n1 2 3 4", why: "4 rows; row i counts from 1 to i." },
    { input: "n = 1", output: "1", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_number_triangle(n: int) -> None:
    # Row i prints 1 2 ... i.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_number_triangle",
    reference: `def print_number_triangle(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(str(j) for j in range(1, i + 1)))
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
    "Same shape as the star triangle. What changes is *what* you print: the column number instead of a star.",
    "Inner loop `j` from 1 to `i`; print `j` instead of `*`.",
    "for i in 1..n:\n    print 1, 2, ..., i separated by spaces",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Outer loop over rows, inner loop `j` from 1 to `i` printing `j`."],
      code: `def print_number_triangle(n: int) -> None:
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            print(j, end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Make the row with `\" \".join(str(j) for j in range(1, i + 1))` and print it once."],
      code: `def print_number_triangle(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(str(j) for j in range(1, i + 1)))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
