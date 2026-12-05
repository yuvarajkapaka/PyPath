import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-6",
  story: "Tearing tickets off a strip: each row you print has one ticket fewer than the last.",
  task: [
    "Write `print_inverted_numbers(n)` that prints `n` rows.",
    "The first row is `1 2 ... n`; each next row drops the last number, ending with just `1`.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "1 2 3 4\n1 2 3\n1 2\n1", why: "4 rows; each row loses its last number." },
    { input: "n = 1", output: "1", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_inverted_numbers(n: int) -> None:
    # Rows 1..n, then 1..n-1, ..., then 1.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_inverted_numbers",
    reference: `def print_inverted_numbers(n: int) -> None:
    for last in range(n, 0, -1):
        print(" ".join(str(j) for j in range(1, last + 1)))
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
    "Each row always starts at 1. Only the last number changes.",
    "The last number goes n, n-1, ..., 1. Print `1..last` on each row.",
    "for last from n down to 1:\n    print 1..last",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Row `i` (from 0) prints 1 up to `n - i`."],
      code: `def print_inverted_numbers(n: int) -> None:
    for i in range(n):
        for j in range(1, n - i + 1):
            print(j, end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Loop `last` down from n and join `range(1, last + 1)`."],
      code: `def print_inverted_numbers(n: int) -> None:
    for last in range(n, 0, -1):
        print(" ".join(str(j) for j in range(1, last + 1)))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
