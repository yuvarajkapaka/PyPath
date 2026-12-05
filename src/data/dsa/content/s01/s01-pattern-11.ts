import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-11",
  story: "Light switches along a corridor, flipping on, off, on… and each new row starts opposite to the last.",
  task: [
    "Write `print_binary_triangle(n)` that prints `n` rows of 0s and 1s.",
    "Row `i` (from 0) has `i + 1` values. It starts with `1` when `i` is even and `0` when `i` is odd, then alternates. Values are separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "1\n0 1\n1 0 1\n0 1 0 1", why: "4 rows of alternating bits." },
    { input: "n = 1", output: "1", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_binary_triangle(n: int) -> None:
    # Row i starts with 1 if i is even, else 0, then alternates.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_binary_triangle",
    reference: `def print_binary_triangle(n: int) -> None:
    for i in range(n):
        start = 1 if i % 2 == 0 else 0
        print(" ".join(str((start + j) % 2) for j in range(i + 1)))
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
    "Look at the first value of each row: 1, 0, 1, 0… Then each value flips.",
    "Pick the start from `i % 2`, then flip with `value = 1 - value` after each print.",
    "for i in 0..n-1:\n    value = 1 if i even else 0\n    repeat i+1 times: print value; value = 1 - value",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep a `value` and flip it with `1 - value` after printing each one."],
      code: `def print_binary_triangle(n: int) -> None:
    for i in range(n):
        value = 1 if i % 2 == 0 else 0
        for _ in range(i + 1):
            print(value, end=" ")
            value = 1 - value
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["`(start + j) % 2` gives the j-th value directly, so the row is one `join`."],
      code: `def print_binary_triangle(n: int) -> None:
    for i in range(n):
        start = 1 if i % 2 == 0 else 0
        print(" ".join(str((start + j) % 2) for j in range(i + 1)))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
