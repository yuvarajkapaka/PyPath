import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s09-introduction-to-bits-and-tricks",
  kind: "concept",
  story: { title: "a row of light switches", text: ["Picture eight light switches on a wall, each on or off. Read left to right as 1s and 0s, they spell a number: that's binary.", "Bit manipulation is flipping, testing and combining those switches directly. It's fast, compact, and behind a surprising number of clever interview tricks."] },
  idea: [
    "Every integer is stored in **binary**: 13 is `1101` (8 + 4 + 1). Bit i (from the right, starting at 0) is worth 2ⁱ. Python shows it with `bin(13)` → `'0b1101'`.",
    "The operators: `&` (AND: both 1), `|` (OR: either 1), `^` (XOR: exactly one is 1), `~` (NOT), `<<` (shift left: ×2), `>>` (shift right: ÷2, rounding down).",
    "Core tricks: test bit i with `(n >> i) & 1`; set it with `n | (1 << i)`; clear it with `n & ~(1 << i)`; flip it with `n ^ (1 << i)`. `n & (n - 1)` drops the lowest set bit, so `n > 0 and n & (n - 1) == 0` means n is a power of two.",
    "XOR is the star: `x ^ x = 0`, `x ^ 0 = x`, and order doesn't matter. So XOR-ing a list where everything appears twice leaves only the odd one out.",
  ],
  visual: {
    "kind": "scene",
    "title": "13 & 6, bit by bit",
    "frames": [
      {
        "caption": "Each bit stands for a power of two. From the right: 1, 2, 4, 8.",
        "panels": [
          {
            "kind": "row",
            "id": "p",
            "cells": [
              8,
              4,
              2,
              1
            ],
            "title": "bit values",
            "indexes": false,
            "hi": [
              0,
              1,
              2,
              3
            ]
          }
        ]
      },
      {
        "caption": "13 = 8 + 4 + 1, so its bits are 1101.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                1,
                1,
                0,
                1
              ]
            ],
            "title": "binary",
            "rowLabels": [
              "13"
            ],
            "colLabels": [
              8,
              4,
              2,
              1
            ],
            "ok": [
              [
                0,
                0
              ],
              [
                0,
                1
              ],
              [
                0,
                3
              ]
            ]
          }
        ]
      },
      {
        "caption": "6 = 4 + 2, so its bits are 0110.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                1,
                1,
                0,
                1
              ],
              [
                0,
                1,
                1,
                0
              ]
            ],
            "title": "binary",
            "rowLabels": [
              "13",
              "6"
            ],
            "colLabels": [
              8,
              4,
              2,
              1
            ],
            "ok": [
              [
                1,
                1
              ],
              [
                1,
                2
              ]
            ],
            "dim": [
              [
                0,
                0
              ],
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
                3
              ]
            ]
          }
        ]
      },
      {
        "caption": "`&` keeps a bit only if it is 1 in both. Only the 4s column qualifies: 0100 = 4.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                1,
                1,
                0,
                1
              ],
              [
                0,
                1,
                1,
                0
              ],
              [
                0,
                1,
                0,
                0
              ]
            ],
            "title": "binary",
            "rowLabels": [
              "13",
              "6",
              "13 & 6"
            ],
            "colLabels": [
              8,
              4,
              2,
              1
            ],
            "hi": [
              [
                0,
                1
              ],
              [
                1,
                1
              ]
            ],
            "ok": [
              [
                2,
                1
              ]
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Output",
            "lines": [
              ">>> 13 & 6",
              "4"
            ]
          }
        ]
      },
      {
        "caption": "The other operators work column by column too. `n & 1` reads the last bit: 1 means n is odd.",
        "panels": [
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "13 & 6",
                "v": "0100 = 4"
              },
              {
                "k": "13 | 6",
                "v": "1111 = 15",
                "tone": "ok"
              },
              {
                "k": "13 ^ 6",
                "v": "1011 = 11",
                "tone": "hi"
              },
              {
                "k": "13 & 1",
                "v": "1 → odd"
              },
              {
                "k": "1 << 3",
                "v": "1000 = 8"
              }
            ],
            "title": "more tricks",
            "head": [
              "expression",
              "result"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Bit i is worth 2ⁱ; test it with `(n >> i) & 1`.",
    "`&` both, `|` either, `^` exactly one; `<<` doubles, `>>` halves.",
    "`n & (n - 1)` removes the lowest 1-bit: it powers the power-of-two test and bit counting.",
    "`x ^ x == 0` and `x ^ 0 == x`: XOR cancels pairs.",
    "Python ints have no fixed width: negative numbers behave as if they had infinitely many leading 1s.",
  ],
  mistakes: [
    { title: "Operator precedence", text: "`n & 1 == 0` means `n & (1 == 0)` in Python. Always bracket: `(n & 1) == 0`." },
    { title: "Assuming 32-bit overflow", text: "Python integers never overflow. Problems that talk about 32-bit limits need you to clamp or mask (`& 0xFFFFFFFF`) yourself." },
    { title: "Confusing ^ with power", text: "`2 ^ 3` is XOR (1), not 8. Powers are `2 ** 3` or `1 << 3`." },
  ],
  template: {
    title: "the everyday bit toolkit",
    code: `def bit(n, i):      return (n >> i) & 1
def set_bit(n, i):  return n | (1 << i)
def clear(n, i):    return n & ~(1 << i)
def flip(n, i):     return n ^ (1 << i)
def is_pow2(n):     return n > 0 and n & (n - 1) == 0
def ones(n):        return bin(n).count("1")   # or n.bit_count()
`,
    note: "`n.bit_count()` (Python 3.10+) counts 1-bits directly.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `print(13 & 6, 13 | 6, 13 ^ 6)
`,
      options: ["4 15 11", "4 15 9", "6 13 11", "19 15 11"],
      answer: 0,
      explanation: "1101 & 0110 = 0100 (4); | = 1111 (15); ^ = 1011 (11).",
    },
    {
      question: "What does this print?",
      code: `n = 40
print(n & (n - 1))
`,
      options: ["32", "39", "8", "0"],
      answer: 0,
      explanation: "40 is 101000; dropping its lowest 1-bit leaves 100000 = 32.",
    },
    {
      question: "Which expression checks whether bit 3 of n is set?",
      options: ["n & 3", "(n >> 3) & 1", "n >> 3 == 1", "n ^ 3"],
      answer: 1,
      explanation: "Shift bit 3 down to position 0, then mask it with 1.",
    },
  ],
};

export default content;
