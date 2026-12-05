import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-count-of-prime-numbers-till-n",
  story: "A teacher crosses out multiples on a number chart until only the primes are left standing.",
  task: [
    "Given an integer `n`, return how many prime numbers are **less than or equal to** `n`.",
  ],
  examples: [
    { input: "n = 10", output: "4", why: "2, 3, 5 and 7: four primes." },
    { input: "n = 1", output: "0", why: "No primes are at most 1." },
    { input: "n = 2", output: "1", why: "Just 2." },
  ],
  constraints: ["0 ≤ n ≤ 2 × 10⁶"],
  starter: `def count_primes(n: int) -> int:
    # Return how many primes are <= n.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_primes",
    complexity: "O(n log log n)",
    reference: `def count_primes(n: int) -> int:
    if n < 2:
        return 0
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            is_prime[p * p :: p] = [False] * len(range(p * p, n + 1, p))
        p += 1
    return sum(is_prime)
`,
    tests: [
      { args: "10", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2" },
      { args: "2", visible: true, note: "example 3 – n is prime" },
      { args: "0", note: "zero" },
      { args: "3", note: "n = 3" },
      { args: "30", note: "n = 30" },
      { args: "100", note: "25 primes up to 100" },
      { args: "7919", note: "n is the 1000th prime" },
      { args: "100000", note: "n = 100,000" },
      { args: "10 ** 6", large: true, note: "one million" },
      { args: "2 * 10 ** 6", large: true, note: "the largest input" },
    ],
  },
  hints: [
    "Checking every number for primality is slow. Instead, cross out the numbers that *can't* be prime.",
    "Sieve of Eratosthenes: start with everything marked prime. For each prime `p` (up to √n), mark `p*p, p*p + p, …` as not prime.",
    "mark = [True] * (n + 1); mark[0] = mark[1] = False\nfor p from 2 while p*p <= n:\n    if mark[p]: cross out p*p, p*p+p, ... up to n\nreturn count of True in mark",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Test each number from 2 to n with the √k prime check, and count the ones that pass."],
      code: `def count_primes(n: int) -> int:
    count = 0
    for k in range(2, n + 1):
        i, prime = 2, True
        while i * i <= k:
            if k % i == 0:
                prime = False
                break
            i += 1
        if prime:
            count += 1
    return count
`,
      time: "O(n√n): far too slow for 2 × 10⁶",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["The **Sieve of Eratosthenes**. Each prime `p` crosses out its multiples, starting at `p * p` (smaller multiples were crossed out by smaller primes).", "In Python, slice assignment `mark[p*p::p] = [False] * …` crosses out a whole row of multiples in fast built-in code."],
      code: `def count_primes(n: int) -> int:
    if n < 2:
        return 0
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            is_prime[p * p :: p] = [False] * len(range(p * p, n + 1, p))
        p += 1
    return sum(is_prime)
`,
      time: "O(n log log n): practically linear",
      space: "O(n) for the marks",
      why: "Instead of testing each number, you cross numbers off in bulk. It's the go-to whenever you need every prime up to n.",
    },
  ],
  vizInput: "30",
};

export default content;
