import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-13",
  story: "Numbering seats in a theatre that widens by one seat each row, counting without restarting.",
  task: [
    "Write `print_floyd_triangle(n)` that prints `n` rows.",
    "Row `i` has `i` numbers. The numbers keep counting up across rows: 1, then 2 3, then 4 5 6… separated by single spaces.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "1\n2 3\n4 5 6\n7 8 9 10", why: "4 rows; the count runs from 1 to 10." },
    { input: "n = 1", output: "1", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 20"],
  starter: `def print_floyd_triangle(n: int) -> None:
    # Keep a counter that never resets between rows.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_floyd_triangle",
    reference: `def print_floyd_triangle(n: int) -> None:
    num = 1
    for i in range(1, n + 1):
        print(" ".join(str(k) for k in range(num, num + i)))
        num += i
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
    "Unlike Pattern 3, the numbers don't restart on each row.",
    "Keep one counter outside both loops; print it and add 1 each time.",
    "num = 1\nfor i in 1..n:\n    repeat i times: print num; num += 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["A counter outside the loops, printed and increased once per cell."],
      code: `def print_floyd_triangle(n: int) -> None:
    num = 1
    for i in range(1, n + 1):
        for _ in range(i):
            print(num, end=" ")
            num += 1
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Row `i` is the range `num .. num + i - 1`; print it, then jump `num` forward by `i`."],
      code: `def print_floyd_triangle(n: int) -> None:
    num = 1
    for i in range(1, n + 1):
        print(" ".join(str(k) for k in range(num, num + i)))
        num += i
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
