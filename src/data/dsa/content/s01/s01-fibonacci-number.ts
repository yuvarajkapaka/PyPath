import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-fibonacci-number",
  story: "Rabbits in a field: each month's count is the sum of the previous two months' counts.",
  task: [
    "The Fibonacci numbers are `F(0) = 0`, `F(1) = 1`, and `F(n) = F(n - 1) + F(n - 2)`.",
    "Given `n`, return `F(n)`.",
  ],
  examples: [
    { input: "n = 6", output: "8", why: "0, 1, 1, 2, 3, 5, 8: F(6) = 8." },
    { input: "n = 0", output: "0", why: "F(0) = 0." },
    { input: "n = 2", output: "1", why: "F(2) = F(1) + F(0) = 1." },
  ],
  constraints: ["0 ≤ n ≤ 90"],
  starter: `def fib(n: int) -> int:
    # Return the n-th Fibonacci number.
    pass
`,
  judge: {
    mode: "exact",
    fn: "fib",
    complexity: "O(n)",
    reference: `def fib(n: int) -> int:
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
`,
    tests: [
      { args: "6", visible: true, note: "example 1" },
      { args: "0", visible: true, note: "example 2" },
      { args: "2", visible: true, note: "example 3" },
      { args: "1", note: "F(1)" },
      { args: "10", note: "F(10) = 55" },
      { args: "20", note: "F(20)" },
      { args: "25", note: "the naive recursion makes about 250,000 calls here" },
      { args: "40", large: true, note: "the naive recursion makes about 330 million calls here" },
      { args: "90", large: true, note: "the largest input" },
    ],
  },
  hints: [
    "The definition is already recursive. But how many times does the naive version compute F(2)?",
    "Each number only needs the previous two. Walk forward from F(0), F(1), keeping two variables.",
    "a, b = 0, 1\nrepeat n times:\n    a, b = b, a + b\nreturn a",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Write the definition directly as recursion.", "Each call makes two more calls, and the same values are recomputed over and over: F(40) makes about 330 million calls."],
      code: `def fib(n: int) -> int:
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
`,
      time: "O(2ⁿ) (more precisely about 1.6ⁿ)",
      space: "O(n) for the stack",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["**Memoisation:** remember each answer the first time you compute it. `functools.cache` does it for you.", "Now each F(k) is computed once."],
      code: `from functools import cache

@cache
def fib(n: int) -> int:
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
`,
      time: "O(n)",
      space: "O(n) for the cache and stack",
      why: "From exponential to linear. This is your first taste of dynamic programming (Step 17).",
    },
    {
      name: "Optimal",
      idea: ["Build up from the bottom with two variables: no recursion, no cache."],
      code: `def fib(n: int) -> int:
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
`,
      time: "O(n)",
      space: "O(1)",
      why: "Linear time with constant memory.",
    },
  ],
  vizInput: "6",
};

export default content;
