import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-9",
  story: "A kite made of two halves: a pyramid on top, the same pyramid flipped below.",
  task: [
    "Write `print_diamond(n)` that prints the `n`-row pyramid, then the `n`-row upside-down pyramid right under it.",
    "So the widest row appears twice, once in each half. No spaces between stars.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "   *\n  ***\n *****\n*******\n*******\n *****\n  ***\n   *", why: "8 rows: 4 growing, then 4 shrinking." },
    { input: "n = 1", output: "*\n*", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_diamond(n: int) -> None:
    # The pyramid, then the upside-down pyramid.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_diamond",
    reference: `def print_diamond(n: int) -> None:
    for i in range(n):
        print(" " * (n - i - 1) + "*" * (2 * i + 1))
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
    "You've already drawn both halves in the last two patterns.",
    "Print the pyramid (Pattern 7), then the upside-down pyramid (Pattern 8). That's 2n rows.",
    "top half:    for i in 0..n-1: (n-i-1) spaces + (2i+1) stars\nbottom half: for i in 0..n-1: i spaces + (2(n-i)-1) stars",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Two blocks of nested loops, one per half, printing characters one by one."],
      code: `def print_diamond(n: int) -> None:
    for i in range(n):
        for _ in range(n - i - 1):
            print(" ", end="")
        for _ in range(2 * i + 1):
            print("*", end="")
        print()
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
      idea: ["Each half is one loop that builds its rows with string repetition."],
      code: `def print_diamond(n: int) -> None:
    for i in range(n):
        print(" " * (n - i - 1) + "*" * (2 * i + 1))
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
