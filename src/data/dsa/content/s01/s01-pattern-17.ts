import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-pattern-17",
  story: "A mountain silhouette where each layer climbs to a new letter at the peak, then comes back down.",
  task: [
    "Write `print_letter_hill(n)` that prints a centred hill of `n` rows (`n` is at most 26).",
    "Row `i` (from 0) has `n - i - 1` spaces, then the letters A up to the `(i+1)`-th letter and back down to A, with no spaces between letters.",
    "Print the pattern; don't return anything.",
  ],
  examples: [
    { input: "n = 4", output: "   A\n  ABA\n ABCBA\nABCDCBA", why: "4 rows; each row peaks at a new letter." },
    { input: "n = 1", output: "A", why: "The smallest case: check it doesn't break." },
  ],
  constraints: ["1 ≤ n ≤ 26"],
  starter: `def print_letter_hill(n: int) -> None:
    # Row i: (n-i-1) spaces, then A..peak..A.
    pass
`,
  judge: {
    mode: "stdout",
    fn: "print_letter_hill",
    reference: `def print_letter_hill(n: int) -> None:
    for i in range(n):
        up = "".join(chr(ord("A") + j) for j in range(i + 1))
        print(" " * (n - i - 1) + up + up[-2::-1])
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
    "It's Pattern 7's pyramid, with letters instead of stars. The middle letter is the highest.",
    "Each row has `2i + 1` letters: climb from A for the first half, then step back down.",
    "for i in 0..n-1:\n    up = A..chr(A+i)\n    print (n-i-1) spaces + up + up reversed without its last letter",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Walk across the `2i + 1` positions, counting the letter up until the middle and down after it."],
      code: `def print_letter_hill(n: int) -> None:
    for i in range(n):
        for _ in range(n - i - 1):
            print(" ", end="")
        mid = (2 * i + 1) // 2
        letter = 65
        for j in range(2 * i + 1):
            print(chr(letter), end="")
            if j < mid:
                letter += 1
            else:
                letter -= 1
        print()
`,
      time: "O(n²): one print call per character",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Build the rising half once; the falling half is that string reversed without the peak: `up[-2::-1]`."],
      code: `def print_letter_hill(n: int) -> None:
    for i in range(n):
        up = "".join(chr(ord("A") + j) for j in range(i + 1))
        print(" " * (n - i - 1) + up + up[-2::-1])
`,
      time: "O(n²): proportional to the characters printed, which is the size of the output",
      space: "O(n) for one row",
      why: "Same Big-O (you can't print faster than the output's size), but one print per row instead of per character, and the code reads like the picture.",
    },
  ],
  vizInput: "3",
};

export default content;
