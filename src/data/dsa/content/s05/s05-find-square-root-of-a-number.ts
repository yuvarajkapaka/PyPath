import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-find-square-root-of-a-number",
  story: "Laying square tiles: with n tiles, what's the widest full square you can make?",
  task: [
    "Given a non-negative integer `n`, return the **floor of its square root**: the largest integer `r` with `r * r <= n`. Don't use `math.sqrt`, `math.isqrt` or `** 0.5`.",
  ],
  examples: [
    { input: "n = 36", output: "6", why: "6 × 6 = 36 exactly." },
    { input: "n = 28", output: "5", why: "5 × 5 = 25 ≤ 28, but 6 × 6 = 36 is too big." },
    { input: "n = 0", output: "0", why: "0." },
  ],
  constraints: ["0 ≤ n ≤ 10¹⁸"],
  starter: `def floor_sqrt(n: int) -> int:
    # Return the largest r with r * r <= n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "floor_sqrt",
    complexity: "O(log n)",
    reference: `def floor_sqrt(n: int) -> int:
    lo, hi = 0, n
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= n:
            lo = mid + 1
        else:
            hi = mid - 1
    return hi
`,
    tests: [
      { args: "36", visible: true, note: "example 1 – a perfect square" },
      { args: "28", visible: true, note: "example 2" },
      { args: "0", visible: true, note: "example 3" },
      { args: "1", note: "one" },
      { args: "2", note: "two" },
      { args: "99", note: "just under 100" },
      { args: "100", note: "exactly 100" },
      { args: "10**18", large: true, note: "the largest" },
      { args: "10**18 - 1", large: true, note: "just under the largest" },
      { args: "999999999999999999 // 7", large: true, note: "big, not a square" },
    ],
  },
  hints: [
    "`r * r <= n` is true for small r and false for big r. Where does it flip?",
    "Binary search on the **answer**: try `mid` between 0 and n. If `mid * mid <= n`, the answer is `mid` or more; otherwise less.",
    "lo, hi = 0, n\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if mid * mid <= n: lo = mid + 1\n    else: hi = mid - 1\nreturn hi",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count upward until `(r + 1)²` passes n."],
      code: `def floor_sqrt(n: int) -> int:
    r = 0
    while (r + 1) * (r + 1) <= n:
        r += 1
    return r
`,
      time: "O(√n): a billion steps for 10¹⁸",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Binary search on the answer.** You aren't searching a list but the range of possible answers, using a yes/no test (`mid² ≤ n`) that flips once.", "This is the pattern for the whole 'On answers' section."],
      code: `def floor_sqrt(n: int) -> int:
    lo, hi = 0, n
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= n:
            lo = mid + 1
        else:
            hi = mid - 1
    return hi
`,
      time: "O(log n)",
      space: "O(1)",
      why: "About 60 steps even for 10¹⁸.",
    },
  ],
  vizInput: "28",
};

export default content;
