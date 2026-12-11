import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-minimum-cost-to-cut-the-stick",
  story: "A carpenter must cut a plank at marked spots. Each cut costs the length of the piece being cut. Choose the order of cuts.",
  task: [
    "A stick of length `n` has to be cut at every position in `cuts`. A cut costs the length of the piece it's made on. Return the least total cost, choosing the order of cuts freely.",
  ],
  examples: [
    { input: "n = 7, cuts = [1, 3, 4, 5]", output: "16", why: "Cutting at 3, 5, 1, 4 costs 7 + 4 + 3 + 2 = 16." },
    { input: "n = 9, cuts = [5, 6, 1, 4, 2]", output: "22", why: "The best order costs 22." },
    { input: "n = 10, cuts = [5]", output: "10", why: "One cut on the whole stick: 10." },
  ],
  constraints: ["2 ≤ n ≤ 10⁶", "1 ≤ len(cuts) ≤ 100", "cuts are different, 0 < cut < n"],
  starter: `def min_cost(n: int, cuts: list[int]) -> int:
    # Return the least total cost to make every cut.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_cost",
    complexity: "O(c³)",
    reference: `def min_cost(n: int, cuts: list[int]) -> int:
    marks = [0] + sorted(cuts) + [n]
    m = len(marks)
    # cost[i][j]: least cost to make every cut strictly between marks[i] and marks[j]
    cost = [[0] * m for _ in range(m)]
    for gap in range(2, m):
        for i in range(m - gap):
            j = i + gap
            cost[i][j] = marks[j] - marks[i] + min(cost[i][k] + cost[k][j] for k in range(i + 1, j))
    return cost[0][m - 1]
`,
    tests: [
      { args: "7, [1, 3, 4, 5]", visible: true, note: "example 1" },
      { args: "9, [5, 6, 1, 4, 2]", visible: true, note: "example 2" },
      { args: "10, [5]", visible: true, note: "example 3 – one cut" },
      { args: "2, [1]", note: "the shortest stick" },
      { args: "10, [1, 9]", note: "cuts near the ends" },
      { args: "100, [50, 25, 75]", note: "balanced cuts" },
      { args: "6, [1, 2, 3, 4, 5]", note: "every position" },
      { args: "1000000, [1, 999999]", note: "a huge stick" },
      { gen: "args = (10**6, random.sample(range(1, 10**6), 100))", large: true, note: "100 random cuts" },
      { gen: "args = (101, list(range(1, 101)))", large: true, note: "100 cuts, one at every position" },
    ],
  },
  hints: [
    "After the first cut, the two pieces are separate problems. Which cut should come first?",
    "Sort the cuts and add the ends 0 and n. For the piece between marks i and j, try every cut k between them as the first one: cost = (marks[j] − marks[i]) + best(i, k) + best(k, j). Fill the table by increasing gap.",
    "marks = [0] + sorted(cuts) + [n]\nfor gap in 2 .. m - 1:\n    for i: j = i + gap\n        cost[i][j] = marks[j] - marks[i] + min(cost[i][k] + cost[k][j] for k between)\nreturn cost[0][m - 1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recursion without memory: for a piece, try every cut inside it first."],
      code: `def min_cost(n: int, cuts: list[int]) -> int:
    marks = [0] + sorted(cuts) + [n]

    def best(i: int, j: int) -> int:
        if j - i < 2:
            return 0
        return marks[j] - marks[i] + min(best(i, k) + best(k, j) for k in range(i + 1, j))

    return best(0, len(marks) - 1)
`,
      time: "exponential",
      space: "O(c)",
      why: "The same pieces are solved again and again.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Partition DP (like matrix chain multiplication).** Each piece (i, j) is solved once from smaller pieces."],
      code: `def min_cost(n: int, cuts: list[int]) -> int:
    marks = [0] + sorted(cuts) + [n]
    m = len(marks)
    # cost[i][j]: least cost to make every cut strictly between marks[i] and marks[j]
    cost = [[0] * m for _ in range(m)]
    for gap in range(2, m):
        for i in range(m - gap):
            j = i + gap
            cost[i][j] = marks[j] - marks[i] + min(cost[i][k] + cost[k][j] for k in range(i + 1, j))
    return cost[0][m - 1]
`,
      time: "O(c³)",
      space: "O(c²)",
      why: "Sorting the cuts first is what makes the pieces independent.",
    },
  ],
  vizInput: "7, [1, 3, 4, 5]",
};

export default content;
