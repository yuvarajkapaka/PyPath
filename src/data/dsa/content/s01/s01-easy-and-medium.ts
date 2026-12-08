import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-easy-and-medium",
  kind: "concept",
  story: { title: "knitting a scarf", text: ["Knitting looks complicated, but it's two loops: one row at a time, one stitch at a time within the row. Change how many stitches each row gets, and the same two loops make a square, a triangle or a zigzag.", "Star patterns are the same exercise for programmers. They train the nested-loop thinking that every grid, matrix and 2D problem needs later."] },
  idea: [
    "Every pattern is an **outer loop over rows** and an **inner loop (or string) for the row's contents**.",
    "The whole trick is finding the formula for what row `i` contains: how many stars, how many spaces, which numbers. Write the counts for rows 0, 1, 2, 3 next to the picture and the formula usually jumps out.",
    "In Python you can build a row with string tools instead of an inner loop: `\"*\" * k` repeats a character, and `\" \".join(...)` puts spaces between items.",
  ],
  visual: {
    "kind": "scene",
    "title": "Right triangle, n = 4",
    "frames": [
      {
        "caption": "Row 0 gets 1 star.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "*",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "",
                ""
              ]
            ],
            "title": "rows i, columns j",
            "rowLabels": [
              0,
              1,
              2,
              3
            ],
            "colLabels": [
              0,
              1,
              2,
              3
            ],
            "hi": [
              [
                0,
                0
              ]
            ]
          }
        ]
      },
      {
        "caption": "Row 1 gets 2 stars.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "*",
                "",
                "",
                ""
              ],
              [
                "*",
                "*",
                "",
                ""
              ],
              [
                "",
                "",
                "",
                ""
              ],
              [
                "",
                "",
                "",
                ""
              ]
            ],
            "title": "rows i, columns j",
            "rowLabels": [
              0,
              1,
              2,
              3
            ],
            "colLabels": [
              0,
              1,
              2,
              3
            ],
            "hi": [
              [
                1,
                0
              ],
              [
                1,
                1
              ]
            ]
          }
        ]
      },
      {
        "caption": "Row 2 gets 3 stars.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "*",
                "",
                "",
                ""
              ],
              [
                "*",
                "*",
                "",
                ""
              ],
              [
                "*",
                "*",
                "*",
                ""
              ],
              [
                "",
                "",
                "",
                ""
              ]
            ],
            "title": "rows i, columns j",
            "rowLabels": [
              0,
              1,
              2,
              3
            ],
            "colLabels": [
              0,
              1,
              2,
              3
            ],
            "hi": [
              [
                2,
                0
              ],
              [
                2,
                1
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
        "caption": "Row i gets i + 1 stars. That formula is the whole program: outer loop for rows, inner loop for stars.",
        "panels": [
          {
            "kind": "grid",
            "id": "g",
            "cells": [
              [
                "*",
                "",
                "",
                ""
              ],
              [
                "*",
                "*",
                "",
                ""
              ],
              [
                "*",
                "*",
                "*",
                ""
              ],
              [
                "*",
                "*",
                "*",
                "*"
              ]
            ],
            "title": "rows i, columns j",
            "rowLabels": [
              0,
              1,
              2,
              3
            ],
            "colLabels": [
              0,
              1,
              2,
              3
            ],
            "ok": [
              [
                3,
                0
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
            ]
          },
          {
            "kind": "code",
            "id": "c",
            "code": "for i in range(n):\n    print(\"*\" * (i + 1))"
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Outer loop = rows. Inner loop (or a built string) = what goes on one row.",
    "Tabulate row number vs. count (stars, spaces, numbers) to find the formula.",
    "`print(x, end=\" \")` stays on the same line; a bare `print()` ends the row.",
    "`\"*\" * k` and `\" \".join(items)` build whole rows without an inner loop.",
  ],
  mistakes: [
    { title: "Off-by-one rows", text: "Decide whether rows count from 0 or 1, and stick with it. Mixing them shifts every count by one." },
    { title: "Forgetting to end the line", text: "With `end=\" \"`, nothing moves to the next line until you call `print()`." },
  ],
  template: {
    title: "the pattern skeleton",
    code: `def pattern(n: int) -> None:
    for i in range(n):               # each row
        spaces = ...                 # formula in i and n
        stars = ...                  # formula in i and n
        print(" " * spaces + "*" * stars)
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `for i in range(3):
    print("*" * (i + 1), end="|")
`,
      options: ["*|**|***|", "***|**|*|", "*|*|*|", "**|***|****|"],
      answer: 0,
      explanation: "Row i prints i + 1 stars, and end=\"|\" puts a bar after each row instead of a new line.",
    },
    {
      question: "For a centred pyramid with n rows, how many stars are on row i (counting from 0)?",
      options: ["i", "2 * i + 1", "n - i", "i * i"],
      answer: 1,
      explanation: "1, 3, 5, 7…: each row is two stars wider, starting at 1.",
    },
    {
      question: "What does this print?",
      code: `print(" ".join(["7"] * 3))
`,
      options: ["7 7 7", "777", "7,7,7", "[7, 7, 7]"],
      answer: 0,
      explanation: "[\"7\"] * 3 makes three copies; join puts one space between them.",
    },
  ],
};

export default content;
