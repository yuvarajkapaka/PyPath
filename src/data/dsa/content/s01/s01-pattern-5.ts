import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-5",
  story: "A countdown pyramid of cups: the first row has n cups, each row above has one fewer.",
  task: [
    "Write `print_inverted_triangle(n)` that prints `n` rows.",
    "The first row has `n` stars, the next `n - 1`, down to `1`, separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "* * * *\n* * *\n* *\n*", why: "4 rows, shrinking by one star each row." },
    { input: "n = 1", output: "*", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_inverted_triangle(n: int) -> None:
    # First row n stars, then n-1, ..., 1.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_inverted_triangle",
    reference: `def print_inverted_triangle(n: int) -> None:
    for count in range(n, 0, -1):
        print(" ".join(["*"] * count))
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
    "Write the star count next to each row: n, n-1, ..., 1.",
    "Loop the count down with `range(n, 0, -1)`, or loop `i` up and print `n - i` stars.",
    "for count from n down to 1:\n    print count stars",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Row `i` (from 0) prints `n - i` stars, one at a time."],
      code: `def print_inverted_triangle(n: int) -> None:
    for i in range(n):
        for _ in range(n - i):
            print("*", end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Count down with `range(n, 0, -1)` and build each row with `join`."],
      code: `def print_inverted_triangle(n: int) -> None:
    for count in range(n, 0, -1):
        print(" ".join(["*"] * count))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
