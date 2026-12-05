import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-check-for-prime-number",
  story: "Arranging n chairs into a rectangle with more than one row: if the only way is a single line, n is prime.",
  task: [
    "Given an integer `n`, return `True` if it is prime (greater than 1 with no divisors except 1 and itself), otherwise `False`.",
  ],
  examples: [
    { input: "n = 7", output: "True", why: "Only 1 and 7 divide 7." },
    { input: "n = 1", output: "False", why: "1 is not prime by definition." },
    { input: "n = 91", output: "False", why: "91 = 7 × 13." },
  ],
  constraints: ["1 ≤ n ≤ 10¹²"],
  starter: `def is_prime(n: int) -> bool:
    # Return True if n is prime.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_prime",
    complexity: "O(√n)",
    reference: `def is_prime(n: int) -> bool:
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True
`,
    tests: [
      { args: "7", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2 – 1 is not prime" },
      { args: "91", visible: true, note: "example 3 – a sneaky composite" },
      { args: "2", note: "the smallest prime" },
      { args: "4", note: "the smallest composite" },
      { args: "97", note: "a two-digit prime" },
      { args: "49", note: "the square of a prime" },
      { args: "1000003", note: "a 7-digit prime" },
      { args: "999999000001", large: true, note: "a 12-digit prime" },
      { args: "999999999989", large: true, note: "the largest prime below 10¹²" },
      { args: "999966000289", large: true, note: "the square of the prime 999983" },
    ],
  },
  hints: [
    "If `n` has a divisor bigger than √n, it also has one smaller than √n.",
    "Check divisors `i` from 2 while `i * i <= n`. Any hit means not prime. Numbers below 2 aren't prime.",
    "if n < 2: return False\nfor i from 2 while i*i <= n:\n    if n % i == 0: return False\nreturn True",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count all divisors from 1 to n. A prime has exactly two."],
      code: `def is_prime(n: int) -> bool:
    count = 0
    for i in range(1, n + 1):
        if n % i == 0:
            count += 1
    return count == 2
`,
      time: "O(n): far too slow for 10¹²",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Stop at √n: divisors pair up as `i` and `n // i`, and one of each pair is at most √n.", "Also stop early as soon as you find a divisor."],
      code: `def is_prime(n: int) -> bool:
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True
`,
      time: "O(√n): at most about 10⁶ checks",
      space: "O(1)",
      why: "√n instead of n: 10⁶ checks instead of 10¹². Writing `i * i <= n` avoids floating-point square roots.",
    },
  ],
  vizInput: "91",
};

export default content;
