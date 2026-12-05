import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s20-print-all-primes-till-n",
  story: "Eratosthenes, a librarian in ancient Alexandria, found primes by crossing out multiples in a long list of numbers. What survives is prime.",
  task: [
    "Return all prime numbers ≤ `n`, in increasing order.",
  ],
  examples: [
    { input: "n = 10", output: "[2, 3, 5, 7]", why: "[2, 3, 5, 7]." },
    { input: "n = 2", output: "[2]", why: "[2]." },
    { input: "n = 1", output: "[]", why: "No primes: []." },
  ],
  constraints: ["1 ≤ n ≤ 10⁶"],
  starter: `def primes_up_to(n: int) -> list[int]:
    # Return every prime <= n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "primes_up_to",
    complexity: "O(n log log n)",
    reference: `def primes_up_to(n: int) -> list[int]:
    N = n
    is_prime = bytearray([1]) * (N + 1)
    is_prime[0:2] = b"\\x00\\x00"[: min(2, N + 1)]
    for p in range(2, int(N ** 0.5) + 1):
        if is_prime[p]:
            is_prime[p * p :: p] = bytearray(len(range(p * p, N + 1, p)))  # cross out multiples, starting at p²
    return [i for i in range(2, n + 1) if is_prime[i]]
`,
    tests: [
      { args: "10", visible: true, note: "example 1" },
      { args: "2", visible: true, note: "example 2" },
      { args: "1", visible: true, note: "example 3" },
      { args: "3", note: "n = 3" },
      { args: "30", note: "n = 30" },
      { args: "100", note: "n = 100" },
      { args: "97", note: "n is prime" },
      { args: "10**6", large: true, note: "n = 1,000,000" },
      { args: "500000", large: true, note: "n = 500,000" },
    ],
  },
  hints: [
    "Testing each number for divisors up to its square root works, but repeats a lot of work.",
    "Sieve: start with everything marked prime. For each p from 2 while p² ≤ n, if p is still marked, cross out p², p² + p, p² + 2p, … (smaller multiples were already crossed out by smaller primes).",
    "mark = [True] * (n + 1); mark[0] = mark[1] = False\nfor p while p*p <= n: if mark[p]: cross out p*p, p*p + p, ...\nreturn unmarked numbers",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Trial division of every number up to its square root."],
      code: `def primes_up_to(n: int) -> list[int]:
    out = []
    for x in range(2, n + 1):
        d = 2
        while d * d <= x and x % d:
            d += 1
        if d * d > x:
            out.append(x)
    return out
`,
      time: "O(n √n)",
      space: "O(1) extra",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Sieve of Eratosthenes.** Each composite is crossed out by its prime factors only, for a total of O(n log log n). Slice assignment does the crossing out in fast bulk steps."],
      code: `def primes_up_to(n: int) -> list[int]:
    N = n
    is_prime = bytearray([1]) * (N + 1)
    is_prime[0:2] = b"\\x00\\x00"[: min(2, N + 1)]
    for p in range(2, int(N ** 0.5) + 1):
        if is_prime[p]:
            is_prime[p * p :: p] = bytearray(len(range(p * p, N + 1, p)))  # cross out multiples, starting at p²
    return [i for i in range(2, n + 1) if is_prime[i]]
`,
      time: "O(n log log n)",
      space: "O(n)",
      why: "Precompute once, then every primality check is O(1).",
    },
  ],
  vizInput: "30",
};

export default content;
