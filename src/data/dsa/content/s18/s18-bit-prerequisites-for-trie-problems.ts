import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s18-bit-prerequisites-for-trie-problems",
  kind: "concept",
  story: { title: "a quiz show buzzer", text: ["On a quiz show each yes/no question halves the possible answers. After five questions you've picked one of 32 answers.", "A number in binary is a list of such yes/no answers, read from the most important bit down. The trie problems in this step store numbers that way, one bit per level, so you can steer towards the number you want."] },
  idea: [
    "Bit `i` of `x` is `(x >> i) & 1`. Reading bits from the **highest** one down (for example bit 30 down to 0 for numbers below 2³¹) gives a fixed-length path, so every number fits the same 31-level trie.",
    "**XOR** gives 1 where two bits differ: `1 ^ 0 = 1`, `1 ^ 1 = 0`. To make `x ^ y` as **large** as possible, you want y's bits to differ from x's, and the high bits matter most: getting bit 30 right beats every lower bit combined (2³⁰ > 2³⁰ − 1).",
    "So the greedy rule is: walk from the top bit down, and at each level take the child with the **opposite** bit if it exists, otherwise the same bit. That's the whole idea behind 'Maximum XOR of two numbers'.",
    "Setting and building: `x | (1 << i)` turns bit i on, and a result can be built bit by bit with `ans |= 1 << i`.",
  ],
  visual: {
    "kind": "scene",
    "title": "Best XOR partner for 5 among 3, 10 and 12",
    "frames": [
      {
        "caption": "x = 5 is 0101. To make x ^ y big, y's bits should differ from x's, starting at the top bit.",
        "panels": [
          {
            "kind": "row",
            "id": "x",
            "cells": [
              "0",
              "1",
              "0",
              "1"
            ],
            "title": "x = 5",
            "keys": [
              "b3",
              "b2",
              "b1",
              "b0"
            ],
            "indexes": false
          },
          {
            "kind": "table",
            "id": "c",
            "rows": [
              {
                "k": "3",
                "v": "0011"
              },
              {
                "k": "10",
                "v": "1010"
              },
              {
                "k": "12",
                "v": "1100"
              }
            ],
            "title": "candidates",
            "head": [
              "y",
              "bits"
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "ans",
                "value": "0000"
              }
            ]
          }
        ]
      },
      {
        "caption": "Bit 3 of x is 0, so we want a 1 there. 10 and 12 have it; 3 is out. ans gets bit 3 (worth 8).",
        "panels": [
          {
            "kind": "row",
            "id": "x",
            "cells": [
              "0",
              "1",
              "0",
              "1"
            ],
            "title": "x = 5",
            "keys": [
              "b3",
              "b2",
              "b1",
              "b0"
            ],
            "indexes": false,
            "pointers": {
              "i": 0
            },
            "hi": [
              0
            ]
          },
          {
            "kind": "table",
            "id": "c",
            "rows": [
              {
                "k": "3",
                "v": "0011",
                "tone": "bad"
              },
              {
                "k": "10",
                "v": "1010",
                "tone": "hi"
              },
              {
                "k": "12",
                "v": "1100",
                "tone": "hi"
              }
            ],
            "title": "candidates",
            "head": [
              "y",
              "bits"
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "ans",
                "value": "1000",
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Bit 2 of x is 1, so we want a 0. Only 10 (1010) has it. ans gets bit 2 (worth 4).",
        "panels": [
          {
            "kind": "row",
            "id": "x",
            "cells": [
              "0",
              "1",
              "0",
              "1"
            ],
            "title": "x = 5",
            "keys": [
              "b3",
              "b2",
              "b1",
              "b0"
            ],
            "indexes": false,
            "pointers": {
              "i": 1
            },
            "hi": [
              1
            ],
            "ok": [
              0
            ]
          },
          {
            "kind": "table",
            "id": "c",
            "rows": [
              {
                "k": "3",
                "v": "0011",
                "tone": "bad"
              },
              {
                "k": "10",
                "v": "1010",
                "tone": "hi"
              },
              {
                "k": "12",
                "v": "1100",
                "tone": "bad"
              }
            ],
            "title": "candidates",
            "head": [
              "y",
              "bits"
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "ans",
                "value": "1100",
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "10's last two bits (1, 0) are also opposite to x's (0, 1), so ans = 1111 = 15. Winning a higher bit always beats every lower bit.",
        "panels": [
          {
            "kind": "row",
            "id": "x",
            "cells": [
              "0",
              "1",
              "0",
              "1"
            ],
            "title": "x = 5",
            "keys": [
              "b3",
              "b2",
              "b1",
              "b0"
            ],
            "indexes": false,
            "ok": [
              0,
              1,
              2,
              3
            ]
          },
          {
            "kind": "table",
            "id": "c",
            "rows": [
              {
                "k": "10",
                "v": "1010",
                "tone": "ok"
              }
            ],
            "title": "best partner",
            "head": [
              "y",
              "bits"
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "ans",
                "value": "1111",
                "tone": "ok"
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Output",
            "lines": [
              "5 ^ 10 = 15"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Bit i of x is `(x >> i) & 1`.",
    "Read bits from the highest down so every number has the same-length path.",
    "XOR is 1 where bits differ.",
    "A higher bit is worth more than all lower bits together, so greedy from the top is safe.",
    "Build the answer with `ans |= 1 << i`.",
  ],
  mistakes: [
    { title: "Reading bits from the bottom", text: "Going from bit 0 upwards makes the greedy choice wrong: a low bit can't make up for a lost high bit." },
    { title: "Too few levels", text: "If numbers go up to 10⁹, use 30 or 31 levels. Starting at a lower bit drops the top of big numbers." },
    { title: "Mixing up & and ^", text: "`&` keeps bits that are 1 in both; `^` keeps bits that differ. Maximum XOR needs `^`." },
  ],
  template: {
    title: "Insert and query, bit by bit",
    code: `BITS = 31

def insert(root, x):
    node = root
    for i in range(BITS - 1, -1, -1):
        b = (x >> i) & 1
        node = node.setdefault(b, {})

def best_xor(root, x):
    node, ans = root, 0
    for i in range(BITS - 1, -1, -1):
        b = (x >> i) & 1
        if 1 - b in node:      # the opposite bit exists
            ans |= 1 << i
            node = node[1 - b]
        else:
            node = node[b]
    return ans

root = {}
for v in [3, 10, 12]:
    insert(root, v)
print(best_xor(root, 5))  # 15
`,
    note: "Here each trie node is a dict with keys 0 and 1.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `x = 13  # 1101
print((x >> 2) & 1, (x >> 1) & 1)
`,
      options: ["1 0", "0 1", "1 1", "0 0"],
      answer: 0,
      explanation: "13 is 1101: bit 2 is 1 and bit 1 is 0.",
    },
    {
      question: "What does this print?",
      code: `print(6 ^ 3)
`,
      options: ["5", "7", "2", "9"],
      answer: 0,
      explanation: "110 ^ 011 = 101, which is 5.",
    },
    {
      question: "Why choose bits from the highest one down when maximising XOR?",
      options: ["A higher bit is worth more than all lower bits together", "It's faster to shift right", "Low bits are always 0", "Tries can't store low bits"],
      answer: 0,
      explanation: "2ⁱ is bigger than 2ⁱ⁻¹ + … + 1, so winning the higher bit always matters most.",
    },
  ],
};

export default content;
