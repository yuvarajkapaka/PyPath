import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-basic-maths",
  kind: "concept",
  story: {
    title: "A car's odometer",
    text: [
      "Look at a car's odometer showing 4096 km. The right-most wheel shows the last digit, 6. If you could unscrew that wheel, the display would read 409. Every \"digit\" problem in this section is that one move, repeated: read the last digit, then remove it.",
    ],
  },
  idea: [
    "For a whole number `n`, `n % 10` is its **last digit** and `n // 10` is the number **without** that digit. A loop that does both until `n` is 0 visits every digit once, so it runs about log₁₀ n times: only 19 steps even for a quintillion.",
    "The other classic tricks come from the same toolbox. Divisors come in **pairs** (`i` and `n // i`), so checking up to √n is enough for primes and divisor lists. And the greatest common divisor uses Euclid's rule: `gcd(a, b) = gcd(b, a % b)`, which shrinks the numbers very fast.",
  ],
  visual: {
    "kind": "scene",
    "title": "Peeling the digits of 4096",
    "frames": [
      {
        "caption": "Start with n = 4096. `n % 10` reads the last digit, and `n // 10` drops it.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n = 4096\nwhile n > 0:\n    d = n % 10\n    n //= 10",
            "line": 1
          },
          {
            "kind": "row",
            "id": "n",
            "cells": [
              "4",
              "0",
              "9",
              "6"
            ],
            "title": "n",
            "keys": [
              "a",
              "b",
              "c",
              "d"
            ],
            "hi": [
              3
            ],
            "indexes": false
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "n",
                "value": 4096
              }
            ]
          }
        ]
      },
      {
        "caption": "4096 % 10 = 6, the last digit. Then 4096 // 10 = 409.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n = 4096\nwhile n > 0:\n    d = n % 10\n    n //= 10",
            "line": 4
          },
          {
            "kind": "row",
            "id": "n",
            "cells": [
              "4",
              "0",
              "9"
            ],
            "title": "n",
            "keys": [
              "a",
              "b",
              "c"
            ],
            "hi": [
              2
            ],
            "indexes": false
          },
          {
            "kind": "row",
            "id": "p",
            "cells": [
              6
            ],
            "title": "digits peeled",
            "keys": [
              "d"
            ],
            "ok": [
              0
            ],
            "indexes": false
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "n",
                "value": 409,
                "tone": "hi"
              },
              {
                "name": "d",
                "value": 6,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "409 % 10 = 9, and n becomes 40.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n = 4096\nwhile n > 0:\n    d = n % 10\n    n //= 10",
            "line": 4
          },
          {
            "kind": "row",
            "id": "n",
            "cells": [
              "4",
              "0"
            ],
            "title": "n",
            "keys": [
              "a",
              "b"
            ],
            "hi": [
              1
            ],
            "indexes": false
          },
          {
            "kind": "row",
            "id": "p",
            "cells": [
              6,
              9
            ],
            "title": "digits peeled",
            "keys": [
              "d",
              "c"
            ],
            "ok": [
              1
            ],
            "indexes": false
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "n",
                "value": 40,
                "tone": "hi"
              },
              {
                "name": "d",
                "value": 9,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "40 % 10 = 0, and n becomes 4.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n = 4096\nwhile n > 0:\n    d = n % 10\n    n //= 10",
            "line": 4
          },
          {
            "kind": "row",
            "id": "n",
            "cells": [
              "4"
            ],
            "title": "n",
            "keys": [
              "a"
            ],
            "hi": [
              0
            ],
            "indexes": false
          },
          {
            "kind": "row",
            "id": "p",
            "cells": [
              6,
              9,
              0
            ],
            "title": "digits peeled",
            "keys": [
              "d",
              "c",
              "b"
            ],
            "ok": [
              2
            ],
            "indexes": false
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "n",
                "value": 4,
                "tone": "hi"
              },
              {
                "name": "d",
                "value": 0,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "4 % 10 = 4, n becomes 0 and the loop stops. 4 digits, 4 rounds: the cost is the number of digits, O(log₁₀ n).",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n = 4096\nwhile n > 0:\n    d = n % 10\n    n //= 10",
            "line": 2
          },
          {
            "kind": "row",
            "id": "p",
            "cells": [
              6,
              9,
              0,
              4
            ],
            "title": "digits peeled",
            "keys": [
              "d",
              "c",
              "b",
              "a"
            ],
            "ok": [
              0,
              1,
              2,
              3
            ],
            "indexes": false
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "n",
                "value": 0,
                "tone": "dim"
              },
              {
                "name": "d",
                "value": 4
              }
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "`n % 10` gives the last digit; `n //= 10` removes it. Loop `while n > 0` to visit every digit: O(log n).",
    "Build a reversed number with `rev = rev * 10 + n % 10` inside the same loop.",
    "Divisors pair up as `i` and `n // i`, so loop `i` only while `i * i <= n`: O(√n) instead of O(n).",
    "Euclid: `while b: a, b = b, a % b` leaves the GCD in `a`. And `lcm(a, b) = a // gcd(a, b) * b`.",
  ],
  mistakes: [
    { title: "Using / instead of //", text: "`4096 / 10` is `409.6`, a float. Digit loops need whole numbers: always `//`." },
    { title: "Forgetting zero", text: "`while n > 0` never runs for `n = 0`, so a digit counter returns 0. Zero has one digit: handle it first." },
    { title: "Checking every number up to n", text: "A prime test that tries every divisor up to n is O(n). Stop at √n: if n had a divisor above √n, its partner would be below √n." },
  ],
  template: {
    title: "The digit loop",
    code: `def digits_of(n: int) -> list[int]:
    if n == 0:
        return [0]
    out = []
    while n > 0:
        out.append(n % 10)   # read the last digit
        n //= 10             # remove it
    return out[::-1]         # the loop reads right to left

print(digits_of(4096))       # [4, 0, 9, 6]
`,
    note: "Swap the body to count digits, sum them, find the largest, or build the reverse.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `n = 5713
print(n % 10, n // 10)`,
      options: ["3 571", "5 713", "3 571.3", "571 3"],
      answer: 0,
      explanation: "`% 10` is the last digit (3) and `// 10` drops it, leaving 571.",
    },
    {
      question: "How many times does `while n > 0: n //= 10` run for n = 1,000,000?",
      options: ["1,000,000", "7", "6", "1,000"],
      answer: 1,
      explanation: "1,000,000 has 7 digits, and each round removes one.",
    },
    {
      question: "To test if n is prime, which divisors do you need to try?",
      options: ["Every number from 2 to n − 1", "Every number from 2 up to √n", "Only 2 and 3", "Only odd numbers up to n"],
      answer: 1,
      explanation: "Divisors come in pairs around √n. If none is found up to √n, there's none above it either.",
    },
  ],
};

export default content;
