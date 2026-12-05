import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-pow-x-n",
  story: "Compound growth: how much does £1 become after n periods at a fixed rate? You need x to the power n, fast.",
  task: [
    "Given a float `x` and an integer `n` (possibly negative), return `x` raised to the power `n`. Don't use `**` or `pow`.",
    "Answers within a relative error of 10⁻⁶ are accepted.",
  ],
  examples: [
    { input: "x = 2.0, n = 10", output: "1024.0", why: "2¹⁰ = 1024." },
    { input: "x = 2.0, n = -2", output: "0.25", why: "1 / 2² = 0.25." },
    { input: "x = 2.1, n = 3", output: "9.261000000000001", why: "2.1 × 2.1 × 2.1 = 9.261." },
  ],
  constraints: ["-100 < x < 100", "-2³¹ ≤ n ≤ 2³¹ - 1", "x ≠ 0 when n < 0", "the answer fits in a float"],
  starter: `def my_pow(x: float, n: int) -> float:
    # Return x to the power n (n may be negative) without ** or pow.
    pass
`,
  judge: {
    mode: "float",
    fn: "my_pow",
    complexity: "O(log n)",
    reference: `def my_pow(x: float, n: int) -> float:
    if n < 0:
        x, n = 1 / x, -n
    result = 1.0
    while n:
        if n & 1:
            result *= x
        x *= x
        n >>= 1
    return result
`,
    tests: [
      { args: "2.0, 10", visible: true, note: "example 1" },
      { args: "2.0, -2", visible: true, note: "example 2 – negative power" },
      { args: "2.1, 3", visible: true, note: "example 3" },
      { args: "5.0, 0", note: "power 0" },
      { args: "0.0, 5", note: "zero base" },
      { args: "-2.0, 3", note: "negative base, odd power" },
      { args: "-2.0, 4", note: "negative base, even power" },
      { args: "1.0, 2147483647", large: true, note: "huge power of 1" },
      { args: "-1.0, -2147483648", large: true, note: "the smallest n" },
      { args: "1.0000001, 2147483647", large: true, note: "a tiny growth rate over 2 billion periods" },
      { args: "0.5, -20", note: "negative power of a half" },
    ],
  },
  hints: [
    "Multiplying n times is too slow when n is two billion. Can one multiplication cover a whole half of the work?",
    "**Fast exponentiation:** x^n = (x²)^(n/2), with one extra x when n is odd. For negative n, use 1/x and -n.",
    "if n < 0: x, n = 1/x, -n\nresult = 1\nwhile n:\n    if n is odd: result *= x\n    x *= x\n    n //= 2\nreturn result",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Multiply x by itself |n| times."],
      code: `def my_pow(x: float, n: int) -> float:
    result = 1.0
    for _ in range(abs(n)):
        result *= x
    return result if n >= 0 else 1 / result
`,
      time: "O(|n|)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Binary exponentiation.** Look at n in binary: each bit says whether the current square of x belongs in the product. Squaring x each round reaches x^(2^k) in k steps.", "The recursive form `half = my_pow(x, n // 2); return half * half (* x)` is the same idea."],
      code: `def my_pow(x: float, n: int) -> float:
    if n < 0:
        x, n = 1 / x, -n
    result = 1.0
    while n:
        if n & 1:
            result *= x
        x *= x
        n >>= 1
    return result
`,
      time: "O(log n)",
      space: "O(1)",
      why: "31 rounds for any 32-bit n.",
    },
  ],
  vizInput: "2.0, 10",
};

export default content;
