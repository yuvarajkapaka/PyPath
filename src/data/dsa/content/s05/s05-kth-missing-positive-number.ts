import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-kth-missing-positive-number",
  story: "Seat numbers 1, 2, 3, … with some already sold. Which is the k-th seat still free?",
  task: [
    "Given a strictly increasing list of positive integers `arr` and an integer `k`, return the **k-th positive integer missing** from it.",
  ],
  examples: [
    { input: "arr = [2, 3, 4, 7, 11], k = 5", output: "9", why: "Missing: 1, 5, 6, 8, 9, … so the 5th is 9." },
    { input: "arr = [1, 2, 3, 4], k = 2", output: "6", why: "Missing: 5, 6, … so the 2nd is 6." },
    { input: "arr = [5, 6], k = 3", output: "3", why: "Missing: 1, 2, 3, …" },
  ],
  constraints: ["1 ≤ len(arr) ≤ 10⁶", "1 ≤ arr[i] ≤ 10⁹", "1 ≤ k ≤ 10⁹"],
  starter: `def kth_missing(arr: list[int], k: int) -> int:
    # Return the k-th positive integer not in arr.
    pass
`,
  judge: {
    mode: "exact",
    fn: "kth_missing",
    complexity: "O(log n)",
    reference: `def kth_missing(arr: list[int], k: int) -> int:
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] - (mid + 1) < k:
            lo = mid + 1
        else:
            hi = mid
    return lo + k
`,
    tests: [
      { args: "[2, 3, 4, 7, 11], 5", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 4], 2", visible: true, note: "example 2 – after the end" },
      { args: "[5, 6], 3", visible: true, note: "example 3 – before the start" },
      { args: "[1], 1", note: "one item" },
      { args: "[2], 1", note: "1 is missing" },
      { args: "[1, 3, 5, 7], 3", note: "every other number" },
      { args: "[1, 10**9], 10**9 - 2", note: "a huge gap" },
      { gen: "args = (sorted(random.sample(range(1, 10**9), 10**6)), 5 * 10**8)", large: true, note: "a million numbers, k in the middle" },
      { gen: "args = (list(range(1, 10**6 + 1)), 10**9)", large: true, note: "a million numbers, no gaps" },
    ],
  },
  hints: [
    "Before index i, how many numbers are missing? Compare `arr[i]` with what it would be if nothing were missing (`i + 1`).",
    "`missing(i) = arr[i] - (i + 1)` only grows. Binary search for the first index where `missing >= k`; the answer is that index plus k.",
    "lo, hi = 0, n\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if arr[mid] - (mid + 1) < k: lo = mid + 1\n    else: hi = mid\nreturn lo + k",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Walk the list: every number ≤ k pushes the answer one further."],
      code: `def kth_missing(arr: list[int], k: int) -> int:
    for x in arr:
        if x <= k:
            k += 1
        else:
            break
    return k
`,
      time: "O(n)",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Binary search on the **missing count** `arr[i] - (i + 1)`. If `lo` numbers of the list sit before the answer, the answer is `lo + k`."],
      code: `def kth_missing(arr: list[int], k: int) -> int:
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = (lo + hi) // 2
        if arr[mid] - (mid + 1) < k:
            lo = mid + 1
        else:
            hi = mid
    return lo + k
`,
      time: "O(log n)",
      space: "O(1)",
      why: "A neat formula turns it into a lower-bound search.",
    },
  ],
  vizInput: "[2, 3, 4, 7, 11], 5",
};

export default content;
