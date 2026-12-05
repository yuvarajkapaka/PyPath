import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-factorial-of-a-given-number",
  story: "How many ways can n runners finish a race? The first place has n choices, the next n − 1, and so on.",
  task: [
    "Given a non-negative integer `n`, return `n!` (n factorial): the product `1 × 2 × … × n`.",
    "By definition `0! = 1`.",
  ],
  examples: [
    { input: "n = 5", output: "120", why: "1 × 2 × 3 × 4 × 5 = 120." },
    { input: "n = 0", output: "1", why: "The empty product is 1." },
    { input: "n = 1", output: "1", why: "Just 1." },
  ],
  constraints: ["0 ≤ n ≤ 500"],
  starter: `def factorial(n: int) -> int:
    # Return 1 * 2 * ... * n (and 1 when n is 0).
    pass
`,
  judge: {
    mode: "exact",
    fn: "factorial",
    complexity: "O(n)",
    reference: `def factorial(n: int) -> int:
    result = 1
    for k in range(2, n + 1):
        result *= k
    return result
`,
    tests: [
      { args: "5", visible: true, note: "example 1" },
      { args: "0", visible: true, note: "example 2 – zero" },
      { args: "1", visible: true, note: "example 3" },
      { args: "2", note: "n = 2" },
      { args: "10", note: "n = 10" },
      { args: "20", note: "the biggest that fits in 64 bits" },
      { args: "21", note: "too big for 64 bits (Python ints don't mind)" },
      { args: "100", note: "a 158-digit answer" },
      { args: "500", note: "the largest input" },
    ],
  },
  hints: [
    "Start from 1 and multiply in each number up to n.",
    "Keep a running product. `range(2, n + 1)` covers every factor that matters.",
    "result = 1\nfor k in 2..n:\n    result *= k\nreturn result",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursion straight from the definition: `n! = n × (n − 1)!`, with `0! = 1`.", "It works, but each call waits on the stack, so a big `n` uses n stack frames."],
      code: `def factorial(n: int) -> int:
    if n <= 1:
        return 1
    return n * factorial(n - 1)
`,
      time: "O(n) multiplications",
      space: "O(n) for the call stack",
    },
    {
      name: "Optimal",
      idea: ["A loop with a running product. (In real code, `math.factorial(n)` does this for you.)"],
      code: `def factorial(n: int) -> int:
    result = 1
    for k in range(2, n + 1):
        result *= k
    return result
`,
      time: "O(n) multiplications",
      space: "O(1) extra (the answer itself grows)",
      why: "Same work without the call stack, so there's no recursion limit to worry about.",
    },
  ],
  vizInput: "5",
};

export default content;
