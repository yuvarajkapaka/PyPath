import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-divide-two-numbers-without-multiplication-and-division",
  story: "A calculator whose multiply and divide keys are broken: you only have add, subtract and shifts.",
  task: [
    "Divide `dividend` by `divisor` **without** using `*`, `/`, `//` or `%`, truncating toward zero (so -7 ÷ 2 = -3).",
    "If the result is outside the 32-bit range [-2³¹, 2³¹ − 1], return the nearest bound.",
  ],
  examples: [
    { input: "dividend = 10, divisor = 3", output: "3", why: "3.33… truncates to 3." },
    { input: "dividend = 7, divisor = -3", output: "-2", why: "-2.33… truncates to -2." },
    { input: "dividend = -2³¹, divisor = -1", output: "2147483647", why: "2³¹ is too big: clamp to 2147483647." },
  ],
  constraints: ["-2³¹ ≤ dividend, divisor ≤ 2³¹ − 1", "divisor ≠ 0"],
  starter: `def divide(dividend: int, divisor: int) -> int:
    # Integer division truncated toward zero, clamped to 32 bits, without * / // %.
    pass
`,
  judge: {
    mode: "exact",
    fn: "divide",
    complexity: "O(log² n)",
    reference: `def divide(dividend: int, divisor: int) -> int:
    negative = (dividend < 0) != (divisor < 0)
    a, b = abs(dividend), abs(divisor)
    quotient = 0
    for shift in range(31, -1, -1):
        if (b << shift) <= a:
            a -= b << shift
            quotient += 1 << shift
    if negative:
        quotient = -quotient
    return max(-2**31, min(2**31 - 1, quotient))
`,
    tests: [
      { args: "10, 3", visible: true, note: "example 1" },
      { args: "7, -3", visible: true, note: "example 2 – negative" },
      { args: "-2147483648, -1", visible: true, large: true, note: "example 3 – overflow" },
      { args: "0, 5", note: "zero" },
      { args: "1, 1", note: "one" },
      { args: "-7, 2", note: "truncate toward zero" },
      { args: "2147483647, 1", large: true, note: "largest ÷ 1" },
      { args: "-2147483648, 1", large: true, note: "smallest ÷ 1" },
      { args: "2147483647, 2", large: true, note: "big ÷ 2" },
      { args: "5, 10", note: "smaller than the divisor" },
    ],
  },
  hints: [
    "Repeated subtraction works, but subtracting 3 two billion times is far too slow.",
    "Subtract **big chunks**: the largest `divisor << k` (divisor × 2ᵏ) that still fits, adding 2ᵏ to the answer. Work on absolute values and fix the sign at the end.",
    "a, b = abs(dividend), abs(divisor); q = 0\nfor k from 31 down to 0:\n    if b << k <= a: a -= b << k; q += 1 << k\napply the sign, clamp to 32 bits",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Subtract the divisor repeatedly, counting."],
      code: `def divide(dividend: int, divisor: int) -> int:
    negative = (dividend < 0) != (divisor < 0)
    a, b = abs(dividend), abs(divisor)
    q = 0
    while a >= b:
        a -= b
        q += 1
    q = -q if negative else q
    return max(-2**31, min(2**31 - 1, q))
`,
      time: "O(quotient)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Subtract shifted divisors (long division in binary).** Going from the highest shift down, each bit of the quotient is decided once: about 32 steps total."],
      code: `def divide(dividend: int, divisor: int) -> int:
    negative = (dividend < 0) != (divisor < 0)
    a, b = abs(dividend), abs(divisor)
    quotient = 0
    for shift in range(31, -1, -1):
        if (b << shift) <= a:
            a -= b << shift
            quotient += 1 << shift
    if negative:
        quotient = -quotient
    return max(-2**31, min(2**31 - 1, quotient))
`,
      time: "O(log² n) (32 steps of shifting)",
      space: "O(1)",
      why: "From two billion subtractions to 32.",
    },
  ],
  vizInput: "10, 3",
};

export default content;
