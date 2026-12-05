import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-sum-of-first-n-numbers",
  story: "Young Gauss was told to add 1 to 100 as a punishment, and finished in seconds.",
  task: [
    "Given a non-negative integer `n`, return `1 + 2 + … + n` (0 when `n` is 0).",
    "Try it recursively first: the sum up to `n` is `n` plus the sum up to `n - 1`. Inputs stay small enough (at most 500 deep) for a recursive solution to work.",
  ],
  examples: [
    { input: "n = 5", output: "15", why: "1 + 2 + 3 + 4 + 5 = 15." },
    { input: "n = 0", output: "0", why: "Nothing to add." },
    { input: "n = 1", output: "1", why: "Just 1." },
  ],
  constraints: ["0 ≤ n ≤ 500"],
  starter: `def sum_first_n(n: int) -> int:
    # Return 1 + 2 + ... + n. Try recursion.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sum_first_n",
    complexity: "O(n)",
    reference: `def sum_first_n(n: int) -> int:
    return n * (n + 1) // 2
`,
    tests: [
      { args: "5", visible: true, note: "example 1" },
      { args: "0", visible: true, note: "example 2 – zero" },
      { args: "1", visible: true, note: "example 3" },
      { args: "2", note: "n = 2" },
      { args: "10", note: "n = 10" },
      { args: "100", note: "Gauss's 100" },
      { args: "499", note: "an odd n" },
      { args: "500", note: "the largest input (500 calls deep)" },
    ],
  },
  hints: [
    "What's the smallest version of the problem you know the answer to?",
    "Base case: `sum_first_n(0) = 0`. Recursive case: `n + sum_first_n(n - 1)`. Each call trusts the smaller call to be right.",
    "def sum_first_n(n):\n    if n == 0: return 0\n    return n + sum_first_n(n - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["**Functional recursion:** the answer for `n` is built from the answer for `n - 1`.", "The call stack grows `n` deep before anything is added up on the way back."],
      code: `def sum_first_n(n: int) -> int:
    if n == 0:
        return 0
    return n + sum_first_n(n - 1)
`,
      time: "O(n) calls",
      space: "O(n) for the call stack",
    },
    {
      name: "Better",
      idea: ["**Parameterised recursion:** carry the running total down as an argument, and return it when you hit the base case."],
      code: `def sum_first_n(n: int, total: int = 0) -> int:
    if n == 0:
        return total
    return sum_first_n(n - 1, total + n)
`,
      time: "O(n) calls",
      space: "O(n) for the call stack (Python doesn't optimise tail calls)",
      why: "The same work, written as 'pass the answer along'. You'll see both styles in later recursion problems.",
    },
    {
      name: "Optimal",
      idea: ["Pair the numbers from both ends: 1 + n, 2 + (n − 1), … each pair sums to n + 1, and there are n/2 pairs.", "So the total is `n * (n + 1) // 2`."],
      code: `def sum_first_n(n: int) -> int:
    return n * (n + 1) // 2
`,
      time: "O(1)",
      space: "O(1)",
      why: "A formula beats any loop or recursion. Still, practising the recursive version is the point of this section.",
    },
  ],
  vizInput: "4",
};

export default content;
