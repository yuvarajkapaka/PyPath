import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-12",
  story: "A bridge with numbered planks counting up from both banks, meeting in the middle.",
  task: [
    "Write `print_number_crown(n)` that prints `n` rows (`n` is at most 9).",
    "Row `i` (from 1) is `1 2 … i` written without spaces, then `2·(n - i)` spaces, then `i … 2 1`.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "1      1\n12    21\n123  321\n12344321", why: "4 rows; the gap closes by 2 each row." },
    { input: "n = 1", output: "11", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 9"],
  starter: `def print_number_crown(n: int) -> None:
    # Row i: 1..i, then 2(n - i) spaces, then i..1 (no separators).
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_number_crown",
    reference: `def print_number_crown(n: int) -> None:
    for i in range(1, n + 1):
        left = "".join(str(j) for j in range(1, i + 1))
        print(left + " " * (2 * (n - i)) + left[::-1])
`,
    tests: [
      { args: "4", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2 – n = 1" },
      { args: "3", visible: true, note: "n = 3" },
      { args: "2", note: "n = 2" },
      { args: "5", note: "n = 5" },
      { args: "6", note: "n = 6" },
      { args: "8", note: "n = 8" },
      { args: "9", note: "the largest allowed n" },
    ],
  },
  hints: [
    "Split each row into three parts: numbers going up, a gap, numbers going down.",
    "Left part `1..i`, gap of `2(n - i)` spaces, right part `i..1`. The gap closes on the last row.",
    "for i in 1..n:\n    print 1..i, then 2(n-i) spaces, then i..1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Three inner loops per row: numbers up, spaces, numbers down."],
      code: `def print_number_crown(n: int) -> None:
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            print(j, end="")
        for _ in range(2 * (n - i)):
            print(" ", end="")
        for j in range(i, 0, -1):
            print(j, end="")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Build the left half once; the right half is the same string reversed (`left[::-1]`)."],
      code: `def print_number_crown(n: int) -> None:
    for i in range(1, n + 1):
        left = "".join(str(j) for j in range(1, i + 1))
        print(left + " " * (2 * (n - i)) + left[::-1])
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
