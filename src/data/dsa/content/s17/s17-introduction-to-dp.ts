import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s17-introduction-to-dp",
  kind: "concept",
  story: { title: "the notebook that saves you from repeating yourself", text: ["Ask a child 'what's 1+1+1+1+1?' and they count: 5. Add '+1' and they answer 6 instantly. They didn't recount; they remembered the last answer.", "**Dynamic programming** is exactly that: break a problem into smaller versions of itself, solve each one **once**, write the answer down, and build bigger answers from smaller ones."] },
  idea: [
    "DP fits when a problem has **overlapping subproblems** (the same smaller question comes up again and again) and **optimal substructure** (the best answer is built from best answers to smaller questions).",
    "Start by writing a **recursion**: describe the answer for state `i` using answers for smaller states. Fibonacci: `f(n) = f(n − 1) + f(n − 2)`. That recursion is correct but exponential, because it recomputes the same states.",
    "**Memoisation (top-down):** keep the recursion, but store each state's answer in a dictionary or array the first time it's computed.",
    "**Tabulation (bottom-up):** fill an array from the smallest states upwards with a loop: no recursion, so no recursion limit.",
    "**Space optimisation:** if state `i` only needs the last one or two states, keep just those in variables instead of a whole array.",
  ],
  visual: {
    "kind": "scene",
    "title": "Fibonacci: from repeated calls to a table",
    "frames": [
      {
        "caption": "Plain recursion for f(5) makes 15 calls: the same subproblems again and again (red).",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              "f5",
              "f4",
              "f3",
              "f3",
              "f2",
              "f2",
              "f1",
              "f2",
              "f1",
              "f1",
              "f0",
              "f1",
              "f0"
            ],
            "title": "calls made by f(5)",
            "bad": [
              3,
              5,
              7
            ]
          }
        ]
      },
      {
        "caption": "Bottom-up DP fills a table instead. Base cases: f(0) = 0, f(1) = 1.",
        "panels": [
          {
            "kind": "row",
            "id": "r",
            "cells": [
              0,
              1,
              "?",
              "?",
              "?",
              "?"
            ],
            "title": "dp",
            "ok": [
              0,
              1
            ]
          }
        ]
      },
      {
        "caption": "f(2) = f(1) + f(0) = 1. Each new value only needs the two before it.",
        "panels": [
          {
            "kind": "row",
            "id": "r",
            "cells": [
              0,
              1,
              1,
              "?",
              "?",
              "?"
            ],
            "title": "dp",
            "hi": [
              2
            ],
            "ok": [
              0,
              1
            ],
            "pointers": {
              "i": 2
            }
          }
        ]
      },
      {
        "caption": "f(3) = 2, f(4) = 3.",
        "panels": [
          {
            "kind": "row",
            "id": "r",
            "cells": [
              0,
              1,
              1,
              2,
              3,
              "?"
            ],
            "title": "dp",
            "hi": [
              4
            ],
            "pointers": {
              "i": 4
            }
          }
        ]
      },
      {
        "caption": "f(5) = 5 after 4 additions: each subproblem solved exactly once. Only the last two values are ever needed, so O(1) space works too.",
        "panels": [
          {
            "kind": "row",
            "id": "r",
            "cells": [
              0,
              1,
              1,
              2,
              3,
              5
            ],
            "title": "dp",
            "ok": [
              5
            ],
            "dim": [
              0,
              1,
              2
            ],
            "pointers": {
              "i": 5
            }
          }
        ]
      }
    ]
  },
  keyPoints: [
    "DP = recursion + remembering answers.",
    "Define the state (what does dp[i] mean?), the transition and the base cases.",
    "Memoisation: top-down, easy to write from the recursion.",
    "Tabulation: bottom-up loop; no recursion limit.",
    "Keep only the states you still need to save space.",
  ],
  mistakes: [
    { title: "A vague state", text: "Write down in words what `dp[i]` means before coding. Most DP bugs come from an unclear definition." },
    { title: "Deep recursion in Python", text: "Memoised recursion still recurses: around 1000 nested calls is Python's default limit. Switch to tabulation for long inputs." },
    { title: "Wrong order of filling", text: "In tabulation, every state must be computed before the states that depend on it." },
  ],
  template: {
    title: "the three stages on Fibonacci",
    code: `def fib_memo(n, memo={}):
    if n <= 1:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

def fib_table(n):
    dp = [0, 1] + [0] * max(0, n - 1)
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

def fib_vars(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
`,
    note: "All three are O(n) time; the last uses O(1) space.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `dp = [1, 1]
for i in range(2, 6):
    dp.append(dp[i - 1] + dp[i - 2])
print(dp[5], len(dp))
`,
      options: ["8 6", "5 6", "8 5", "13 6"],
      answer: 0,
      explanation: "dp = [1, 1, 2, 3, 5, 8].",
    },
    {
      question: "Which property makes memoisation worthwhile?",
      options: ["Overlapping subproblems", "A sorted input", "No base case", "Unique answers"],
      answer: 0,
      explanation: "If the same states repeat, storing them avoids recomputation.",
    },
    {
      question: "Why prefer tabulation for n = 100,000 in Python?",
      options: ["It avoids the recursion limit", "It is always asymptotically faster", "Memoisation gives wrong answers", "Tabulation needs no base cases"],
      answer: 0,
      explanation: "Both are O(n), but memoised recursion would nest 100,000 calls.",
    },
  ],
};

export default content;
