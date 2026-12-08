import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-hard",
  kind: "concept",
  story: { title: "a stained-glass window", text: ["A stained-glass window looks intricate, but the artist plans it in symmetrical halves: design the top-left quarter, mirror it across, then flip it down.", "Harder patterns (diamonds, butterflies, number squares) are solved the same way: split them into simpler pieces you already know, or find one formula that covers every cell."] },
  idea: [
    "**Split into halves.** A diamond is a pyramid plus an upside-down pyramid. A butterfly is a growing half plus a shrinking half. Draw a line through the middle and solve each part.",
    "**Think in parts per row.** Many rows are `left part + gap + right part`. Track the sizes of each part as the row number changes.",
    "**One formula per cell.** For grids like concentric number squares, ask what each cell's value depends on, e.g. its distance to the nearest edge: `min(i, j, size-1-i, size-1-j)`.",
  ],
  visual: {
    "kind": "scene",
    "title": "Concentric square, n = 3",
    "frames": [
      {
        "caption": "Cells on the border are 0 steps from an edge: value n − 0 = 3.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                3,
                3,
                3,
                3,
                3
              ],
              [
                3,
                2,
                2,
                2,
                3
              ],
              [
                3,
                2,
                1,
                2,
                3
              ],
              [
                3,
                2,
                2,
                2,
                3
              ],
              [
                3,
                3,
                3,
                3,
                3
              ]
            ],
            "title": "5 × 5",
            "hi": [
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
                0
              ],
              [
                4,
                1
              ],
              [
                4,
                2
              ],
              [
                4,
                3
              ],
              [
                4,
                4
              ]
            ],
            "dim": [
              [
                1,
                1
              ],
              [
                1,
                2
              ],
              [
                1,
                3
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
                3,
                1
              ],
              [
                3,
                2
              ],
              [
                3,
                3
              ],
              [
                2,
                2
              ]
            ]
          }
        ]
      },
      {
        "caption": "One step in: value 3 − 1 = 2.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                3,
                3,
                3,
                3,
                3
              ],
              [
                3,
                2,
                2,
                2,
                3
              ],
              [
                3,
                2,
                1,
                2,
                3
              ],
              [
                3,
                2,
                2,
                2,
                3
              ],
              [
                3,
                3,
                3,
                3,
                3
              ]
            ],
            "title": "5 × 5",
            "hi": [
              [
                1,
                1
              ],
              [
                1,
                2
              ],
              [
                1,
                3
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
                3,
                1
              ],
              [
                3,
                2
              ],
              [
                3,
                3
              ]
            ],
            "dim": [
              [
                2,
                2
              ]
            ]
          }
        ]
      },
      {
        "caption": "The centre is two steps from every edge: 3 − 2 = 1.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                3,
                3,
                3,
                3,
                3
              ],
              [
                3,
                2,
                2,
                2,
                3
              ],
              [
                3,
                2,
                1,
                2,
                3
              ],
              [
                3,
                2,
                2,
                2,
                3
              ],
              [
                3,
                3,
                3,
                3,
                3
              ]
            ],
            "title": "5 × 5",
            "hi": [
              [
                2,
                2
              ]
            ]
          }
        ]
      },
      {
        "caption": "Every cell = n − min(i, j, size−1−i, size−1−j): its distance to the nearest edge. One formula draws the whole square.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                3,
                3,
                3,
                3,
                3
              ],
              [
                3,
                2,
                2,
                2,
                3
              ],
              [
                3,
                2,
                1,
                2,
                3
              ],
              [
                3,
                2,
                2,
                2,
                3
              ],
              [
                3,
                3,
                3,
                3,
                3
              ]
            ],
            "title": "5 × 5",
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
                2
              ],
              [
                0,
                3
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
                0
              ],
              [
                4,
                1
              ],
              [
                4,
                2
              ],
              [
                4,
                3
              ],
              [
                4,
                4
              ],
              [
                1,
                1
              ],
              [
                1,
                2
              ],
              [
                1,
                3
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
                3,
                1
              ],
              [
                3,
                2
              ],
              [
                3,
                3
              ],
              [
                2,
                2
              ]
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Split symmetric patterns into halves; often each half is a pattern you've already done.",
    "Describe each row as parts (`left`, `gap`, `right`) and track each part's size.",
    "For grids, find the value of cell `(i, j)` directly with a formula.",
    "Mirrored halves: `s[::-1]` reverses a built string, so you only build one side.",
  ],
  mistakes: [
    { title: "Duplicating the middle row by accident", text: "When joining two halves, decide whether the middle row belongs to both (it appears twice) or just one." },
    { title: "Hard-coding sizes", text: "Code that works for n = 4 but breaks for n = 1 usually has a fixed number where a formula should be." },
  ],
  template: {
    title: "halves and mirrors",
    code: `def diamond(n: int) -> None:
    rows = []
    for i in range(n):
        rows.append(" " * (n - i - 1) + "*" * (2 * i + 1))
    for row in rows + rows[::-1]:   # top half, then mirrored
        print(row)
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `left = "123"
print(left + left[::-1])
`,
      options: ["123321", "123123", "321123", "12321"],
      answer: 0,
      explanation: "left[::-1] is \"321\", so joining the two gives a mirrored row.",
    },
    {
      question: "In a 5 × 5 grid (size 5), how far is cell (1, 3) from the nearest edge?",
      options: ["1", "3", "0", "2"],
      answer: 0,
      explanation: "min(1, 3, 5−1−1, 5−1−3) = min(1, 3, 3, 1) = 1.",
    },
    {
      question: "What does this print?",
      code: `k, n = 2, 4
print("*" * k + "." * (2 * (n - k)) + "*" * k)
`,
      options: ["**....**", "**..**", "****....", "*..*"],
      answer: 0,
      explanation: "2 stars, a gap of 2 × (4 − 2) = 4 dots, then 2 stars: a butterfly row.",
    },
  ],
};

export default content;
