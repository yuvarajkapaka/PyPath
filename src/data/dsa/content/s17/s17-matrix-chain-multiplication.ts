import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-matrix-chain-multiplication",
  story: "A graphics engine multiplies a chain of matrices. The result is the same whatever the bracketing, but the work isn't: choose the cheapest order.",
  task: [
    "Matrix i (for i = 1 … n) has size `dims[i − 1] × dims[i]`. Multiplying a p × q matrix by a q × r one costs p · q · r. Return the minimum total cost to multiply the whole chain.",
  ],
  examples: [
    { input: "dims = [10, 20, 30, 40, 50]", output: "38000", why: "((AB)C)D costs 6000 + 12000 + 20000 = 38000." },
    { input: "dims = [10, 20, 30]", output: "6000", why: "One product: 6000." },
    { input: "dims = [40, 20, 30, 10, 30]", output: "26000", why: "4 matrices: 26000." },
  ],
  constraints: ["2 ≤ len(dims) ≤ 101", "1 ≤ dims[i] ≤ 500"],
  starter: `def matrix_chain_order(dims: list[int]) -> int:
    # Return the cheapest cost to multiply the chain.
    pass
`,
  judge: {
    mode: "exact",
    fn: "matrix_chain_order",
    complexity: "O(n³)",
    reference: `def matrix_chain_order(dims: list[int]) -> int:
    n = len(dims) - 1
    cost = [[0] * (n + 1) for _ in range(n + 1)]  # cost[i][j]: cheapest way to multiply matrices i..j
    for length in range(2, n + 1):
        for i in range(1, n - length + 2):
            j = i + length - 1
            cost[i][j] = min(cost[i][k] + cost[k + 1][j] + dims[i - 1] * dims[k] * dims[j] for k in range(i, j))  # last split after k
    return cost[1][n]
`,
    tests: [
      { args: "[10, 20, 30, 40, 50]", visible: true, note: "example 1" },
      { args: "[10, 20, 30]", visible: true, note: "example 2" },
      { args: "[40, 20, 30, 10, 30]", visible: true, note: "example 3" },
      { args: "[5, 5]", note: "a single matrix" },
      { args: "[1, 2, 3, 4, 3]", note: "small sizes" },
      { args: "[10, 30, 5, 60]", note: "the bracketing matters" },
      { args: "[3, 3, 3, 3, 3, 3]", note: "all square" },
      { gen: "args = ([random.randint(1, 500) for _ in range(101)],)", large: true, note: "100 matrices" },
      { gen: "args = ([random.randint(1, 500) for _ in range(18)],)", large: true, note: "17 matrices (too many bracketings)" },
    ],
  },
  hints: [
    "Think about the **last** multiplication: it joins the product of matrices i..k with the product of k+1..j.",
    "`cost[i][j] = min over k of cost[i][k] + cost[k + 1][j] + dims[i − 1] · dims[k] · dims[j]`. Fill by increasing chain length, so the smaller intervals are ready.",
    "for length 2..n: for i: j = i + length - 1\n    cost[i][j] = min(cost[i][k] + cost[k+1][j] + d[i-1]*d[k]*d[j] for k in i..j-1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every bracketing recursively."],
      code: `def matrix_chain_order(dims: list[int]) -> int:
    def best(i: int, j: int) -> int:
        if i == j:
            return 0
        return min(best(i, k) + best(k + 1, j) + dims[i - 1] * dims[k] * dims[j] for k in range(i, j))

    return best(1, len(dims) - 1)
`,
      time: "exponential (Catalan numbers)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Interval DP by increasing length.** There are O(n²) intervals and O(n) split points each."],
      code: `def matrix_chain_order(dims: list[int]) -> int:
    n = len(dims) - 1
    cost = [[0] * (n + 1) for _ in range(n + 1)]  # cost[i][j]: cheapest way to multiply matrices i..j
    for length in range(2, n + 1):
        for i in range(1, n - length + 2):
            j = i + length - 1
            cost[i][j] = min(cost[i][k] + cost[k + 1][j] + dims[i - 1] * dims[k] * dims[j] for k in range(i, j))  # last split after k
    return cost[1][n]
`,
      time: "O(n³)",
      space: "O(n²)",
      why: "The template for 'choose where to split' problems.",
    },
  ],
  vizInput: "[40, 20, 30, 10, 30]",
};

export default content;
