import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s20-prime-factorisation-of-a-number",
  story: "A number-theory quiz: break each of many numbers into its prime factors, fast.",
  task: [
    "For each number in `nums`, return its prime factors **with multiplicity**, in increasing order (for 1, an empty list). Return one list per number.",
  ],
  examples: [
    { input: "nums = [12, 7, 1]", output: "[[2, 2, 3], [7], []]", why: "3 numbers: [[2, 2, 3], [7], []]." },
    { input: "nums = [60]", output: "[[2, 2, 3, 5]]", why: "One number: [[2, 2, 3, 5]]." },
    { input: "nums = [1024, 999983]", output: "[[2, 2, 2, 2, 2, 2, 2, 2, 2, 2], [999983]]", why: "Ten 2s, and 999983 itself." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "1 ≤ nums[i] ≤ 10⁶"],
  starter: `def factorise_all(nums: list[int]) -> list[list[int]]:
    # Return the sorted prime factors of each number.
    pass
`,
  judge: {
    mode: "exact",
    fn: "factorise_all",
    complexity: "O(N log log N + total factors)",
    reference: `def factorise_all(nums: list[int]) -> list[list[int]]:
    N = max(nums)
    spf = list(range(N + 1))  # smallest prime factor of each number
    for p in range(2, int(N ** 0.5) + 1):
        if spf[p] == p:
            for m in range(p * p, N + 1, p):
                if spf[m] == m:
                    spf[m] = p
    out = []
    for x in nums:
        f = []
        while x > 1:  # peel off the smallest prime factor each time
            f.append(spf[x])
            x //= spf[x]
        out.append(f)
    return out
`,
    tests: [
      { args: "[12, 7, 1]", visible: true, note: "example 1" },
      { args: "[60]", visible: true, note: "example 2" },
      { args: "[1024, 999983]", visible: true, note: "example 3" },
      { args: "[2]", note: "the smallest prime" },
      { args: "[1, 1]", note: "only ones" },
      { args: "[97, 98, 99, 100]", note: "four in a row" },
      { args: "[30030]", note: "2·3·5·7·11·13" },
      { gen: "args = ([random.randint(1, 10**6) for _ in range(10**5)],)", large: true, note: "100,000 random numbers" },
      { gen: "args = ([999983] * 10**5,)", large: true, note: "a large prime, 100,000 times" },
    ],
  },
  hints: [
    "Trial division for each number costs up to √x steps per number. With many queries, precompute something.",
    "Sieve the **smallest prime factor** (SPF) of every number up to the maximum. Then factorise x by repeatedly dividing by spf[x]: at most log₂(x) steps.",
    "spf = sieve of smallest prime factors up to max(nums)\nfor x: while x > 1: f.append(spf[x]); x //= spf[x]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Trial division for every number."],
      code: `def factorise_all(nums: list[int]) -> list[list[int]]:
    out = []
    for x in nums:
        f = []
        d = 2
        while d * d <= x:
            while x % d == 0:
                f.append(d)
                x //= d
            d += 1
        if x > 1:
            f.append(x)
        out.append(f)
    return out
`,
      time: "O(len · √max)",
      space: "O(1) extra",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Smallest-prime-factor sieve.** Paying once for the sieve makes each factorisation take only as many steps as the number has prime factors."],
      code: `def factorise_all(nums: list[int]) -> list[list[int]]:
    N = max(nums)
    spf = list(range(N + 1))  # smallest prime factor of each number
    for p in range(2, int(N ** 0.5) + 1):
        if spf[p] == p:
            for m in range(p * p, N + 1, p):
                if spf[m] == m:
                    spf[m] = p
    out = []
    for x in nums:
        f = []
        while x > 1:  # peel off the smallest prime factor each time
            f.append(spf[x])
            x //= spf[x]
        out.append(f)
    return out
`,
      time: "O(N log log N + total factors)",
      space: "O(N)",
      why: "A sieve can store more than yes/no.",
    },
  ],
  vizInput: "[12, 7, 1]",
};

export default content;
