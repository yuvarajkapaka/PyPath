import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-check-for-perfect-number",
  story: "An ancient Greek riddle: which numbers are exactly the sum of their smaller divisors?",
  task: [
    "A **perfect number** equals the sum of its proper divisors (all divisors except the number itself).",
    "Given a positive integer `n`, return `True` if it is perfect, otherwise `False`.",
  ],
  examples: [
    { input: "n = 28", output: "True", why: "1 + 2 + 4 + 7 + 14 = 28." },
    { input: "n = 6", output: "True", why: "1 + 2 + 3 = 6." },
    { input: "n = 12", output: "False", why: "1 + 2 + 3 + 4 + 6 = 16, not 12." },
  ],
  constraints: ["1 ≤ n ≤ 10¹²"],
  starter: `def is_perfect(n: int) -> bool:
    # Return True if the divisors of n (excluding n) add up to n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_perfect",
    complexity: "O(√n)",
    reference: `def is_perfect(n: int) -> bool:
    if n == 1:
        return False
    total = 1
    i = 2
    while i * i <= n:
        if n % i == 0:
            total += i
            if i != n // i:
                total += n // i
        i += 1
    return total == n
`,
    tests: [
      { args: "28", visible: true, note: "example 1" },
      { args: "6", visible: true, note: "example 2" },
      { args: "12", visible: true, note: "example 3" },
      { args: "1", note: "1 has no proper divisors" },
      { args: "2", note: "a prime" },
      { args: "496", note: "the third perfect number" },
      { args: "8128", note: "the fourth perfect number" },
      { args: "36", note: "a perfect square (don't count 6 twice)" },
      { args: "33550336", large: true, note: "the fifth perfect number" },
      { args: "8589869056", large: true, note: "the sixth perfect number" },
      { args: "999999999989", large: true, note: "a big prime" },
    ],
  },
  hints: [
    "Divisors come in pairs: if `i` divides `n`, so does `n // i`.",
    "Loop `i` only while `i * i <= n`. Each hit adds both `i` and `n // i` (once, if they're equal). Start the total at 1, and handle `n = 1` separately.",
    "if n == 1: return False\ntotal = 1\nfor i from 2 while i*i <= n:\n    if n % i == 0:\n        total += i\n        if i != n // i: total += n // i\nreturn total == n",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every number from 1 to n − 1 and add the ones that divide `n`."],
      code: `def is_perfect(n: int) -> bool:
    total = 0
    for i in range(1, n):
        if n % i == 0:
            total += i
    return total == n
`,
      time: "O(n): about 10¹² steps for the biggest input, far too slow",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Only check up to √n. Every divisor `i` below √n has a partner `n // i` above it, so you find both at once.", "Watch out for perfect squares: when `i == n // i`, add it once."],
      code: `def is_perfect(n: int) -> bool:
    if n == 1:
        return False
    total = 1
    i = 2
    while i * i <= n:
        if n % i == 0:
            total += i
            if i != n // i:
                total += n // i
        i += 1
    return total == n
`,
      time: "O(√n): about 10⁶ steps for 10¹²",
      space: "O(1)",
      why: "Going from n to √n turns 10¹² steps into 10⁶. That's the difference between hours and a blink.",
    },
  ],
  vizInput: "28",
};

export default content;
