import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-factorial-of-a-given-number-basic-recursion",
  story: "Russian dolls: to open the doll of size n, you first open the doll of size n − 1 inside it.",
  task: [
    "Given a non-negative integer `n`, return `n!` using recursion: `n! = n × (n − 1)!` and `0! = 1`.",
    "Inputs stay small enough (at most 500 deep) for a recursive solution to work.",
  ],
  examples: [
    { input: "n = 4", output: "24", why: "4 × 3 × 2 × 1 = 24." },
    { input: "n = 0", output: "1", why: "The base case: 0! = 1." },
    { input: "n = 1", output: "1", why: "1! = 1." },
  ],
  constraints: ["0 ≤ n ≤ 500"],
  starter: `def factorial(n: int) -> int:
    # Return n! recursively: n * factorial(n - 1), with 0! = 1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "factorial",
    complexity: "O(n)",
    reference: `def factorial(n: int) -> int:
    if n <= 1:
        return 1
    return n * factorial(n - 1)
`,
    tests: [
      { args: "4", visible: true, note: "example 1" },
      { args: "0", visible: true, note: "example 2 – base case" },
      { args: "1", visible: true, note: "example 3" },
      { args: "2", note: "n = 2" },
      { args: "6", note: "n = 6" },
      { args: "12", note: "n = 12" },
      { args: "25", note: "a 26-digit answer" },
      { args: "500", note: "the largest input (500 calls deep)" },
    ],
  },
  hints: [
    "Write the answer for 4 using the answer for 3.",
    "Base case: `n <= 1` returns 1. Otherwise return `n * factorial(n - 1)`.",
    "def factorial(n):\n    if n <= 1: return 1\n    return n * factorial(n - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["A loop with a running product. Correct, but it skips the point of this section: thinking recursively."],
      code: `def factorial(n: int) -> int:
    result = 1
    for k in range(2, n + 1):
        result *= k
    return result
`,
      time: "O(n)",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["**Functional recursion.** Trust `factorial(n - 1)` to be right, and multiply by `n`.", "Each call waits on the stack until the base case returns 1; then the products are filled in on the way back up."],
      code: `def factorial(n: int) -> int:
    if n <= 1:
        return 1
    return n * factorial(n - 1)
`,
      time: "O(n) calls",
      space: "O(n) for the call stack",
      why: "It mirrors the maths definition exactly. In production Python, use the loop or `math.factorial` to avoid deep stacks.",
    },
  ],
  vizInput: "4",
};

export default content;
