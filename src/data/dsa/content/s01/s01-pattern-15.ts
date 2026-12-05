import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-15",
  story: "Erasing a word from a whiteboard one letter at a time, from the end.",
  task: [
    "Write `print_reverse_letter_triangle(n)` that prints `n` rows (`n` is at most 26).",
    "The first row holds the first `n` letters; each next row drops the last letter. Letters are separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "A B C D\nA B C\nA B\nA", why: "4 rows, shrinking from the right." },
    { input: "n = 1", output: "A", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 26"],
  starter: `def print_reverse_letter_triangle(n: int) -> None:
    # First row A..(n-th letter), then one letter fewer each row.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_reverse_letter_triangle",
    reference: `def print_reverse_letter_triangle(n: int) -> None:
    for count in range(n, 0, -1):
        print(" ".join(chr(ord("A") + j) for j in range(count)))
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
    "Same as the letter triangle, but the rows shrink.",
    "Count down from n to 1 and print that many letters from A.",
    "for count from n down to 1:\n    print the first count letters",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Row `i` (from 0) prints `n - i` letters one at a time."],
      code: `def print_reverse_letter_triangle(n: int) -> None:
    for i in range(n):
        for j in range(n - i):
            print(chr(65 + j), end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Count down with `range(n, 0, -1)` and join each row."],
      code: `def print_reverse_letter_triangle(n: int) -> None:
    for count in range(n, 0, -1):
        print(" ".join(chr(ord("A") + j) for j in range(count)))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
