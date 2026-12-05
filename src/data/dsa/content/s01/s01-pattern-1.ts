import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-1",
  story: "You're tiling a square patio: n rows, each with n tiles.",
  task: [
    "Write `print_square(n)` that **prints** a square of stars: `n` rows, and each row has `n` stars separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 3", output: "* * *\n* * *\n* * *", why: "3 rows, each with 3 stars." },
    { input: "n = 1", output: "*", why: "One row with one star." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_square(n: int) -> None:
    # Print n rows. Each row has n stars separated by spaces.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_square",
    reference: `def print_square(n: int) -> None:
    row = " ".join(["*"] * n)
    for _ in range(n):
        print(row)
`,
    tests: [
      { args: "3", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2 – a single star" },
      { args: "5", visible: true, note: "a 5 × 5 square" },
      { args: "2", note: "a 2 × 2 square" },
      { args: "4", note: "a 4 × 4 square" },
      { args: "7", note: "an odd size" },
      { args: "10", note: "a 10 × 10 square" },
      { args: "20", note: "the largest square" },
    ],
  },
  hints: [
    "Every row looks exactly the same. Work out what one row is, then print it `n` times.",
    "One row is `n` stars with a space between each pair. `\" \".join([\"*\"] * n)` builds it; a loop over `range(n)` prints it n times.",
    "row = n stars joined by spaces\nrepeat n times:\n    print(row)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: [
        "Two loops, like reading a grid: the outer loop goes down the rows, the inner loop prints one star at a time on the same line.",
        "`print(\"*\", end=\" \")` stays on the line; an empty `print()` ends the row. (Each row ends with a space, which is fine here.)",
      ],
      code: `def print_square(n: int) -> None:
    for row in range(n):
        for col in range(n):
            print("*", end=" ")
        print()
`,
      time: "O(n²): there are n × n stars to print",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Build the row once with `\" \".join`, then print that same string n times."],
      code: `def print_square(n: int) -> None:
    row = " ".join(["*"] * n)
    for _ in range(n):
        print(row)
`,
      time: "O(n²) characters printed (that's the size of the answer, so nothing can beat it)",
      space: "O(n) for the row",
      why: "Same Big-O, but one print call per row instead of one per star, and no trailing spaces.",
    },
  ],
  vizInput: "3",
};

export default content;
