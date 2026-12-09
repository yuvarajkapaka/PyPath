import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-programming-languages-and-choosing-a-path",
  kind: "concept",
  story: { title: "choosing a vehicle", text: ["A bicycle, a car and a truck all get you places. The bike is simple, the car is comfortable, and the truck carries the heaviest loads. A good driver can switch between them, because the roads and traffic rules are the same.", "Languages are vehicles; algorithms are the roads. This track uses Python, and everything you learn carries over to C++ or Java."] },
  idea: [
    "Python is great for learning DSA: short, readable code lets you focus on the **idea** instead of the syntax. Built-ins like `dict`, `heapq`, `deque` and `bisect` cover the standard data structures.",
    "C++ and Java run faster, so contest problems sometimes have tight time limits for Python. The time limits here are set so the **right complexity** passes in Python. A good algorithm matters far more than the language.",
    "Pick one language and stay with it for this whole track. Switching mid-way costs more than any language's quirks.",
  ],
  visual: {
    "kind": "scene",
    "title": "The same idea in three languages",
    "frames": [
      {
        "caption": "The idea comes first, in plain words: keep the largest value seen so far.",
        "panels": [
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "best = first item"
              },
              {
                "label": "look at each item"
              },
              {
                "label": "bigger? it's the new best"
              }
            ],
            "title": "the idea"
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              3,
              8,
              5
            ],
            "title": "nums",
            "ok": [
              1
            ]
          }
        ]
      },
      {
        "caption": "Python: short and readable. Great for learning DSA and for interviews.",
        "panels": [
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "best = first item"
              },
              {
                "label": "look at each item"
              },
              {
                "label": "bigger? it's the new best"
              }
            ],
            "title": "the idea"
          },
          {
            "kind": "code",
            "id": "c",
            "code": "best = nums[0]\nfor x in nums:\n    best = max(best, x)"
          }
        ]
      },
      {
        "caption": "C++: the same three steps, plus types and semicolons. Very fast, popular in contests.",
        "panels": [
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "best = first item"
              },
              {
                "label": "look at each item"
              },
              {
                "label": "bigger? it's the new best"
              }
            ],
            "title": "the idea"
          },
          {
            "kind": "code",
            "id": "c",
            "code": "int best = nums[0];\nfor (int x : nums)\n    best = max(best, x);"
          }
        ]
      },
      {
        "caption": "Java: almost the same as C++, with `Math.max`. Common in interviews and big companies.",
        "panels": [
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "best = first item"
              },
              {
                "label": "look at each item"
              },
              {
                "label": "bigger? it's the new best"
              }
            ],
            "title": "the idea"
          },
          {
            "kind": "code",
            "id": "c",
            "code": "int best = nums[0];\nfor (int x : nums)\n    best = Math.max(best, x);"
          }
        ]
      },
      {
        "caption": "Same idea, different spelling. Pick one language, learn it well, and the algorithms carry over.",
        "panels": [
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "Python",
                "v": "least typing, slower to run",
                "tone": "ok"
              },
              {
                "k": "C++",
                "v": "fastest, most to type"
              },
              {
                "k": "Java",
                "v": "fast, strict types"
              }
            ],
            "title": "trade-offs",
            "head": [
              "language",
              "in short"
            ]
          },
          {
            "kind": "note",
            "id": "n",
            "text": "The algorithm decides the big-O; the language only changes the constant.",
            "tone": "ok"
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Algorithms and data structures are the same in every language. Only the syntax changes.",
    "Python's built-ins (`dict`, `set`, `heapq`, `deque`, `bisect`) cover most DSA needs.",
    "Complexity beats language speed: O(n log n) in Python beats O(n²) in C++ on big inputs.",
    "Stick with one language for this whole track.",
  ],
  mistakes: [
    { title: "Language-hopping", text: "Switching languages every few weeks means relearning syntax instead of learning algorithms." },
    { title: "Blaming Python for a time-limit error", text: "When a solution here is too slow, the fix is almost always a better algorithm, not a faster language." },
  ],
  template: {
    title: "Python's DSA toolbox",
    code: `from collections import deque, Counter, defaultdict
import heapq, bisect

seen = set()              # fast membership
counts = Counter("banana")  # frequencies
q = deque([1, 2])         # queue
heap = [5, 1, 3]; heapq.heapify(heap)  # priority queue
i = bisect.bisect_left([1, 3, 5], 4)   # binary search
`,
    note: "Python for DSA (the bridge level on the Python map) covers each of these in detail.",
  },
  quiz: [
    {
      question: "What stays the same when you switch from Python to Java?",
      options: ["The syntax", "The algorithms and data structures", "The standard library names", "Nothing"],
      answer: 1,
      explanation: "A hash map is a hash map in every language. Only how you spell it changes.",
    },
    {
      question: "Your Python solution times out on a big test. What's the most likely fix?",
      options: ["Rewrite it in C++", "Use a better algorithm with lower complexity", "Add more print statements", "Run it again"],
      answer: 1,
      explanation: "The limits here are set so the expected complexity passes in Python.",
    },
    {
      question: "What does this print?",
      code: `from collections import Counter
c = Counter("banana")
print(c["a"], c["n"])
`,
      options: ["3 2", "2 3", "1 1", "6 0"],
      answer: 0,
      explanation: "banana has three a's and two n's. Counter counts them in one line.",
    },
  ],
};

export default content;
