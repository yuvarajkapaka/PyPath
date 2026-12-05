import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-gcd-of-two-numbers",
  story: "You're cutting two ribbons, 12 m and 18 m, into equal pieces with nothing left over. How long can the pieces be?",
  task: [
    "Given two positive integers `a` and `b`, return their **greatest common divisor**: the largest number that divides both.",
  ],
  examples: [
    { input: "a = 12, b = 18", output: "6", why: "6 divides both, and nothing bigger does." },
    { input: "a = 7, b = 13", output: "1", why: "Two different primes share only 1." },
    { input: "a = 20, b = 5", output: "5", why: "5 divides 20, so the GCD is 5." },
  ],
  constraints: ["1 ≤ a, b ≤ 10¹⁸"],
  starter: `def gcd(a: int, b: int) -> int:
    # Return the largest number that divides both a and b.
    pass
`,
  judge: {
    mode: "exact",
    fn: "gcd",
    complexity: "O(log min(a, b))",
    reference: `def gcd(a: int, b: int) -> int:
    while b:
        a, b = b, a % b
    return a
`,
    tests: [
      { args: "12, 18", visible: true, note: "example 1" },
      { args: "7, 13", visible: true, note: "example 2 – coprime" },
      { args: "20, 5", visible: true, note: "example 3 – one divides the other" },
      { args: "1, 1", note: "both 1" },
      { args: "9, 9", note: "equal numbers" },
      { args: "1, 10 ** 18", note: "one of them is 1" },
      { args: "48, 180", note: "a GCD of 12" },
      { args: "10 ** 18, 10 ** 18 - 1", large: true, note: "huge neighbours (coprime)" },
      { args: "2 ** 60, 2 ** 40 * 3", large: true, note: "powers of two" },
      { args: "832040, 514229", note: "neighbouring Fibonacci numbers: Euclid's slowest case" },
    ],
  },
  hints: [
    "Any common divisor of `a` and `b` also divides `a - b`, and so `a % b`.",
    "Euclid: `gcd(a, b) = gcd(b, a % b)`, and `gcd(a, 0) = a`. Repeat until the second number is 0.",
    "while b != 0:\n    a, b = b, a % b\nreturn a",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every number from `min(a, b)` down to 1; the first one that divides both is the answer."],
      code: `def gcd(a: int, b: int) -> int:
    for d in range(min(a, b), 0, -1):
        if a % d == 0 and b % d == 0:
            return d
`,
      time: "O(min(a, b)): hopeless for 10¹⁸",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Euclid's algorithm.** Replace `(a, b)` with `(b, a % b)` until `b` is 0; then `a` is the GCD.", "`a % b` is always smaller than `b`, and the numbers at least halve every two steps."],
      code: `def gcd(a: int, b: int) -> int:
    while b:
        a, b = b, a % b
    return a
`,
      time: "O(log min(a, b)): under 100 steps even for 10¹⁸",
      space: "O(1)",
      why: "From up to 10¹⁸ steps to under 100. (Python also has `math.gcd`.)",
    },
  ],
  vizInput: "48, 180",
};

export default content;
