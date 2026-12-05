import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-pascals-triangle-ii",
  story: "An architect only needs the bottom row of a triangular brick wall to order materials.",
  task: [
    "Given `n` (counting from 1), return the **n-th row** of Pascal's triangle as a list.",
  ],
  examples: [
    { input: "n = 5", output: "[1, 4, 6, 4, 1]", why: "Row 5 is 1 4 6 4 1." },
    { input: "n = 1", output: "[1]", why: "Row 1 is just [1]." },
    { input: "n = 3", output: "[1, 2, 1]", why: "1 2 1." },
  ],
  constraints: ["1 ≤ n ≤ 1000"],
  starter: `def pascal_row(n: int) -> list[int]:
    # Return row n of Pascal's triangle (row 1 is [1]).
    pass
`,
  judge: {
    mode: "exact",
    fn: "pascal_row",
    complexity: "O(n)",
    reference: `def pascal_row(n: int) -> list[int]:
    row = [1]
    value = 1
    for k in range(1, n):
        value = value * (n - k) // k
        row.append(value)
    return row
`,
    tests: [
      { args: "5", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2" },
      { args: "3", visible: true, note: "example 3" },
      { args: "2", note: "row 2" },
      { args: "6", note: "row 6" },
      { args: "10", note: "row 10" },
      { args: "34", note: "row 34" },
      { args: "500", note: "row 500" },
      { args: "1000", note: "the largest row" },
    ],
  },
  hints: [
    "Each value in a row is a combination. Can you get the next one from the previous one?",
    "Going along row n, each value is the previous times `(n - k) / k` for k = 1, 2, … (with n counted from 1).",
    "row = [1]; value = 1\nfor k in 1..n-1:\n    value = value * (n - k) // k\n    row.append(value)\nreturn row",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Compute each entry independently with the nCr loop."],
      code: `def pascal_row(n: int) -> list[int]:
    def comb(a: int, b: int) -> int:
        result = 1
        for i in range(b):
            result = result * (a - i) // (i + 1)
        return result

    return [comb(n - 1, c) for c in range(n)]
`,
      time: "O(n²)",
      space: "O(1) besides the row",
    },
    {
      name: "Better",
      idea: ["Build the triangle row by row, each from the one before it."],
      code: `def pascal_row(n: int) -> list[int]:
    row = [1]
    for _ in range(n - 1):
        row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]
    return row
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Uses only additions.",
    },
    {
      name: "Optimal",
      idea: ["Walk along the row with the ratio between neighbours: `C(n−1, k) = C(n−1, k−1) × (n−k) / k`. One multiply and one divide per entry."],
      code: `def pascal_row(n: int) -> list[int]:
    row = [1]
    value = 1
    for k in range(1, n):
        value = value * (n - k) // k
        row.append(value)
    return row
`,
      time: "O(n)",
      space: "O(1) besides the row",
      why: "Each entry comes from the previous one in O(1).",
    },
  ],
  vizInput: "5",
};

export default content;
