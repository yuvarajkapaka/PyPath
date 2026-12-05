import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-climbing-stairs",
  story: "A staircase of n steps. With each stride you climb one or two steps. In how many different ways can you reach the top?",
  task: [
    "Return the number of distinct ways to climb `n` steps, taking 1 or 2 steps at a time.",
  ],
  examples: [
    { input: "n = 2", output: "2", why: "1+1 or 2: 2 ways." },
    { input: "n = 3", output: "3", why: "1+1+1, 1+2, 2+1: 3 ways." },
    { input: "n = 1", output: "1", why: "1 way." },
  ],
  constraints: ["1 ≤ n ≤ 45"],
  starter: `def climb_stairs(n: int) -> int:
    # Return the number of ways to climb n steps.
    pass
`,
  judge: {
    mode: "exact",
    fn: "climb_stairs",
    complexity: "O(n)",
    reference: `def climb_stairs(n: int) -> int:
    prev, cur = 1, 1  # ways to reach step i - 1 and step i
    for _ in range(n - 1):
        prev, cur = cur, prev + cur
    return cur
`,
    tests: [
      { args: "2", visible: true, note: "example 1" },
      { args: "3", visible: true, note: "example 2" },
      { args: "1", visible: true, note: "example 3" },
      { args: "4", note: "n = 4" },
      { args: "5", note: "n = 5" },
      { args: "10", note: "n = 10" },
      { args: "20", note: "n = 20" },
      { args: "38", large: true, note: "n = 38" },
      { args: "45", large: true, note: "n = 45, the largest" },
    ],
  },
  hints: [
    "The last stride onto step n came from step n − 1 or from step n − 2.",
    "So ways(n) = ways(n − 1) + ways(n − 2), with ways(0) = ways(1) = 1. It's Fibonacci. Compute it bottom-up.",
    "prev, cur = 1, 1\nrepeat n - 1 times: prev, cur = cur, prev + cur\nreturn cur",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursion straight from the formula."],
      code: `def climb_stairs(n: int) -> int:
    if n <= 1:
        return 1
    return climb_stairs(n - 1) + climb_stairs(n - 2)
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["The same recursion with a memo."],
      code: `def climb_stairs(n: int) -> int:
    memo = {0: 1, 1: 1}

    def ways(i: int) -> int:
        if i not in memo:
            memo[i] = ways(i - 1) + ways(i - 2)
        return memo[i]

    return ways(n)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Each state is computed once.",
    },
    {
      name: "Optimal",
      idea: ["**Bottom-up with two variables.**"],
      code: `def climb_stairs(n: int) -> int:
    prev, cur = 1, 1  # ways to reach step i - 1 and step i
    for _ in range(n - 1):
        prev, cur = cur, prev + cur
    return cur
`,
      time: "O(n)",
      space: "O(1)",
      why: "Only the last two answers are ever needed.",
    },
  ],
  vizInput: "5",
};

export default content;
