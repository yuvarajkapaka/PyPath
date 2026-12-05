import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-detect-a-cycle-in-an-undirected-graph",
  story: "A network engineer checks whether any loop exists in the cabling between switches.",
  task: [
    "Return `True` if the undirected graph with `n` nodes and the given `edges` contains a **cycle**. There are no self-loops or repeated edges.",
  ],
  examples: [
    { input: "n = 4, edges = [[0, 1], [1, 2], [2, 0], [2, 3]]", output: "True", why: "0 → 1 → 2 → 0 is a cycle." },
    { input: "n = 4, edges = [[0, 1], [1, 2], [2, 3]]", output: "False", why: "No cycle." },
    { input: "n = 5, edges = [[0, 1], [2, 3], [3, 4], [4, 2]]", output: "True", why: "The second one has a cycle." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ edges ≤ 2 × 10⁵"],
  starter: `def has_cycle_undirected(n: int, edges: list[list[int]]) -> bool:
    # Return True if the undirected graph has a cycle.
    pass
`,
  judge: {
    mode: "exact",
    fn: "has_cycle_undirected",
    complexity: "O(n + m)",
    reference: `def has_cycle_undirected(n: int, edges: list[list[int]]) -> bool:
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:  # u and v were already connected: this edge closes a loop
            return True
        parent[ru] = rv
    return False
`,
    tests: [
      { args: "4, [[0, 1], [1, 2], [2, 0], [2, 3]]", visible: true, note: "example 1" },
      { args: "4, [[0, 1], [1, 2], [2, 3]]", visible: true, note: "example 2 – a path" },
      { args: "5, [[0, 1], [2, 3], [3, 4], [4, 2]]", visible: true, note: "example 3 – second component" },
      { args: "1, []", note: "one node" },
      { args: "3, []", note: "no edges" },
      { args: "4, [[0, 1], [1, 2], [2, 3], [3, 0]]", note: "a square" },
      { args: "6, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]]", note: "a tree" },
      { gen: "n = 10**5\nedges = [[random.randrange(v), v] for v in range(1, n)]\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "a random tree of 100,000 nodes" },
      { gen: "n = 10**5\nedges = [[random.randrange(v), v] for v in range(1, n)]\nedges.append([n - 1, n // 2 if n // 2 != edges[-1][0] else n // 3])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "the same plus one extra edge" },
    ],
  },
  hints: [
    "Traversing from a node, you'll see its parent again as a neighbour; that's not a cycle. Any other already-visited neighbour is.",
    "BFS storing (node, parent): finding a visited neighbour other than the parent means a cycle. Run it from every unvisited node. (Alternatively, disjoint sets: an edge whose ends are already connected closes a cycle.)",
    "for each component: BFS with (node, parent)\n    neighbour visited and != parent → True\nreturn False",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["BFS from every unvisited node, remembering each node's parent."],
      code: `def has_cycle_undirected(n: int, edges: list[list[int]]) -> bool:
    from collections import deque

    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = [False] * n
    for s in range(n):
        if seen[s]:
            continue
        seen[s] = True
        queue = deque([(s, -1)])
        while queue:
            u, parent = queue.popleft()
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    queue.append((v, u))
                elif v != parent:
                    return True
    return False
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "The traversal approach taught in the sheet.",
    },
    {
      name: "Optimal",
      idea: ["**Disjoint set union.** Add edges one by one; an edge joining two nodes that are already connected closes a cycle. No adjacency list needed."],
      code: `def has_cycle_undirected(n: int, edges: list[list[int]]) -> bool:
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:  # u and v were already connected: this edge closes a loop
            return True
        parent[ru] = rv
    return False
`,
      time: "O(m α(n))",
      space: "O(n)",
      why: "Short, and it previews the DSU section.",
    },
  ],
  vizInput: "4, [[0, 1], [1, 2], [2, 0], [2, 3]]",
};

export default content;
