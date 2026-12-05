import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-find-nth-root-of-a-number",
  story: "A savings account grew to m after n years of doubling-style growth. Was the yearly factor a whole number?",
  task: [
    "Given `n` and `m`, return the integer `x` with `x ** n == m`, or `-1` if no such integer exists.",
  ],
  examples: [
    { input: "n = 3, m = 27", output: "3", why: "3³ = 27." },
    { input: "n = 4, m = 69", output: "-1", why: "2⁴ = 16 and 3⁴ = 81, so none." },
    { input: "n = 1, m = 14", output: "14", why: "14¹ = 14." },
  ],
  constraints: ["1 ≤ n ≤ 30", "1 ≤ m ≤ 10⁹"],
  starter: `def nth_root(n: int, m: int) -> int:
    # Return x with x ** n == m, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "nth_root",
    complexity: "O(n log m)",
    reference: `def nth_root(n: int, m: int) -> int:
    lo, hi = 1, m
    while lo <= hi:
        mid = (lo + hi) // 2
        p = 1
        for _ in range(n):
            p *= mid
            if p > m:
                break
        if p == m:
            return mid
        if p < m:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
    tests: [
      { args: "3, 27", visible: true, note: "example 1" },
      { args: "4, 69", visible: true, note: "example 2 – none" },
      { args: "1, 14", visible: true, note: "example 3" },
      { args: "2, 1", note: "m = 1" },
      { args: "2, 16", note: "a square" },
      { args: "2, 15", note: "not a square" },
      { args: "30, 1073741824", note: "2 to the 30th" },
      { args: "5, 9765625", note: "25 to the 5th" },
      { args: "2, 999950884", note: "31622 squared" },
      { args: "3, 10**9", note: "1000 cubed" },
    ],
  },
  hints: [
    "Try candidate roots. Bigger candidates give bigger powers.",
    "Binary search `x` from 1 to m. Compute `x ** n` step by step and stop early once it passes m, so the numbers stay small.",
    "lo, hi = 1, m\nwhile lo <= hi:\n    mid = ...; p = mid ** n (stop early if > m)\n    p == m: return mid;  p < m: lo = mid + 1;  else: hi = mid - 1\nreturn -1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try x = 1, 2, 3, … until `x ** n` reaches m."],
      code: `def nth_root(n: int, m: int) -> int:
    x = 1
    while x ** n < m:
        x += 1
    return x if x ** n == m else -1
`,
      time: "O(m^(1/n) · n): about 31,000 steps for a square root of 10⁹",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Binary search on x. Multiply step by step and bail out once the product passes m: in languages with fixed-size numbers this prevents overflow, and in Python it keeps the numbers small."],
      code: `def nth_root(n: int, m: int) -> int:
    lo, hi = 1, m
    while lo <= hi:
        mid = (lo + hi) // 2
        p = 1
        for _ in range(n):
            p *= mid
            if p > m:
                break
        if p == m:
            return mid
        if p < m:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
      time: "O(n log m)",
      space: "O(1)",
      why: "About 30 candidates, each checked in at most n multiplications.",
    },
  ],
  vizInput: "3, 27",
};

export default content;
