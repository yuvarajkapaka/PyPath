import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-8",
  story: "A funnel seen from the side: wide at the top, narrowing to a point.",
  task: [
    "Write `print_inverted_pyramid(n)` that prints the pyramid upside down.",
    "Row `i` (from 0) has `i` spaces, then `2·(n - i) - 1` stars. No spaces between stars.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "*******\n *****\n  ***\n   *", why: "4 rows; it narrows by 2 each row." },
    { input: "n = 1", output: "*", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_inverted_pyramid(n: int) -> None:
    # Row i: i spaces, then 2(n - i) - 1 stars.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_inverted_pyramid",
    reference: `def print_inverted_pyramid(n: int) -> None:
    for i in range(n):
        print(" " * i + "*" * (2 * (n - i) - 1))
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
    "It's the pyramid read from the bottom up. What happens to the spaces and stars each row?",
    "Spaces grow by one (`i`), stars shrink by two (`2(n - i) - 1`).",
    "for i in 0..n-1:\n    print i spaces + (2(n-i)-1) stars",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["One loop for the leading spaces, one for the stars."],
      code: `def print_inverted_pyramid(n: int) -> None:
    for i in range(n):
        for _ in range(i):
            print(" ", end="")
        for _ in range(2 * (n - i) - 1):
            print("*", end="")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Build the row with string repetition: `\" \" * i + \"*\" * (2 * (n - i) - 1)`."],
      code: `def print_inverted_pyramid(n: int) -> None:
    for i in range(n):
        print(" " * i + "*" * (2 * (n - i) - 1))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
