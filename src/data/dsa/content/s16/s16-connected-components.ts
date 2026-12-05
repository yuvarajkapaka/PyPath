import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-connected-components",
  story: "After a storm, how many separate groups of villages can still reach each other by road?",
  task: [
    "An undirected graph has `n` nodes and the given `edges`. Return the number of **connected components**.",
  ],
  examples: [
    { input: "n = 5, edges = [[0, 1], [1, 2], [3, 4]]", output: "2", why: "{0, 1, 2} and {3, 4}: 2." },
    { input: "n = 4, edges = []", output: "4", why: "Every node alone: 4." },
    { input: "n = 3, edges = [[0, 1], [1, 2], [2, 0]]", output: "1", why: "A triangle: 1." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ edges ≤ 2 × 10⁵"],
  starter: `def count_components(n: int, edges: list[list[int]]) -> int:
    # Return the number of connected components.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_components",
    complexity: "O(n + m)",
    reference: `def count_components(n: int, edges: list[list[int]]) -> int:
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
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
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
    return count
`,
    tests: [
      { args: "5, [[0, 1], [1, 2], [3, 4]]", visible: true, note: "example 1" },
      { args: "4, []", visible: true, note: "example 2 – no edges" },
      { args: "3, [[0, 1], [1, 2], [2, 0]]", visible: true, note: "example 3" },
      { args: "1, []", note: "one node" },
      { args: "6, [[0, 5], [1, 4]]", note: "isolated nodes in between" },
      { args: "4, [[0, 1], [0, 1]]", note: "a repeated edge" },
      { args: "5, [[0, 1], [1, 2], [2, 3], [3, 4]]", note: "one long path" },
      { gen: "n = 100000\nseen = set()\nedges = []\nwhile len(edges) < 60000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "100,000 nodes, 60,000 edges" },
      { gen: "n = 10**5\nargs = (n, [[i, i + 1] for i in range(n - 1)])", large: true, note: "a path of 100,000 nodes" },
    ],
  },
  hints: [
    "Start a traversal from any unvisited node: it marks one whole component.",
    "Loop over all nodes; each time you find an unvisited one, count a new component and traverse (BFS or a stack) from it.",
    "for s in range(n):\n    if not seen[s]: count += 1; traverse from s marking seen\nreturn count",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Disjoint set union: start with n components and merge on every edge that joins two different sets."],
      code: `def count_components(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    count = n
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            count -= 1
    return count
`,
      time: "O((n + m) α(n))",
      space: "O(n)",
      why: "No adjacency list needed; you'll meet DSU properly later in this step.",
    },
    {
      name: "Optimal",
      idea: ["**One traversal per component.** Every node and edge is handled once overall."],
      code: `def count_components(n: int, edges: list[list[int]]) -> int:
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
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
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
    return count
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "The basic graph-counting pattern.",
    },
  ],
  vizInput: "5, [[0, 1], [1, 2], [3, 4]]",
};

export default content;
