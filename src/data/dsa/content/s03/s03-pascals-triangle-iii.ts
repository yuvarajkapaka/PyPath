import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-pascals-triangle-iii",
  story: "A teacher draws the first few rows of Pascal's triangle on the board for the class.",
  task: [
    "Given `n`, return the first `n` rows of Pascal's triangle as a list of lists.",
  ],
  examples: [
    { input: "n = 5", output: "[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]", why: "Rows 1 to 5." },
    { input: "n = 1", output: "[[1]]", why: "Just [[1]]." },
    { input: "n = 2", output: "[[1], [1, 1]]", why: "[[1], [1, 1]]." },
  ],
  constraints: ["1 ≤ n ≤ 300"],
  starter: `def pascal_triangle(n: int) -> list[list[int]]:
    # Return the first n rows.
    pass
`,
  judge: {
    mode: "exact",
    fn: "pascal_triangle",
    complexity: "O(n²)",
    reference: `def pascal_triangle(n: int) -> list[list[int]]:
    rows = [[1]]
    for _ in range(n - 1):
        prev = rows[-1]
        rows.append([1] + [prev[i] + prev[i + 1] for i in range(len(prev) - 1)] + [1])
    return rows
`,
    tests: [
      { args: "5", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2" },
      { args: "2", visible: true, note: "example 3" },
      { args: "3", note: "three rows" },
      { args: "6", note: "six rows" },
      { args: "10", note: "ten rows" },
      { args: "30", note: "thirty rows" },
      { args: "300", note: "the largest input" },
    ],
  },
  hints: [
    "Each row comes from the row above it.",
    "New row = `1`, then the sums of neighbouring pairs from the previous row, then `1`.",
    "rows = [[1]]\nrepeat n-1 times:\n    prev = rows[-1]\n    rows.append([1] + [prev[i] + prev[i+1] for i in 0..len(prev)-2] + [1])\nreturn rows",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Compute every entry separately with the nCr formula."],
      code: `def pascal_triangle(n: int) -> list[list[int]]:
    def comb(a: int, b: int) -> int:
        result = 1
        for i in range(b):
            result = result * (a - i) // (i + 1)
        return result

    return [[comb(r, c) for c in range(r + 1)] for r in range(n)]
`,
      time: "O(n³)",
      space: "O(1) besides the answer",
    },
    {
      name: "Optimal",
      idea: ["Build each row from the previous one with pairwise sums. The answer itself has about n²/2 numbers, so you can't do better."],
      code: `def pascal_triangle(n: int) -> list[list[int]]:
    rows = [[1]]
    for _ in range(n - 1):
        prev = rows[-1]
        rows.append([1] + [prev[i] + prev[i + 1] for i in range(len(prev) - 1)] + [1])
    return rows
`,
      time: "O(n²)",
      space: "O(1) besides the answer",
      why: "Each number costs one addition.",
    },
  ],
  vizInput: "5",
};

export default content;
