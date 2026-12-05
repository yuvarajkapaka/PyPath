import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-celebrity-problem",
  story: "At a party, a celebrity is someone everybody knows but who knows nobody. Is there one?",
  task: [
    "`M[i][j] == 1` means person i knows person j (`M[i][i]` is 0). A **celebrity** is known by everyone else and knows no one. Return the celebrity's index, or `-1` if there is none.",
  ],
  examples: [
    { input: "M = [[0, 1, 0], [0, 0, 0], [0, 1, 0]]", output: "1", why: "Everyone knows 1, and 1 knows nobody." },
    { input: "M = [[0, 1], [1, 0]]", output: "-1", why: "No celebrity: -1." },
    { input: "M = [[0]]", output: "0", why: "One person: 0." },
  ],
  constraints: ["1 ≤ n ≤ 1000"],
  starter: `def find_celebrity(M: list[list[int]]) -> int:
    # Return the celebrity's index or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_celebrity",
    complexity: "O(n)",
    reference: `def find_celebrity(M: list[list[int]]) -> int:
    top, bottom = 0, len(M) - 1
    while top < bottom:
        if M[top][bottom]:
            top += 1  # top knows someone, so top isn't the celebrity
        else:
            bottom -= 1  # top does not know bottom, so bottom is not the celebrity
    c = top
    for i in range(len(M)):
        if i != c and (M[c][i] or not M[i][c]):
            return -1
    return c
`,
    tests: [
      { args: "[[0, 1, 0], [0, 0, 0], [0, 1, 0]]", visible: true, note: "example 1" },
      { args: "[[0, 1], [1, 0]]", visible: true, note: "example 2 – none" },
      { args: "[[0]]", visible: true, note: "example 3" },
      { args: "[[0, 0], [0, 0]]", note: "nobody knows anybody" },
      { args: "[[0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0], [0, 0, 1, 0]]", note: "celebrity 2" },
      { args: "[[0, 1, 1], [0, 0, 1], [0, 1, 0]]", note: "the candidate knows someone" },
      { args: "[[0, 1, 0], [0, 0, 0], [0, 0, 0]]", note: "not known by everyone" },
      { gen: "n = 1000\nc = random.randrange(n)\nM = [[random.randint(0, 1) if i != j else 0 for j in range(n)] for i in range(n)]\nfor i in range(n):\n    M[i][c] = int(i != c)\n    M[c][i] = 0\nargs = (M,)", large: true, note: "1000 people with a celebrity" },
      { gen: "n = 1000\nargs = ([[random.randint(0, 1) if i != j else 0 for j in range(n)] for i in range(n)],)", large: true, note: "1000 people, random" },
    ],
  },
  hints: [
    "Checking each person against everyone is O(n²). One question 'does A know B?' rules somebody out: who?",
    "If A knows B, A isn't the celebrity. If A doesn't know B, B isn't. Use two pointers from both ends to eliminate one person per question, then verify the last candidate.",
    "top, bottom = 0, n - 1\nwhile top < bottom:\n    if M[top][bottom]: top += 1 else: bottom -= 1\ncheck candidate top against everyone",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count, for every person, how many people they know and how many know them."],
      code: `def find_celebrity(M: list[list[int]]) -> int:
    n = len(M)
    for c in range(n):
        if all(M[c][j] == 0 for j in range(n)) and all(M[i][c] == 1 for i in range(n) if i != c):
            return c
    return -1
`,
      time: "O(n²)",
      space: "O(1)",
      why: "Reads the whole matrix.",
    },
    {
      name: "Better",
      idea: ["Use a stack: push everyone, pop two at a time and push back whoever might still be the celebrity, then verify the last one."],
      code: `def find_celebrity(M: list[list[int]]) -> int:
    stack = list(range(len(M)))
    while len(stack) > 1:
        a, b = stack.pop(), stack.pop()
        stack.append(b if M[a][b] else a)
    c = stack[0]
    for i in range(len(M)):
        if i != c and (M[c][i] or not M[i][c]):
            return -1
    return c
`,
      time: "O(n)",
      space: "O(n)",
      why: "Same elimination idea, with a stack.",
    },
    {
      name: "Optimal",
      idea: ["**Two-pointer elimination.** Every comparison removes one person, so n − 1 questions leave one candidate; 2(n − 1) more confirm or reject them."],
      code: `def find_celebrity(M: list[list[int]]) -> int:
    top, bottom = 0, len(M) - 1
    while top < bottom:
        if M[top][bottom]:
            top += 1  # top knows someone, so top isn't the celebrity
        else:
            bottom -= 1  # top does not know bottom, so bottom is not the celebrity
    c = top
    for i in range(len(M)):
        if i != c and (M[c][i] or not M[i][c]):
            return -1
    return c
`,
      time: "O(n)",
      space: "O(1)",
      why: "Only about 3n matrix reads.",
    },
  ],
  vizInput: "[[0, 1, 0], [0, 0, 0], [0, 1, 0]]",
};

export default content;
