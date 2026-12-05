import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-18",
  story: "Sunset over a ruler: each row reveals one more letter to the left, always ending at the same last letter.",
  task: [
    "Write `print_letter_climb(n)` that prints `n` rows (`n` is at most 26).",
    "Let `last` be the `n`-th letter. Row 1 is just `last`; each next row starts one letter earlier and runs up to `last`. Letters are separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "D\nC D\nB C D\nA B C D", why: "4 rows, each ending at D." },
    { input: "n = 1", output: "A", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 26"],
  starter: `def print_letter_climb(n: int) -> None:
    # Every row ends at the n-th letter; each row starts one letter earlier.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_letter_climb",
    reference: `def print_letter_climb(n: int) -> None:
    for i in range(n):
        first = n - 1 - i
        print(" ".join(chr(ord("A") + j) for j in range(first, n)))
`,
    tests: [
      { args: "4", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2 – n = 1" },
      { args: "3", visible: true, note: "n = 3" },
      { args: "2", note: "n = 2" },
      { args: "5", note: "n = 5" },
      { args: "7", note: "n = 7" },
      { args: "10", note: "n = 10" },
      { args: "26", note: "the largest allowed n" },
    ],
  },
  hints: [
    "Look at the last letter of each row. It never changes.",
    "Row `i` (from 0) starts at letter index `n - 1 - i` and runs up to `n - 1`.",
    "for i in 0..n-1:\n    print letters from index n-1-i up to n-1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Inner loop over the letter indexes `n - 1 - i .. n - 1`."],
      code: `def print_letter_climb(n: int) -> None:
    for i in range(n):
        for j in range(n - 1 - i, n):
            print(chr(65 + j), end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Join the row's letters with a generator expression."],
      code: `def print_letter_climb(n: int) -> None:
    for i in range(n):
        first = n - 1 - i
        print(" ".join(chr(ord("A") + j) for j in range(first, n)))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
