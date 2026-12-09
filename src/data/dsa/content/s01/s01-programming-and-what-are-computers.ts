import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-programming-and-what-are-computers",
  kind: "concept",
  story: { title: "the world's fastest, most literal assistant", text: ["Imagine an assistant who can do a billion simple tasks a second but understands nothing. Tell them 'make tea' and they freeze. Tell them 'fill the kettle, switch it on, wait for the click, pour onto the tea bag' and they do it perfectly, every time.", "That's a computer. Programming is writing those exact, step-by-step instructions."] },
  idea: [
    "A computer has three main parts you care about: a **processor (CPU)** that follows instructions, **memory (RAM)** that holds the data it's working on, and **storage** that keeps files when the power is off.",
    "Memory is a long row of numbered boxes. A variable like `score = 42` is a label on one of those boxes. A list is a run of boxes side by side, which is why `nums[3]` is instant: the computer jumps straight to box 3.",
    "A **program** is a list of instructions. Python reads your code and turns it into those simple steps for you.",
  ],
  visual: {
    "kind": "scene",
    "title": "Memory as a row of boxes",
    "frames": [
      {
        "caption": "Memory is a long row of numbered boxes. The number of a box is its address.",
        "panels": [
          {
            "kind": "row",
            "id": "m",
            "cells": [
              "·",
              "·",
              "·",
              "·",
              "·",
              "·"
            ],
            "title": "memory (addresses 0–5)"
          }
        ]
      },
      {
        "caption": "`score = 42` puts 42 in a box and labels it score.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "score = 42\nnums = [7, 3, 9]\nprint(nums[2])",
            "line": 1
          },
          {
            "kind": "row",
            "id": "m",
            "cells": [
              42,
              "·",
              "·",
              "·",
              "·",
              "·"
            ],
            "title": "memory",
            "hi": [
              0
            ],
            "pointers": {
              "score": 0
            }
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Names",
            "items": [
              {
                "name": "score",
                "value": 42,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "`nums = [7, 3, 9]` takes boxes that sit side by side. The name remembers where they start.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "score = 42\nnums = [7, 3, 9]\nprint(nums[2])",
            "line": 2
          },
          {
            "kind": "row",
            "id": "m",
            "cells": [
              42,
              "·",
              7,
              3,
              9,
              "·"
            ],
            "title": "memory",
            "hi": [
              2,
              3,
              4
            ],
            "pointers": {
              "score": 0,
              "nums": 2
            }
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Names",
            "items": [
              {
                "name": "score",
                "value": 42
              },
              {
                "name": "nums",
                "value": "[7, 3, 9]",
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "`nums[2]` is at start + 2 = box 4. One jump, no searching: that's why indexing is O(1).",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "score = 42\nnums = [7, 3, 9]\nprint(nums[2])",
            "line": 3
          },
          {
            "kind": "row",
            "id": "m",
            "cells": [
              42,
              "·",
              7,
              3,
              9,
              "·"
            ],
            "title": "memory",
            "ok": [
              4
            ],
            "dim": [
              2,
              3
            ],
            "pointers": {
              "nums": 2,
              "nums[2]": 4
            }
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Output",
            "lines": [
              "9"
            ]
          }
        ]
      },
      {
        "caption": "The computer only ever does tiny steps like these (store, jump, compare), but billions of them per second.",
        "panels": [
          {
            "kind": "row",
            "id": "m",
            "cells": [
              42,
              "·",
              7,
              3,
              9,
              "·"
            ],
            "title": "memory",
            "ok": [
              0,
              2,
              3,
              4
            ]
          },
          {
            "kind": "note",
            "id": "n",
            "text": "Python adds a layer on top (a list really holds references), but the idea of a numbered row of boxes is the same."
          }
        ]
      }
    ]
  },
  keyPoints: [
    "The **CPU** runs instructions, **RAM** holds the data you're working on, and **storage** keeps it when the power is off.",
    "Memory is a row of numbered boxes, so reaching any position of a list by index is instant.",
    "Computers are fast but completely literal: they do exactly what you write, mistakes included.",
    "Programming is breaking a task into steps small and exact enough for a computer to follow.",
  ],
  mistakes: [
    { title: "Assuming the computer 'knows what you mean'", text: "It doesn't. `\"5\" + \"5\"` is `\"55\"`, not `10`, because you gave it text, not numbers." },
    { title: "Thinking fast means any approach is fine", text: "A billion steps a second sounds huge, until an O(n²) loop on a million items needs a trillion steps." },
  ],
  template: {
    title: "instructions, step by step",
    code: `# A program is exact steps, in order.
prices = [120, 45, 300]      # data in memory
total = 0                    # a labelled box
for p in prices:             # repeat a step
    total += p
print(total)                 # show the result
`,
    note: "Every program in this track is built from these pieces: data, variables, steps, repetition and output.",
  },
  quiz: [
    {
      question: "Which part of a computer follows the program's instructions?",
      options: ["The CPU", "The monitor", "Storage", "The keyboard"],
      answer: 0,
      explanation: "The processor (CPU) runs the instructions; memory holds the data it's using.",
    },
    {
      question: "Why is `nums[500]` just as fast as `nums[0]`?",
      options: ["Python caches the list", "List items sit side by side, so the position can be computed directly", "It isn't; it's 500 times slower", "Lists are sorted"],
      answer: 1,
      explanation: "The computer works out the address of box 500 directly. There's no walking from the start.",
    },
    {
      question: "What does this print?",
      code: `a = "5"
b = "5"
print(a + b)
`,
      options: ["55", "10", "5 5", "Error"],
      answer: 0,
      explanation: "They're strings, so + joins them. The computer did exactly what was written.",
    },
  ],
};

export default content;
