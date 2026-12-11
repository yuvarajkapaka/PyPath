import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-count-good-numbers",
  story: "Making door codes where even positions hold even digits and odd positions hold primes. How many codes of length n are there?",
  task: [
    "A digit string is **good** if digits at even indexes (0, 2, 4, …) are even (0, 2, 4, 6, 8) and digits at odd indexes are prime (2, 3, 5, 7).",
    "Return how many good digit strings of length `n` exist, modulo 10⁹ + 7. Leading zeros are allowed.",
  ],
  examples: [
    { input: "n = 1", output: "5", why: "One even position: 0, 2, 4, 6 or 8." },
    { input: "n = 4", output: "400", why: "5 · 4 · 5 · 4 = 400." },
    { input: "n = 50", output: "564908303", why: "25 even and 25 odd positions: 5²⁵ · 4²⁵ mod 10⁹ + 7." },
  ],
  constraints: ["1 ≤ n ≤ 10¹⁵"],
  starter: `def count_good_numbers(n: int) -> int:
    # Count good digit strings of length n, mod 10**9 + 7.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_good_numbers",
    complexity: "O(log n)",
    reference: `MOD = 10**9 + 7


def count_good_numbers(n: int) -> int:
    def power(base: int, exp: int) -> int:  # fast power by halving
        if exp == 0:
            return 1
        half = power(base, exp // 2)
        result = half * half % MOD
        return result * base % MOD if exp % 2 else result

    evens = (n + 1) // 2  # indexes 0, 2, 4, ...
    odds = n // 2
    return power(5, evens) * power(4, odds) % MOD
`,
    tests: [
      { args: "1", visible: true, note: "example 1" },
      { args: "4", visible: true, note: "example 2" },
      { args: "50", visible: true, note: "example 3" },
      { args: "2", note: "two positions" },
      { args: "3", note: "three positions" },
      { args: "10", note: "ten positions" },
      { args: "806166225460393", large: true, note: "a huge n" },
      { args: "10**15", large: true, note: "the largest n" },
      { args: "999999999999999", large: true, note: "huge and odd" },
    ],
  },
  hints: [
    "Each position's choices are independent. How many choices at an even index, and at an odd one?",
    "The answer is 5^(even positions) · 4^(odd positions). n is up to 10¹⁵, so compute each power by **halving the exponent** (x^e = (x^(e/2))², times x when e is odd), taking the remainder at each step.",
    "evens = (n + 1) // 2; odds = n // 2\ndef power(b, e):\n    if e == 0: return 1\n    h = power(b, e // 2)\n    return h * h * (b if e odd else 1) % MOD\nreturn power(5, evens) * power(4, odds) % MOD",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Multiply position by position: 5 for even indexes, 4 for odd ones."],
      code: `MOD = 10**9 + 7


def count_good_numbers(n: int) -> int:
    total = 1
    for i in range(n):
        total = total * (5 if i % 2 == 0 else 4) % MOD
    return total
`,
      time: "O(n)",
      space: "O(1)",
      why: "A loop of 10¹⁵ steps would never finish.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Fast power by recursion.** Each call halves the exponent, so 10¹⁵ needs only about 50 calls."],
      code: `MOD = 10**9 + 7


def count_good_numbers(n: int) -> int:
    def power(base: int, exp: int) -> int:  # fast power by halving
        if exp == 0:
            return 1
        half = power(base, exp // 2)
        result = half * half % MOD
        return result * base % MOD if exp % 2 else result

    evens = (n + 1) // 2  # indexes 0, 2, 4, ...
    odds = n // 2
    return power(5, evens) * power(4, odds) % MOD
`,
      time: "O(log n)",
      space: "O(log n) call stack",
      why: "Python's built-in `pow(5, evens, MOD)` does exactly this.",
    },
  ],
  vizInput: "10",
};

export default content;
