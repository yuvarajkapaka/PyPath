import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-14",
  story: "A child writing the alphabet: one letter the first day, two the next, three after that.",
  task: [
    "Write `print_letter_triangle(n)` that prints `n` rows (`n` is at most 26).",
    "Row `i` holds the first `i` capital letters, separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "A\nA B\nA B C\nA B C D", why: "4 rows; row i spells the first i letters." },
    { input: "n = 1", output: "A", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 26"],
  starter: `def print_letter_triangle(n: int) -> None:
    # Row i: the first i letters, A B C ...
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_letter_triangle",
    reference: `def print_letter_triangle(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(chr(ord("A") + j) for j in range(i)))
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
    "Letters are numbers in disguise: `ord(\"A\")` is 65 and `chr(66)` is \"B\".",
    "The j-th letter (from 0) is `chr(ord(\"A\") + j)`. Row `i` prints j = 0..i-1.",
    "for i in 1..n:\n    print chr(A + j) for j in 0..i-1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Inner loop over `j`, printing `chr(65 + j)` one at a time."],
      code: `def print_letter_triangle(n: int) -> None:
    for i in range(1, n + 1):
        for j in range(i):
            print(chr(65 + j), end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Join the letters for each row with a generator expression."],
      code: `def print_letter_triangle(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(chr(ord("A") + j) for j in range(i)))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
