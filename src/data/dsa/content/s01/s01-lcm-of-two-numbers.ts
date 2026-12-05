import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-lcm-of-two-numbers",
  story: "One bus comes every 4 minutes and another every 6. When do they next arrive together?",
  task: [
    "Given two positive integers `a` and `b`, return their **least common multiple**: the smallest positive number that both divide.",
  ],
  examples: [
    { input: "a = 4, b = 6", output: "12", why: "12 is the first number in both times tables." },
    { input: "a = 5, b = 7", output: "35", why: "They share no factor, so LCM = 5 × 7." },
    { input: "a = 3, b = 9", output: "9", why: "9 is already a multiple of 3." },
  ],
  constraints: ["1 ≤ a, b ≤ 10⁹"],
  starter: `def lcm(a: int, b: int) -> int:
    # Return the smallest number divisible by both a and b.
    pass
`,
  judge: {
    mode: "exact",
    fn: "lcm",
    complexity: "O(log min(a, b))",
    reference: `def lcm(a: int, b: int) -> int:
    x, y = a, b
    while y:
        x, y = y, x % y
    return a // x * b
`,
    tests: [
      { args: "4, 6", visible: true, note: "example 1" },
      { args: "5, 7", visible: true, note: "example 2 – coprime" },
      { args: "3, 9", visible: true, note: "example 3 – one divides the other" },
      { args: "1, 1", note: "both 1" },
      { args: "1, 999", note: "one of them is 1" },
      { args: "12, 12", note: "equal numbers" },
      { args: "21, 6", note: "a shared factor of 3" },
      { args: "10 ** 9, 10 ** 9 - 1", large: true, note: "huge coprime neighbours" },
      { args: "999999937, 999999929", large: true, note: "two big primes" },
    ],
  },
  hints: [
    "LCM and GCD are linked: `a × b = gcd(a, b) × lcm(a, b)`.",
    "Compute the GCD with Euclid's algorithm, then `lcm = a // gcd * b` (dividing first keeps numbers small in other languages).",
    "g = gcd(a, b)   # Euclid\nreturn a // g * b",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Walk through the multiples of the larger number until you hit one the smaller number divides."],
      code: `def lcm(a: int, b: int) -> int:
    big, small = max(a, b), min(a, b)
    m = big
    while m % small != 0:
        m += big
    return m
`,
      time: "O(min(a, b)) steps in the worst case (coprime numbers)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Use the identity `lcm(a, b) = a × b / gcd(a, b)` with Euclid's GCD."],
      code: `def lcm(a: int, b: int) -> int:
    x, y = a, b
    while y:
        x, y = y, x % y
    return a // x * b
`,
      time: "O(log min(a, b))",
      space: "O(1)",
      why: "Euclid makes it logarithmic. Python 3.9+ also has `math.lcm`.",
    },
  ],
  vizInput: "4, 6",
};

export default content;
