import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-flowchart-problem-solving",
  kind: "concept",
  story: { title: "the vending machine", text: ["A vending machine makes decisions all day: is there enough money? Is the item in stock? Does it need to give change? Each question leads down a different path, and every path ends with a clear result.", "Solving problems with flowcharts means mapping out those questions and paths, so nothing is left to chance."] },
  idea: [
    "Real problems combine three building blocks: **sequence** (do this, then that), **selection** (if/else) and **repetition** (loops). Any algorithm can be built from these three.",
    "Work a problem by drawing it: find the decisions (diamonds) and the repeated steps (an arrow looping back). Then check each path with an example.",
    "A loop in a flowchart is an arrow that goes back to an earlier diamond: *'is there another item? yes → process it → back to the question'*.",
  ],
  visual: {
    "kind": "scene",
    "title": "Sum the digits of 472 with a loop",
    "frames": [
      {
        "caption": "Start: n = 472, total = 0. Decision: is n > 0? Yes.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n, total = 472, 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\nprint(total)",
            "line": 2
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "n",
                "value": 472
              },
              {
                "name": "total",
                "value": 0
              }
            ]
          }
        ]
      },
      {
        "caption": "Add the last digit (472 % 10 = 2) to total, drop it from n with `//= 10`. Loop back.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n, total = 472, 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\nprint(total)",
            "line": 4
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "n",
                "value": 47,
                "tone": "hi"
              },
              {
                "name": "total",
                "value": 2,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "n > 0? Yes. Add 7, so total = 9. n becomes 4. Loop back.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n, total = 472, 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\nprint(total)",
            "line": 4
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
                "name": "total",
                "value": 9,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Add 4: total = 13, n = 0. n > 0? No, so exit the loop and print 13.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "n, total = 472, 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\nprint(total)",
            "line": 5
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "n",
                "value": 0
              },
              {
                "name": "total",
                "value": 13,
                "tone": "ok"
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Output",
            "lines": [
              "13"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Every algorithm is built from **sequence**, **selection** (if/else) and **repetition** (loops).",
    "A loop is an arrow back to a decision; it must eventually lead to an exit.",
    "Test each path of your flowchart with a small example.",
    "The `while condition:` loop in Python is exactly a diamond with an arrow looping back.",
  ],
  mistakes: [
    { title: "Loops with no way out", text: "If nothing inside the loop changes the condition, it runs forever. Something must move towards the exit, like `n //= 10`." },
    { title: "Forgetting the 'no' branch", text: "Each decision has two exits. Ask what happens on the other one too." },
  ],
  template: {
    title: "a decision inside a loop",
    code: `n = 472
total = 0
while n > 0:            # diamond: keep going?
    total += n % 10     # rectangle: action
    n //= 10            # move towards the exit
print(total)            # 13
`,
  },
  quiz: [
    {
      question: "Which three building blocks can express any algorithm?",
      options: ["Sequence, selection, repetition", "Lists, dicts, sets", "Input, output, storage", "Variables, functions, classes"],
      answer: 0,
      explanation: "Do things in order, choose between paths, and repeat: that's enough for any algorithm.",
    },
    {
      question: "What makes a loop end?",
      options: ["Nothing, loops always end", "Something inside it changes the condition until it becomes false", "The computer gets tired", "A print statement"],
      answer: 1,
      explanation: "Each pass must move towards the exit condition; otherwise the loop never stops.",
    },
    {
      question: "What does this print?",
      code: `n = 305
total = 0
while n > 0:
    total += n % 10
    n //= 10
print(total)
`,
      options: ["8", "35", "305", "5"],
      answer: 0,
      explanation: "5 + 0 + 3 = 8.",
    },
  ],
};

export default content;
