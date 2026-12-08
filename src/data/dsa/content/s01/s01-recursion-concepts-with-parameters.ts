import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-recursion-concepts-with-parameters",
  kind: "concept",
  story: { title: "a relay race with a baton", text: ["In a relay, each runner takes the baton, runs their leg, and passes it on. The last runner crosses the line holding the result of everyone's work.", "**Parameterised recursion** works like that: each call carries the answer-so-far in a parameter, and the base case returns it. **Functional recursion** is the concert queue: each call waits for the smaller answer and builds on it on the way back."] },
  idea: [
    "**Parameterised** (carry the answer down): `total(i, acc)` adds `i` to `acc` and passes it on. When `i` reaches 0, return `acc`. All the work happens on the way down.",
    "**Functional** (build the answer up): `total(n)` returns `n + total(n - 1)`. All the work happens on the way back up, as calls return.",
    "Extra parameters like `i`, `left`/`right` or `acc` are how you recurse over lists and strings without slicing them (slices copy, costing O(n) per call).",
  ],
  visual: {
    "kind": "scene",
    "title": "Parameterised: sum 1..3 with an accumulator",
    "frames": [
      {
        "caption": "Call total(3, 0). The running sum travels **down** in the `acc` parameter.",
        "panels": [
          {
            "kind": "stack",
            "id": "s",
            "title": "Call stack",
            "items": [
              {
                "label": "total(3, 0)",
                "detail": "i = 3, acc = 0"
              }
            ]
          }
        ]
      },
      {
        "caption": "Add 3 to acc and pass it on: total(2, 3).",
        "panels": [
          {
            "kind": "stack",
            "id": "s",
            "title": "Call stack",
            "items": [
              {
                "label": "total(2, 3)",
                "detail": "i = 2, acc = 3"
              },
              {
                "label": "total(3, 0)",
                "tone": "none"
              }
            ]
          }
        ]
      },
      {
        "caption": "total(1, 5).",
        "panels": [
          {
            "kind": "stack",
            "id": "s",
            "title": "Call stack",
            "items": [
              {
                "label": "total(1, 5)",
                "detail": "i = 1, acc = 5"
              },
              {
                "label": "total(2, 3)",
                "tone": "none"
              },
              {
                "label": "total(3, 0)",
                "tone": "none"
              }
            ]
          }
        ]
      },
      {
        "caption": "Base case i == 0: return acc = 6. The answer was carried down; the callers just pass it back up.",
        "panels": [
          {
            "kind": "stack",
            "id": "s",
            "title": "Call stack",
            "items": [
              {
                "label": "total(0, 6)",
                "detail": "base case → 6",
                "tone": "ok"
              },
              {
                "label": "total(1, 5)",
                "tone": "none"
              },
              {
                "label": "total(2, 3)",
                "tone": "none"
              },
              {
                "label": "total(3, 0)",
                "tone": "none"
              }
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "**Parameterised** recursion passes the running answer down; the base case returns it.",
    "**Functional** recursion returns a value; each caller combines it with its own piece.",
    "Recurse on an **index** (`i + 1`) or **bounds** (`left + 1, right - 1`) instead of slicing.",
    "Default arguments (`def f(nums, i=0)`) keep the outside call simple.",
  ],
  mistakes: [
    { title: "Mutable default arguments", text: "`def f(x, acc=[])` shares one list between every call to `f`. Use `acc=None` and create the list inside." },
    { title: "Slicing in every call", text: "`f(nums[1:])` copies the rest of the list each time: O(n²) total. Pass an index instead." },
  ],
  template: {
    title: "both styles",
    code: `# Parameterised: carry the answer
def total_param(i: int, acc: int = 0) -> int:
    if i == 0:
        return acc
    return total_param(i - 1, acc + i)

# Functional: build the answer on return
def total_func(i: int) -> int:
    if i == 0:
        return 0
    return i + total_func(i - 1)

# Index instead of slicing
def list_sum(nums, i=0):
    if i == len(nums):
        return 0
    return nums[i] + list_sum(nums, i + 1)
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `def f(i, acc=""):
    if i == 0:
        return acc
    return f(i - 1, acc + str(i))

print(f(4))
`,
      options: ["4321", "1234", "10", "0"],
      answer: 0,
      explanation: "Each call appends its i to the accumulator on the way down: \"4\", \"43\", \"432\", \"4321\".",
    },
    {
      question: "What does this print?",
      code: `def g(i):
    if i == 0:
        return ""
    return g(i - 1) + str(i)

print(g(4))
`,
      options: ["1234", "4321", "10", "4"],
      answer: 0,
      explanation: "Functional style: the smaller answer comes first, and each call adds its digit on the way back up.",
    },
    {
      question: "Why pass an index `i` instead of calling f(nums[1:])?",
      options: ["Slicing copies the list every call, making it O(n²)", "Indexes are required in Python", "Slices don't work on lists", "It uses more memory"],
      answer: 0,
      explanation: "Each slice is a new list. Moving an index costs nothing.",
    },
  ],
};

export default content;
