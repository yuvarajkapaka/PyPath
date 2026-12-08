import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-recursion-theory",
  kind: "concept",
  story: { title: "the queue for a concert", text: ["You're in a long queue and want to know your position. You can't see the front, so you ask the person ahead: 'What's your position?' They ask the person ahead of them, and so on, until the person at the very front says '1'. The answers come back down the line: 2, 3, 4… until you hear yours.", "That's recursion: a problem solved by handing a **smaller version of itself** to someone else, until it's small enough to answer directly."] },
  idea: [
    "A recursive function **calls itself** on a smaller input. Every recursive function needs two parts: a **base case** that answers directly (the person at the front), and a **recursive case** that shrinks the problem and builds on the smaller answer.",
    "Each call waits on the **call stack** until the call it made returns. If there's no base case (or the input never shrinks), the stack grows until Python stops it with a `RecursionError` (by default about 1000 calls deep).",
    "To write one, trust the smaller call. Assume `f(n - 1)` already works, and ask how to get `f(n)` from it. This 'leap of faith' is the key skill for trees, backtracking and dynamic programming later.",
  ],
  visual: {
    "kind": "scene",
    "title": "The call stack for factorial(3)",
    "frames": [
      {
        "caption": "factorial(3) needs factorial(2), so it waits on the stack.",
        "panels": [
          {
            "kind": "stack",
            "id": "s",
            "title": "Call stack",
            "items": [
              {
                "label": "f(2)",
                "detail": "n = 2"
              },
              {
                "label": "f(3)",
                "detail": "waiting: 3 × ?",
                "tone": "none"
              }
            ]
          }
        ]
      },
      {
        "caption": "The stack grows: f(3) → f(2) → f(1). f(1) is the base case: it returns 1.",
        "panels": [
          {
            "kind": "stack",
            "id": "s",
            "title": "Call stack",
            "items": [
              {
                "label": "f(1)",
                "detail": "base case → 1",
                "tone": "ok"
              },
              {
                "label": "f(2)",
                "detail": "waiting: 2 × ?",
                "tone": "none"
              },
              {
                "label": "f(3)",
                "detail": "waiting: 3 × ?",
                "tone": "none"
              }
            ]
          }
        ]
      },
      {
        "caption": "f(1) is popped. f(2) gets its answer: 2 × 1 = 2, and returns it.",
        "panels": [
          {
            "kind": "stack",
            "id": "s",
            "title": "Call stack",
            "items": [
              {
                "label": "f(2)",
                "detail": "2 × 1 = 2",
                "tone": "ok"
              },
              {
                "label": "f(3)",
                "detail": "waiting: 3 × ?",
                "tone": "none"
              }
            ]
          }
        ]
      },
      {
        "caption": "f(3) = 3 × 2 = 6. The stack is empty again.",
        "panels": [
          {
            "kind": "stack",
            "id": "s",
            "title": "Call stack",
            "items": [
              {
                "label": "f(3)",
                "detail": "3 × 2 = 6",
                "tone": "ok"
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Result",
            "lines": [
              "6"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Every recursive function needs a **base case** and a **recursive case** that moves towards it.",
    "Calls pile up on the **call stack**; each one resumes when the call below it returns.",
    "Python stops at about 1000 nested calls (RecursionError), so recursion depth matters.",
    "Trust the smaller call: assume `f(n - 1)` is right, and build `f(n)` from it.",
  ],
  mistakes: [
    { title: "Missing or unreachable base case", text: "`f(n)` calling `f(n - 1)` with a base case of `n == 0` never stops for a negative n. Make sure every input reaches a base case." },
    { title: "Forgetting to return", text: "Writing `f(n - 1)` instead of `return n * f(n - 1)` computes the answer and throws it away. The caller gets `None`." },
  ],
  template: {
    title: "the recursion skeleton",
    code: `def solve(problem):
    if problem is small enough:        # base case
        return the direct answer
    smaller = shrink(problem)          # make progress
    sub_answer = solve(smaller)        # trust it
    return combine(problem, sub_answer)
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `def count_down(n):
    if n == 0:
        return "go"
    return str(n) + " " + count_down(n - 1)

print(count_down(3))
`,
      options: ["3 2 1 go", "go 1 2 3", "3 2 1 0", "1 2 3 go"],
      answer: 0,
      explanation: "Each call adds its number in front of the smaller call's answer, until the base case returns \"go\".",
    },
    {
      question: "What happens if a recursive function has no base case?",
      options: ["It returns None", "It keeps calling itself until Python raises RecursionError", "It runs once", "Python adds one automatically"],
      answer: 1,
      explanation: "Without a stopping point, the call stack grows until Python's limit (about 1000) is hit.",
    },
    {
      question: "What does this print?",
      code: `def f(n):
    if n <= 1:
        return 1
    return n * f(n - 1)

print(f(5))
`,
      options: ["120", "15", "5", "24"],
      answer: 0,
      explanation: "5 × 4 × 3 × 2 × 1 = 120.",
    },
  ],
};

export default content;
