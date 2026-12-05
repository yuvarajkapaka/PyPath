import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-20",
  story: "A butterfly opening its wings: the wings spread until they touch, then fold back.",
  task: [
    "Write `print_butterfly(n)` that prints `2n - 1` rows, no spaces between stars.",
    "For row `i` from 1 to `2n - 1`, let `k = i` while `i ≤ n`, else `k = 2n - i`. The row is `k` stars, `2(n - k)` spaces, `k` stars.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "*      *\n**    **\n***  ***\n********\n***  ***\n**    **\n*      *", why: "7 rows; the middle row is solid." },
    { input: "n = 1", output: "**", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_butterfly(n: int) -> None:
    # k grows 1..n then shrinks; each row is k stars, 2(n-k) spaces, k stars.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_butterfly",
    reference: `def print_butterfly(n: int) -> None:
    for i in range(1, 2 * n):
        k = i if i <= n else 2 * n - i
        wing = "*" * k
        print(wing + " " * (2 * (n - k)) + wing)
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
    "It's Pattern 19 turned inside out: the wings start thin and the middle row is solid.",
    "The wing width goes 1..n..1 (like Pattern 10). The gap is whatever is left: `2(n - k)`.",
    "for i in 1..2n-1:\n    k = i if i <= n else 2n - i\n    print k stars + 2(n-k) spaces + k stars",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Work out `k`, then three inner loops print the wing, the gap and the wing."],
      code: `def print_butterfly(n: int) -> None:
    for i in range(1, 2 * n):
        k = i if i <= n else 2 * n - i
        for _ in range(k):
            print("*", end="")
        for _ in range(2 * (n - k)):
            print(" ", end="")
        for _ in range(k):
            print("*", end="")
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Build one wing with `\"*\" * k` and use it twice."],
      code: `def print_butterfly(n: int) -> None:
    for i in range(1, 2 * n):
        k = i if i <= n else 2 * n - i
        wing = "*" * k
        print(wing + " " * (2 * (n - k)) + wing)
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
