import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-4",
  story: "A bakery shelf: shelf 1 has one bun, shelf 2 has two cakes, shelf 3 has three pies.",
  task: [
    "Write `print_repeat_triangle(n)` that prints `n` rows.",
    "Row `i` prints the number `i`, `i` times, separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "1\n2 2\n3 3 3\n4 4 4 4", why: "4 rows; row i repeats i." },
    { input: "n = 1", output: "1", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_repeat_triangle(n: int) -> None:
    # Row i prints the number i, i times.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_repeat_triangle",
    reference: `def print_repeat_triangle(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join([str(i)] * i))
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
    "This time the number printed depends on the row, not the column.",
    "Row `i` is `i` copies of `str(i)`: `[str(i)] * i`, joined with spaces.",
    "for i in 1..n:\n    print i, repeated i times",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Outer loop over rows; the inner loop prints the row number `i` once per column."],
      code: `def print_repeat_triangle(n: int) -> None:
    for i in range(1, n + 1):
        for _ in range(i):
            print(i, end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["`[str(i)] * i` makes the row's pieces; join them with spaces."],
      code: `def print_repeat_triangle(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join([str(i)] * i))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
