import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-search-in-a-2d-matrix",
  story: "A phone book printed as a grid: read left to right, top to bottom, the names are in order.",
  task: [
    "Each row of `matrix` is sorted, and each row's first item is bigger than the previous row's last item. Return `True` if `target` is in the matrix, else `False`.",
    "Aim for O(log(n · m)).",
  ],
  examples: [
    { input: "matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 3", output: "True", why: "3 is in the first row." },
    { input: "same matrix, target = 13", output: "False", why: "13 falls between 11 and 16." },
    { input: "matrix = [[5]], target = 5", output: "True", why: "Found." },
  ],
  constraints: ["1 ≤ n, m ≤ 1000"],
  starter: `def search_matrix(matrix: list[list[int]], target: int) -> bool:
    # Return True if target is in the fully sorted matrix.
    pass
`,
  judge: {
    mode: "exact",
    fn: "search_matrix",
    complexity: "O(log(n · m))",
    reference: `def search_matrix(matrix: list[list[int]], target: int) -> bool:
    n, m = len(matrix), len(matrix[0])
    lo, hi = 0, n * m - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        v = matrix[mid // m][mid % m]
        if v == target:
            return True
        if v < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False
`,
    tests: [
      { args: "[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3", visible: true, note: "example 1" },
      { args: "[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13", visible: true, note: "example 2 – missing" },
      { args: "[[5]], 5", visible: true, note: "example 3" },
      { args: "[[5]], 6", note: "one cell, missing" },
      { args: "[[1, 2, 3]], 3", note: "one row" },
      { args: "[[1], [4], [9]], 4", note: "one column" },
      { args: "[[1, 3], [5, 7]], 0", note: "smaller than everything" },
      { args: "[[1, 3], [5, 7]], 7", note: "the last cell" },
      { gen: "args = ([[r * 1000 + c for c in range(1000)] for r in range(1000)], 777777)", large: true, note: "1000 × 1000, found" },
      { gen: "args = ([[2 * (r * 1000 + c) for c in range(1000)] for r in range(1000)], 777777)", large: true, note: "1000 × 1000, missing" },
    ],
  },
  hints: [
    "Read row by row, the whole matrix is one sorted list.",
    "Binary search positions `0..n·m-1`, turning position `p` into the cell `(p // m, p % m)`.",
    "lo, hi = 0, n * m - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    v = matrix[mid // m][mid % m]\n    equal: True;  v < target: lo = mid + 1;  else: hi = mid - 1\nreturn False",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Check every cell."],
      code: `def search_matrix(matrix: list[list[int]], target: int) -> bool:
    return any(target in row for row in matrix)
`,
      time: "O(n · m)",
      space: "O(1)",
    },
    {
      name: "Better",
      idea: ["Find the one row whose range contains the target, then binary search inside it."],
      code: `from bisect import bisect_left


def search_matrix(matrix: list[list[int]], target: int) -> bool:
    for row in matrix:
        if row[0] <= target <= row[-1]:
            i = bisect_left(row, target)
            return row[i] == target
    return False
`,
      time: "O(n + log m)",
      space: "O(1)",
      why: "Only one row is searched.",
    },
    {
      name: "Optimal",
      idea: ["**Flatten in your head.** Index `p` maps to row `p // m` and column `p % m`, so one binary search over n · m positions does it."],
      code: `def search_matrix(matrix: list[list[int]], target: int) -> bool:
    n, m = len(matrix), len(matrix[0])
    lo, hi = 0, n * m - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        v = matrix[mid // m][mid % m]
        if v == target:
            return True
        if v < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False
`,
      time: "O(log(n · m))",
      space: "O(1)",
      why: "About 20 steps for a million cells.",
    },
  ],
  vizInput: "[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3",
};

export default content;
