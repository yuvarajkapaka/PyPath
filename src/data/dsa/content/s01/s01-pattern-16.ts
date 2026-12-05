import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-16",
  story: "Name tags for teams: team A has one member, team B has two, team C has three.",
  task: [
    "Write `print_letter_ramp(n)` that prints `n` rows (`n` is at most 26).",
    "Row `i` (from 1) prints the `i`-th letter, `i` times, separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "A\nB B\nC C C\nD D D D", why: "4 rows; row i repeats its letter." },
    { input: "n = 1", output: "A", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 26"],
  starter: `def print_letter_ramp(n: int) -> None:
    # Row i: the i-th letter, i times.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_letter_ramp",
    reference: `def print_letter_ramp(n: int) -> None:
    for i in range(n):
        print(" ".join([chr(ord("A") + i)] * (i + 1)))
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
    "The letter depends on the row only, like the numbers in Pattern 4.",
    "Row `i` (from 0) uses the letter `chr(ord(\"A\") + i)`, repeated `i + 1` times.",
    "for i in 0..n-1:\n    letter = chr(A + i)\n    print letter, i+1 times",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Inner loop prints the row's letter `i + 1` times."],
      code: `def print_letter_ramp(n: int) -> None:
    for i in range(n):
        for _ in range(i + 1):
            print(chr(65 + i), end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["`[letter] * (i + 1)` then join with spaces."],
      code: `def print_letter_ramp(n: int) -> None:
    for i in range(n):
        print(" ".join([chr(ord("A") + i)] * (i + 1)))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
