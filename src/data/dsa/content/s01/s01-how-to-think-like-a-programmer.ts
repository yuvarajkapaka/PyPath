import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-how-to-think-like-a-programmer",
  kind: "concept",
  story: { title: "giving directions to a tourist", text: ["A tourist asks how to get to the station. 'Just head over there' doesn't help. 'Walk straight for two blocks, turn left at the bakery, it's the third building on the right' does.", "Thinking like a programmer is getting from the first answer to the second: turning a fuzzy goal into small, exact, ordered steps."] },
  idea: [
    "Programmers solve problems in four moves: **understand** the problem (inputs, output, rules), **try examples by hand**, **spot the pattern** in what you did, then **write the steps** as code.",
    "The examples matter most. Solving 3 or 4 small cases on paper, including weird ones like an empty list, usually shows you the algorithm before you write a line.",
    "Break big problems into smaller ones you already know how to solve. 'Find the second largest' is 'find the largest' plus a small twist.",
  ],
  visual: {
    "kind": "scene",
    "title": "Finding the largest number, by hand",
    "frames": [
      {
        "caption": "Do it by hand first. The best so far is the first number, 4. Write that down as step 1.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              4,
              9,
              2,
              7
            ],
            "title": "numbers",
            "pointers": {
              "x": 0
            },
            "hi": [
              0
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "best",
                "value": 4,
                "tone": "hi"
              }
            ]
          },
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "1. best = first number",
                "tone": "hi"
              }
            ],
            "title": "your steps",
            "dir": "col"
          }
        ]
      },
      {
        "caption": "Next is 9. Is it bigger than best? Yes, so best = 9. That gives step 2.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              4,
              9,
              2,
              7
            ],
            "title": "numbers",
            "pointers": {
              "x": 1
            },
            "ok": [
              1
            ],
            "dim": [
              0
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "best",
                "value": 9,
                "tone": "hi"
              }
            ]
          },
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "1. best = first number"
              },
              {
                "label": "2. for each next number:",
                "sub": "if it's bigger, it becomes best",
                "tone": "hi"
              }
            ],
            "title": "your steps",
            "dir": "col"
          }
        ]
      },
      {
        "caption": "2 is not bigger, nor is 7. Keep 9. Step 2 just repeats.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              4,
              9,
              2,
              7
            ],
            "title": "numbers",
            "pointers": {
              "x": 3
            },
            "hi": [
              3
            ],
            "ok": [
              1
            ],
            "dim": [
              0,
              2
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "best",
                "value": 9
              }
            ]
          },
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "1. best = first number"
              },
              {
                "label": "2. for each next number:",
                "sub": "if it's bigger, it becomes best",
                "tone": "hi"
              }
            ],
            "title": "your steps",
            "dir": "col"
          }
        ]
      },
      {
        "caption": "No numbers left, so the answer is 9 (step 3). The steps you did by hand, written down, are the algorithm.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              4,
              9,
              2,
              7
            ],
            "title": "numbers",
            "ok": [
              1
            ]
          },
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "1. best = first number"
              },
              {
                "label": "2. for each next number:",
                "sub": "if it's bigger, it becomes best"
              },
              {
                "label": "3. answer = best",
                "tone": "ok"
              }
            ],
            "title": "your steps",
            "dir": "col"
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Answer",
            "lines": [
              "9"
            ]
          }
        ]
      },
      {
        "caption": "Turning the steps into code is now a translation job, one line per step.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "best = nums[0]            # step 1\nfor x in nums[1:]:        # step 2\n    if x > best:\n        best = x\nprint(best)               # step 3",
            "line": 2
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
      }
    ]
  },
  keyPoints: [
    "Before coding, write down the **input**, the **output**, and any **rules** (constraints).",
    "Solve 2–4 small examples **by hand**, including an edge case. Your hand method is the algorithm.",
    "Break the problem into sub-problems you already know.",
    "Get a correct solution first, then make it faster.",
  ],
  mistakes: [
    { title: "Typing before thinking", text: "Jumping into code without a plan leads to patching bugs forever. Five minutes on paper saves thirty in the editor." },
    { title: "Only testing the happy path", text: "Your code works for [4, 9, 2]. What about [], [5] or [-1, -1]? Edge cases are where most bugs hide." },
  ],
  template: {
    title: "the problem-solving checklist",
    code: `# 1. Understand: what goes in, what comes out?
# 2. Examples: solve 2-4 by hand (one edge case!)
# 3. Pattern: what did your hands do each time?
# 4. Code: write those steps
# 5. Test: run your examples, then the edge cases
# 6. Improve: can it do less work?
`,
  },
  quiz: [
    {
      question: "What's the best first step on a new problem?",
      options: ["Start typing code", "Search for the answer", "Work out the input, output and rules", "Optimise for speed"],
      answer: 2,
      explanation: "You can't solve a problem you haven't understood. Inputs, outputs and constraints come first.",
    },
    {
      question: "Why solve examples by hand?",
      options: ["It's required by the judge", "The steps you take by hand show you the algorithm", "It makes code run faster", "It replaces testing"],
      answer: 1,
      explanation: "Watching yourself solve small cases reveals the repeated steps, and those become your loop.",
    },
    {
      question: "What does this print?",
      code: `nums = [4, 9, 2, 7]
best = nums[0]
for x in nums:
    if x > best:
        best = x
print(best)
`,
      options: ["9", "4", "7", "22"],
      answer: 0,
      explanation: "It keeps the biggest value seen so far: the same steps as the hand-run above.",
    },
  ],
};

export default content;
