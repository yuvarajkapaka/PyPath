import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s20",
  kind: "concept",
  story: { title: "Crossing out a number chart", text: ["A teacher hands out a chart of the numbers 1 to 100. Circle 2 and cross out every multiple of 2. Circle the next number not crossed out, 3, and cross out its multiples. Keep going.", "When you're done, every circled number is prime, and you never divided anything. That's the **Sieve of Eratosthenes**, over 2,000 years old and still the fastest simple way to find all primes up to n."] },
  idea: [
    "Testing one number x for primality by trial division takes √x steps. Testing every number up to n that way is O(n√n). A sieve does all of them together: start with every number marked prime, and for each prime p, cross out its multiples. The total work is O(n log log n), close to linear.",
    "Two details make it fast. Start crossing out at **p²**, because smaller multiples (2p, 3p, …) were already crossed out by smaller primes. And stop the outer loop when **p² > n**: any composite ≤ n has a prime factor ≤ √n.",
    "A sieve can store more than yes/no. Store each number's **smallest prime factor** (SPF), and you can factorise any number up to n in O(log n) by dividing by its SPF repeatedly. Build **prefix counts** of primes, and 'how many primes in [L, R]?' becomes one subtraction. That's the precompute-once, answer-fast pattern.",
  ],
  visual: {
    "kind": "scene",
    "title": "Sieving 2..30",
    "frames": [
      {
        "caption": "Start: every number from 2 to 30 might be prime. (1 is not prime.)",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                7,
                8,
                9,
                10,
                11,
                12
              ],
              [
                13,
                14,
                15,
                16,
                17,
                18
              ],
              [
                19,
                20,
                21,
                22,
                23,
                24
              ],
              [
                25,
                26,
                27,
                28,
                29,
                30
              ]
            ],
            "title": "1 to 30",
            "dim": [
              [
                0,
                0
              ]
            ],
            "bad": [],
            "ok": [],
            "hi": []
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "p",
                "value": "—"
              }
            ]
          }
        ]
      },
      {
        "caption": "2 is prime. Cross out its multiples 4, 6, 8, …, starting at 2² = 4.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                7,
                8,
                9,
                10,
                11,
                12
              ],
              [
                13,
                14,
                15,
                16,
                17,
                18
              ],
              [
                19,
                20,
                21,
                22,
                23,
                24
              ],
              [
                25,
                26,
                27,
                28,
                29,
                30
              ]
            ],
            "title": "1 to 30",
            "dim": [
              [
                0,
                0
              ]
            ],
            "bad": [
              [
                0,
                3
              ],
              [
                0,
                5
              ],
              [
                1,
                1
              ],
              [
                1,
                3
              ],
              [
                1,
                5
              ],
              [
                2,
                1
              ],
              [
                2,
                3
              ],
              [
                2,
                5
              ],
              [
                3,
                1
              ],
              [
                3,
                3
              ],
              [
                3,
                5
              ],
              [
                4,
                1
              ],
              [
                4,
                3
              ],
              [
                4,
                5
              ]
            ],
            "ok": [],
            "hi": [
              [
                0,
                1
              ]
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "p",
                "value": 2,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "3 is prime. Cross out from 3² = 9: 9, 15, 21, 27. 12, 18, … were already gone, and 6 was crossed by 2.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                7,
                8,
                9,
                10,
                11,
                12
              ],
              [
                13,
                14,
                15,
                16,
                17,
                18
              ],
              [
                19,
                20,
                21,
                22,
                23,
                24
              ],
              [
                25,
                26,
                27,
                28,
                29,
                30
              ]
            ],
            "title": "1 to 30",
            "dim": [
              [
                0,
                0
              ],
              [
                0,
                3
              ],
              [
                0,
                5
              ],
              [
                1,
                1
              ],
              [
                1,
                3
              ],
              [
                1,
                5
              ],
              [
                2,
                1
              ],
              [
                2,
                3
              ],
              [
                2,
                5
              ],
              [
                3,
                1
              ],
              [
                3,
                3
              ],
              [
                3,
                5
              ],
              [
                4,
                1
              ],
              [
                4,
                3
              ],
              [
                4,
                5
              ]
            ],
            "bad": [
              [
                1,
                2
              ],
              [
                2,
                2
              ],
              [
                3,
                2
              ],
              [
                4,
                2
              ]
            ],
            "ok": [
              [
                0,
                1
              ]
            ],
            "hi": [
              [
                0,
                2
              ]
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "p",
                "value": 3,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "4 is crossed out, so skip it. 5 is prime: cross out from 25. Then 6² = 36 > 30, so stop.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                7,
                8,
                9,
                10,
                11,
                12
              ],
              [
                13,
                14,
                15,
                16,
                17,
                18
              ],
              [
                19,
                20,
                21,
                22,
                23,
                24
              ],
              [
                25,
                26,
                27,
                28,
                29,
                30
              ]
            ],
            "title": "1 to 30",
            "dim": [
              [
                0,
                0
              ],
              [
                0,
                3
              ],
              [
                0,
                5
              ],
              [
                1,
                1
              ],
              [
                1,
                3
              ],
              [
                1,
                5
              ],
              [
                2,
                1
              ],
              [
                2,
                3
              ],
              [
                2,
                5
              ],
              [
                3,
                1
              ],
              [
                3,
                3
              ],
              [
                3,
                5
              ],
              [
                4,
                1
              ],
              [
                4,
                3
              ],
              [
                4,
                5
              ],
              [
                1,
                2
              ],
              [
                2,
                2
              ],
              [
                3,
                2
              ],
              [
                4,
                2
              ]
            ],
            "bad": [
              [
                4,
                0
              ]
            ],
            "ok": [
              [
                0,
                1
              ],
              [
                0,
                2
              ]
            ],
            "hi": [
              [
                0,
                4
              ]
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "p",
                "value": 5,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Everything still standing is prime: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Total work is about O(n log log n).",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              [
                7,
                8,
                9,
                10,
                11,
                12
              ],
              [
                13,
                14,
                15,
                16,
                17,
                18
              ],
              [
                19,
                20,
                21,
                22,
                23,
                24
              ],
              [
                25,
                26,
                27,
                28,
                29,
                30
              ]
            ],
            "title": "1 to 30",
            "ok": [
              [
                0,
                1
              ],
              [
                0,
                2
              ],
              [
                0,
                4
              ],
              [
                1,
                0
              ],
              [
                1,
                4
              ],
              [
                2,
                0
              ],
              [
                2,
                4
              ],
              [
                3,
                0
              ],
              [
                3,
                4
              ],
              [
                4,
                4
              ]
            ],
            "dim": [
              [
                0,
                0
              ],
              [
                0,
                3
              ],
              [
                0,
                5
              ],
              [
                1,
                1
              ],
              [
                1,
                3
              ],
              [
                1,
                5
              ],
              [
                2,
                1
              ],
              [
                2,
                3
              ],
              [
                2,
                5
              ],
              [
                3,
                1
              ],
              [
                3,
                3
              ],
              [
                3,
                5
              ],
              [
                4,
                1
              ],
              [
                4,
                3
              ],
              [
                4,
                5
              ],
              [
                1,
                2
              ],
              [
                2,
                2
              ],
              [
                3,
                2
              ],
              [
                4,
                2
              ],
              [
                4,
                0
              ]
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "primes",
            "lines": [
              "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Sieve: mark all as prime; for each p with p² ≤ n that's still marked, cross out p², p² + p, … Total O(n log log n).",
    "Start at p² and stop at √n. Both follow from 'every composite has a prime factor ≤ its square root'.",
    "SPF sieve: store the smallest prime factor; factorise x by `while x > 1: x //= spf[x]`.",
    "Prefix counts: `prefix[i]` = primes ≤ i, so a range count is `prefix[R] − prefix[L − 1]`.",
    "In Python, slice assignment (`is_prime[p*p::p] = ...`) crosses out a whole series at once and is far faster than a loop.",
  ],
  mistakes: [
    { title: "Marking 0 and 1 as prime", text: "Set both to not-prime before sieving (and handle n < 2)." },
    { title: "Starting at 2p", text: "It still works, but repeats work that smaller primes already did. Starting at p² is the standard and faster choice." },
    { title: "Re-sieving per query", text: "With many queries, sieve **once** up to the largest number needed, then answer each query from the precomputed arrays." },
    { title: "Off-by-one in ranges", text: "Use `prefix[L - 1]`, not `prefix[L]`, or L itself is excluded when it's prime." },
  ],
  template: {
    title: "Sieve of Eratosthenes",
    code: `def sieve(n):
    is_prime = [True] * (n + 1)
    is_prime[0] = False
    if n >= 1:
        is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
        p += 1
    return is_prime
`,
    note: "For speed in Python, replace the inner loop with `is_prime[p*p::p] = [False] * len(range(p*p, n + 1, p))`.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `n = 20
is_prime = [True] * (n + 1)
is_prime[0] = is_prime[1] = False
p = 2
while p * p <= n:
    if is_prime[p]:
        for m in range(p * p, n + 1, p):
            is_prime[m] = False
    p += 1
print([i for i in range(n + 1) if is_prime[i]])
`,
      options: ["[2, 3, 5, 7, 11, 13, 17, 19]", "[1, 2, 3, 5, 7, 11, 13, 17, 19]", "[2, 3, 5, 7, 9, 11, 13, 17, 19]", "[3, 5, 7, 11, 13, 17, 19]"],
      answer: 0,
      explanation: "The primes up to 20. 9 is crossed out by 3, and 1 was never prime.",
    },
    {
      question: "Why can the sieve stop once p² > n?",
      options: ["Larger primes have no multiples", "Every composite ≤ n has a prime factor ≤ √n, so it's already crossed out", "To save memory", "It can't; it must go up to n"],
      answer: 1,
      explanation: "A composite c = a × b with a ≤ b has a ≤ √c ≤ √n.",
    },
    {
      question: "With spf = smallest prime factor, how do you factorise 60?",
      options: ["Trial-divide by 2..√60", "Repeatedly append spf[x] and divide: 2, 2, 3, 5", "Look up spf[60] once", "Sieve again up to 60"],
      answer: 1,
      explanation: "spf[60] = 2 → 30, spf[30] = 2 → 15, spf[15] = 3 → 5, spf[5] = 5 → 1.",
    },
  ],
  guide: {
    intro: "Each problem sieves once, then uses what it stored.",
    groups: [
      { technique: "Precompute with a sieve", problems: [
        { id: "s20-print-all-primes-till-n", tip: "The template; return every i still marked prime." },
        { id: "s20-prime-factorisation-of-a-number", tip: "Sieve the smallest prime factor up to max(nums); peel off `spf[x]` until x is 1." },
        { id: "s20-count-primes-in-range-l-to-r", tip: "Sieve up to the largest R, build prefix counts, answer each query with `prefix[R] - prefix[L - 1]`." },
      ] },
    ],
  },
};

export default content;
