import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-10",
  story: "A tide chart: the water rises one mark at a time, peaks, then falls back.",
  task: [
    "Write `print_half_diamond(n)` that prints `2n - 1` rows.",
    "The star count goes 1, 2, ..., n, then back down to 1. Stars are separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "*\n* *\n* * *\n* * * *\n* * *\n* *\n*", why: "7 rows: up to 4 stars and back." },
    { input: "n = 1", output: "*", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_half_diamond(n: int) -> None:
    # Star counts 1, 2, ..., n, ..., 2, 1.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_half_diamond",
    reference: `def print_half_diamond(n: int) -> None:
    for i in range(1, 2 * n):
        count = i if i <= n else 2 * n - i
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
    "Count the rows: there are 2n - 1, and the widest is in the middle.",
    "For row `i` from 1 to 2n-1, the count is `i` while `i ≤ n`, then `2n - i`.",
    "for i in 1..2n-1:\n    count = i if i <= n else 2n - i\n    print count stars",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Two loops: one climbing from 1 to n, one falling from n-1 to 1."],
      code: `def print_half_diamond(n: int) -> None:
    for i in range(1, n + 1):
        for _ in range(i):
            print("*", end=" ")
        print()
    for i in range(n - 1, 0, -1):
        for _ in range(i):
            print("*", end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["One loop over all 2n-1 rows; a formula gives the count."],
      code: `def print_half_diamond(n: int) -> None:
    for i in range(1, 2 * n):
        count = i if i <= n else 2 * n - i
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
