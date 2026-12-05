import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-2",
  story: "A staircase made of blocks: step 1 has one block, step 2 has two, and so on.",
  task: [
    "Write `print_right_triangle(n)` that prints a right-angled triangle of stars with `n` rows.",
    "Row `i` (counting from 1) has `i` stars, separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "*\n* *\n* * *\n* * * *", why: "4 rows; row i has i stars." },
    { input: "n = 1", output: "*", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_right_triangle(n: int) -> None:
    # Row i has i stars, separated by spaces.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_right_triangle",
    reference: `def print_right_triangle(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(["*"] * i))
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
    "Compare each row with its row number. How many stars does row 3 have?",
    "Loop `i` from 1 to n. Row `i` is just `i` stars joined by spaces.",
    "for i in 1..n:\n    print i stars, separated by spaces",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["An outer loop for rows; the inner loop runs `i` times on row `i`, printing one star at a time."],
      code: `def print_right_triangle(n: int) -> None:
    for i in range(1, n + 1):
        for _ in range(i):
            print("*", end=" ")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Build row `i` in one go with `\" \".join([\"*\"] * i)`."],
      code: `def print_right_triangle(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(["*"] * i))
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
