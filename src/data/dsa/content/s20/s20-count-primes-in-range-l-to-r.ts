import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s20-count-primes-in-range-l-to-r",
  story: "A maths club answers many questions of the form 'how many primes are there between L and R?'.",
  task: [
    "For each query `[L, R]`, return how many primes p satisfy L ≤ p ≤ R. Return the answers in order.",
  ],
  examples: [
    { input: "queries = [[1, 10], [5, 7], [8, 10]]", output: "[4, 2, 0]", why: "3 queries: [4, 2, 0]." },
    { input: "queries = [[2, 2]]", output: "[1]", why: "One prime: [1]." },
    { input: "queries = [[1, 1]]", output: "[0]", why: "No primes: [0]." },
  ],
  constraints: ["1 ≤ queries ≤ 10⁵", "1 ≤ L ≤ R ≤ 10⁶"],
  starter: `def count_primes_in_ranges(queries: list[list[int]]) -> list[int]:
    # Return the number of primes in each [L, R].
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_primes_in_ranges",
    complexity: "O(N log log N + queries)",
    reference: `def count_primes_in_ranges(queries: list[list[int]]) -> list[int]:
    N = max(r for _, r in queries)
    is_prime = bytearray([1]) * (N + 1)
    is_prime[0:2] = b"\\x00\\x00"[: min(2, N + 1)]
    for p in range(2, int(N ** 0.5) + 1):
        if is_prime[p]:
            is_prime[p * p :: p] = bytearray(len(range(p * p, N + 1, p)))  # cross out multiples, starting at p²
    prefix = [0] * (N + 1)  # prefix[i]: primes <= i
    running = 0
    for i in range(N + 1):
        running += is_prime[i]
        prefix[i] = running
    return [prefix[r] - prefix[l - 1] for l, r in queries]
`,
    tests: [
      { args: "[[1, 10], [5, 7], [8, 10]]", visible: true, note: "example 1" },
      { args: "[[2, 2]]", visible: true, note: "example 2" },
      { args: "[[1, 1]]", visible: true, note: "example 3" },
      { args: "[[1, 100]]", note: "up to 100" },
      { args: "[[14, 16]]", note: "a prime gap" },
      { args: "[[2, 3], [3, 5], [90, 97]]", note: "small ranges" },
      { args: "[[24, 28], [1, 2]]", note: "empty and tiny" },
      { gen: "qs = []\nfor _ in range(10**5):\n    l = random.randint(1, 10**6)\n    qs.append([l, random.randint(l, 10**6)])\nargs = (qs,)", large: true, note: "100,000 random ranges" },
      { gen: "args = ([[1, 10**6]] * 10**5,)", large: true, note: "the full range 100,000 times" },
    ],
  },
  hints: [
    "Counting primes separately for each query repeats the same work.",
    "Sieve once up to the largest R, then build prefix counts: `prefix[i]` = primes ≤ i. Each query is `prefix[R] − prefix[L − 1]`.",
    "sieve up to max R\nprefix[i] = prefix[i-1] + is_prime[i]\nanswer = prefix[R] - prefix[L-1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Test every number in every range by trial division."],
      code: `def count_primes_in_ranges(queries: list[list[int]]) -> list[int]:
    def is_prime(x: int) -> bool:
        if x < 2:
            return False
        d = 2
        while d * d <= x:
            if x % d == 0:
                return False
            d += 1
        return True

    return [sum(is_prime(x) for x in range(l, r + 1)) for l, r in queries]
`,
      time: "O(Σ (R − L) √R)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Sieve + prefix sums.** One precomputation, then O(1) per query."],
      code: `def count_primes_in_ranges(queries: list[list[int]]) -> list[int]:
    N = max(r for _, r in queries)
    is_prime = bytearray([1]) * (N + 1)
    is_prime[0:2] = b"\\x00\\x00"[: min(2, N + 1)]
    for p in range(2, int(N ** 0.5) + 1):
        if is_prime[p]:
            is_prime[p * p :: p] = bytearray(len(range(p * p, N + 1, p)))  # cross out multiples, starting at p²
    prefix = [0] * (N + 1)  # prefix[i]: primes <= i
    running = 0
    for i in range(N + 1):
        running += is_prime[i]
        prefix[i] = running
    return [prefix[r] - prefix[l - 1] for l, r in queries]
`,
      time: "O(N log log N + queries)",
      space: "O(N)",
      why: "Prefix sums turn range questions into two lookups.",
    },
  ],
  vizInput: "[[1, 10], [5, 7], [8, 10]]",
};

export default content;
