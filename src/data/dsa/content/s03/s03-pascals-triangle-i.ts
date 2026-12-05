import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-pascals-triangle-i",
  story: "Stacking oranges in a triangle where each orange rests on the two below it, and each number is the sum of the two it rests on.",
  task: [
    "In Pascal's triangle, each row starts and ends with 1, and every other number is the sum of the two numbers above it.",
    "Given a row `r` and column `c` (both counting from 1), return the number at that position.",
  ],
  examples: [
    { input: "r = 5, c = 3", output: "6", why: "Row 5 is 1 4 6 4 1; its 3rd number is 6." },
    { input: "r = 1, c = 1", output: "1", why: "The top of the triangle is 1." },
    { input: "r = 4, c = 2", output: "3", why: "Row 4 is 1 3 3 1." },
  ],
  constraints: ["1 ≤ c ≤ r ≤ 1000"],
  starter: `def pascal_value(r: int, c: int) -> int:
    # Return the value at row r, column c (1-indexed).
    pass
`,
  judge: {
    mode: "exact",
    fn: "pascal_value",
    complexity: "O(c)",
    reference: `def pascal_value(r: int, c: int) -> int:
    n, k = r - 1, c - 1
    k = min(k, n - k)
    result = 1
    for i in range(k):
        result = result * (n - i) // (i + 1)
    return result
`,
    tests: [
      { args: "5, 3", visible: true, note: "example 1" },
      { args: "1, 1", visible: true, note: "example 2 – the top" },
      { args: "4, 2", visible: true, note: "example 3" },
      { args: "10, 1", note: "first column" },
      { args: "10, 10", note: "last column" },
      { args: "10, 5", note: "middle of row 10" },
      { args: "30, 15", note: "a big middle value" },
      { args: "1000, 500", note: "a 299-digit number" },
      { args: "1000, 999", note: "near the edge" },
    ],
  },
  hints: [
    "The number at row r, column c is a combination: choose c − 1 items from r − 1.",
    "Compute `nCr` with n = r − 1, k = c − 1 using a running product: multiply by `(n - i)`, divide by `(i + 1)`, for i from 0 to k − 1.",
    "n, k = r - 1, c - 1\nresult = 1\nfor i in 0..k-1:\n    result = result * (n - i) // (i + 1)\nreturn result",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build every row of the triangle up to row r and read off the value."],
      code: `def pascal_value(r: int, c: int) -> int:
    row = [1]
    for _ in range(r - 1):
        row = [1] + [row[i] + row[i + 1] for i in range(len(row) - 1)] + [1]
    return row[c - 1]
`,
      time: "O(r²)",
      space: "O(r) for a row",
    },
    {
      name: "Optimal",
      idea: ["The value is the binomial coefficient **C(r−1, c−1)**. A running product computes it in k steps, and dividing at each step keeps every partial result a whole number.", "(`math.comb(r - 1, c - 1)` is the built-in version.)"],
      code: `def pascal_value(r: int, c: int) -> int:
    n, k = r - 1, c - 1
    k = min(k, n - k)
    result = 1
    for i in range(k):
        result = result * (n - i) // (i + 1)
    return result
`,
      time: "O(c)",
      space: "O(1)",
      why: "Goes straight to the answer instead of building the whole triangle.",
    },
  ],
  vizInput: "5, 3",
};

export default content;
