import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-matrix-median",
  story: "Each class has a sorted list of test scores. What's the median score of the whole school, without merging every list?",
  task: [
    "Given an `n × m` matrix where **every row is sorted** and `n · m` is odd, return the median of all its numbers.",
  ],
  examples: [
    { input: "matrix = [[1, 3, 5], [2, 6, 9], [3, 6, 9]]", output: "5", why: "Sorted: 1 2 3 3 5 6 6 9 9, the middle is 5." },
    { input: "matrix = [[1], [2], [3]]", output: "2", why: "2." },
    { input: "matrix = [[7]]", output: "7", why: "One number." },
  ],
  constraints: ["1 ≤ n, m ≤ 500", "n · m odd", "1 ≤ matrix[i][j] ≤ 10⁹"],
  starter: `def matrix_median(matrix: list[list[int]]) -> int:
    # Return the median of all numbers (n * m is odd, rows sorted).
    pass
`,
  judge: {
    mode: "exact",
    fn: "matrix_median",
    complexity: "O(n log m log range)",
    reference: `from bisect import bisect_right


def matrix_median(matrix: list[list[int]]) -> int:
    need = len(matrix) * len(matrix[0]) // 2 + 1
    lo = min(row[0] for row in matrix)
    hi = max(row[-1] for row in matrix)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum(bisect_right(row, mid) for row in matrix) >= need:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[[1, 3, 5], [2, 6, 9], [3, 6, 9]]", visible: true, note: "example 1" },
      { args: "[[1], [2], [3]]", visible: true, note: "example 2" },
      { args: "[[7]]", visible: true, note: "example 3" },
      { args: "[[1, 2, 3]]", note: "one row" },
      { args: "[[5, 5, 5]]", note: "all equal" },
      { args: "[[1, 10, 20], [2, 3, 4], [5, 6, 7]]", note: "spread out" },
      { args: "[[1000000000], [1], [1000000000]]", note: "extremes" },
      { gen: "args = ([sorted(random.randint(1, 10**9) for _ in range(499)) for _ in range(499)],)", large: true, note: "499 × 499" },
    ],
  },
  hints: [
    "The median is the smallest value x such that more than half the numbers are ≤ x.",
    "Binary search x between the smallest and largest values. Count numbers ≤ x with an upper bound in each sorted row.",
    "need = n*m // 2 + 1\nlo, hi = min of first column, max of last column\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if count(<= mid) >= need: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Flatten, sort and take the middle."],
      code: `def matrix_median(matrix: list[list[int]]) -> int:
    values = sorted(v for row in matrix for v in row)
    return values[len(values) // 2]
`,
      time: "O(n · m · log(n · m))",
      space: "O(n · m)",
    },
    {
      name: "Optimal",
      idea: ["**Binary search on the value.** For a guess x, `bisect_right` in each row counts the numbers ≤ x. The first x whose count passes half is the median, and it's always a real value in the matrix."],
      code: `from bisect import bisect_right


def matrix_median(matrix: list[list[int]]) -> int:
    need = len(matrix) * len(matrix[0]) // 2 + 1
    lo = min(row[0] for row in matrix)
    hi = max(row[-1] for row in matrix)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum(bisect_right(row, mid) for row in matrix) >= need:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n log m · log range)",
      space: "O(1)",
      why: "No copy of the matrix: about 30 rounds of n small binary searches.",
    },
  ],
  vizInput: "[[1, 3, 5], [2, 6, 9], [3, 6, 9]]",
};

export default content;
