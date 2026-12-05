import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-check-if-a-number-is-prime-or-not",
  story: "A recursive gatekeeper: 'Is n divisible by 2? No? Ask my assistant about 3…'",
  task: [
    "Given an integer `n`, return `True` if it is prime, otherwise `False`. Write the divisor check **recursively**: test one divisor, then hand the next divisor to a recursive call.",
    "Numbers below 2 are not prime.",
  ],
  examples: [
    { input: "n = 29", output: "True", why: "No divisor from 2 to 5 (since 6 × 6 > 29) divides it." },
    { input: "n = 1", output: "False", why: "1 is not prime." },
    { input: "n = 25", output: "False", why: "5 divides it." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def is_prime(n: int, d: int = 2) -> bool:
    # Is any divisor from d upwards (while d * d <= n) a factor of n?
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_prime",
    complexity: "O(√n)",
    reference: `def is_prime(n: int, d: int = 2) -> bool:
    if n < 2:
        return False
    if d * d > n:
        return True
    if n % d == 0:
        return False
    return is_prime(n, d + 1)
`,
    tests: [
      { args: "29", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2" },
      { args: "25", visible: true, note: "example 3 – a square" },
      { args: "2", note: "the smallest prime" },
      { args: "4", note: "the smallest composite" },
      { args: "97", note: "a prime" },
      { args: "561", note: "a sneaky composite (3 × 11 × 17)" },
      { args: "99991", note: "the largest prime below 10⁵ (316 calls deep)" },
      { args: "10 ** 5", note: "the largest input" },
      { args: "97 * 1021", note: "two primes multiplied" },
    ],
  },
  hints: [
    "Think of one call as 'try divisor d'. What should it do if `d` divides `n`? If `d` is already too big?",
    "Base cases: `d * d > n` means prime; `n % d == 0` means not prime. Otherwise ask `is_prime(n, d + 1)`.",
    "def is_prime(n, d=2):\n    if n < 2: return False\n    if d * d > n: return True\n    if n % d == 0: return False\n    return is_prime(n, d + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every possible divisor from 2 to n − 1 with a loop. (A recursive version of *this* would need n stack frames and crash beyond about 1000.)"],
      code: `def is_prime(n: int, d: int = 2) -> bool:
    if n < 2:
        return False
    for k in range(2, n):
        if n % k == 0:
            return False
    return True
`,
      time: "O(n)",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Recurse on the divisor `d`, stopping as soon as `d * d > n`. That's at most √n ≈ 316 calls deep for 10⁵.", "(A plain loop does the same with no stack at all. The recursive form is practice.)"],
      code: `def is_prime(n: int, d: int = 2) -> bool:
    if n < 2:
        return False
    if d * d > n:
        return True
    if n % d == 0:
        return False
    return is_prime(n, d + 1)
`,
      time: "O(√n)",
      space: "O(√n) for the stack",
      why: "Stops at √n, so the stack stays shallow.",
    },
  ],
  vizInput: "29",
};

export default content;
