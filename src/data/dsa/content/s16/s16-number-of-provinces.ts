import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-number-of-provinces",
  story: "Cities linked directly or through other cities form a province. Count the provinces from a table of direct links.",
  task: [
    "`is_connected[i][j] == 1` means cities i and j are directly linked (the table is symmetric, with 1s on the diagonal). Return the number of **provinces** (groups of cities connected directly or indirectly).",
  ],
  examples: [
    { input: "is_connected = [[1, 1, 0], [1, 1, 0], [0, 0, 1]]", output: "2", why: "{0, 1} and {2}: 2." },
    { input: "is_connected = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]", output: "3", why: "No links: 3." },
    { input: "is_connected = [[1]]", output: "1", why: "One city: 1." },
  ],
  constraints: ["1 ≤ n ≤ 500"],
  starter: `def find_provinces(is_connected: list[list[int]]) -> int:
    # Return the number of provinces.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_provinces",
    complexity: "O(n²)",
    reference: `def find_provinces(is_connected: list[list[int]]) -> int:
    n = len(is_connected)
    seen = [False] * n
    count = 0
    for s in range(n):
        if seen[s]:
            continue
        count += 1
        seen[s] = True
        stack = [s]
        while stack:
            u = stack.pop()
            row = is_connected[u]
            for v in range(n):
                if row[v] and not seen[v]:
                    seen[v] = True
                    stack.append(v)
    return count
`,
    tests: [
      { args: "[[1, 1, 0], [1, 1, 0], [0, 0, 1]]", visible: true, note: "example 1" },
      { args: "[[1, 0, 0], [0, 1, 0], [0, 0, 1]]", visible: true, note: "example 2" },
      { args: "[[1]]", visible: true, note: "example 3" },
      { args: "[[1, 1], [1, 1]]", note: "two linked cities" },
      { args: "[[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 1, 1], [1, 0, 1, 1]]", note: "linked through a chain" },
      { args: "[[1, 1, 1], [1, 1, 1], [1, 1, 1]]", note: "all linked" },
      { args: "[[1, 0, 1], [0, 1, 0], [1, 0, 1]]", note: "0 and 2" },
      { gen: "n = 500\nM = [[0] * n for _ in range(n)]\nfor i in range(n):\n    M[i][i] = 1\nfor _ in range(400):\n    a, b = random.randrange(n), random.randrange(n)\n    M[a][b] = M[b][a] = 1\nargs = (M,)", large: true, note: "500 cities, 400 links" },
      { gen: "n = 500\nargs = ([[1] * n for _ in range(n)],)", large: true, note: "500 cities, all linked" },
    ],
  },
  hints: [
    "It's connected components, with the graph given as a matrix.",
    "DFS or BFS from each unvisited city; scanning a matrix row gives the neighbours.",
    "for s in range(n): if not seen: count += 1; traverse, checking is_connected[u][v] for all v",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Traversal on the adjacency matrix.** Each row is scanned once, so the total is O(n²), the size of the input."],
      code: `def find_provinces(is_connected: list[list[int]]) -> int:
    n = len(is_connected)
    seen = [False] * n
    count = 0
    for s in range(n):
        if seen[s]:
            continue
        count += 1
        seen[s] = True
        stack = [s]
        while stack:
            u = stack.pop()
            row = is_connected[u]
            for v in range(n):
                if row[v] and not seen[v]:
                    seen[v] = True
                    stack.append(v)
    return count
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Reading the input already costs O(n²).",
    },
  ],
  vizInput: "[[1, 1, 0], [1, 1, 0], [0, 0, 1]]",
};

export default content;
