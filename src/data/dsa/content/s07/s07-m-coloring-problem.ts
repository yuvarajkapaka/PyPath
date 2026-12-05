import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-m-coloring-problem",
  story: "Colouring a map so that neighbouring countries never share a colour, using at most m crayons.",
  task: [
    "A graph has `n` nodes (0 to n-1) and undirected `edges`. Return `True` if every node can be given one of `m` colours so that **no edge joins two nodes of the same colour**.",
  ],
  examples: [
    { input: "4 nodes, 5 edges, m = 3", output: "True", why: "Colour 0 and 2 differently, 1 and 3 the same." },
    { input: "a triangle, m = 2", output: "False", why: "A triangle needs 3 colours." },
    { input: "2 nodes, no edges, m = 1", output: "True", why: "One colour is enough." },
  ],
  constraints: ["1 ≤ n ≤ 20", "1 ≤ m ≤ n"],
  starter: `def graph_coloring(n: int, edges: list[list[int]], m: int) -> bool:
    # Return True if the graph can be coloured with m colours.
    pass
`,
  judge: {
    mode: "exact",
    fn: "graph_coloring",
    complexity: "O(mⁿ)",
    reference: `def graph_coloring(n: int, edges: list[list[int]], m: int) -> bool:
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    order = sorted(range(n), key=lambda v: -len(adj[v]))
    color = [-1] * n

    def go(i: int) -> bool:
        if i == n:
            return True
        v = order[i]
        used = {color[u] for u in adj[v]}
        for c in range(m):
            if c not in used:
                color[v] = c
                if go(i + 1):
                    return True
                color[v] = -1
            if c >= max((color[u] for u in range(n)), default=-1) + 1:
                break
        return False

    return go(0)
`,
    tests: [
      { args: "4, [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], 3", visible: true, note: "example 1" },
      { args: "3, [[0, 1], [1, 2], [0, 2]], 2", visible: true, note: "example 2 – a triangle" },
      { args: "2, [], 1", visible: true, note: "example 3 – no edges" },
      { args: "1, [], 1", note: "one node" },
      { args: "4, [[0, 1], [1, 2], [2, 3], [3, 0]], 2", note: "an even cycle" },
      { args: "5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], 2", note: "an odd cycle" },
      { args: "4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], 3", note: "complete graph on 4: needs 4" },
      { args: "4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], 4", note: "complete graph on 4 with 4 colours" },
      { gen: "n = 20\nedges = [[a, b] for a in range(n) for b in range(a + 1, n) if (a % 4) != (b % 4)]\nargs = (n, edges, 3)", large: true, note: "20 nodes in 4 groups, 3 colours: impossible" },
      { gen: "n = 20\nedges = [[a, b] for a in range(n) for b in range(a + 1, n) if (a % 4) != (b % 4)]\nargs = (n, edges, 4)", large: true, note: "the same graph with 4 colours" },
    ],
  },
  hints: [
    "Colour the nodes one at a time. A colour is allowed if no already-coloured neighbour has it.",
    "Backtrack: for node i, try each allowed colour and recurse to node i + 1; if nothing works, undo and return False.",
    "go(i):\n    if i == n: return True\n    for c in 0..m-1:\n        if no neighbour of i has colour c:\n            color[i] = c\n            if go(i + 1): return True\n            color[i] = -1\n    return False",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Backtracking over nodes in index order, trying every colour."],
      code: `def graph_coloring(n: int, edges: list[list[int]], m: int) -> bool:
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    color = [-1] * n

    def go(v: int) -> bool:
        if v == n:
            return True
        for c in range(m):
            if all(color[u] != c for u in adj[v]):
                color[v] = c
                if go(v + 1):
                    return True
                color[v] = -1
        return False

    return go(0)
`,
      time: "O(mⁿ · n)",
      space: "O(n)",
      why: "Correct; the order nodes are coloured in decides how soon dead ends show up.",
    },
    {
      name: "Optimal",
      idea: ["Backtracking with two prunes. Colour the **most connected nodes first**, so dead ends show up early.", "Never try a brand-new colour beyond 'one more than the highest used so far': colours are interchangeable, so trying colour 2 before colour 1 is pointless."],
      code: `def graph_coloring(n: int, edges: list[list[int]], m: int) -> bool:
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    order = sorted(range(n), key=lambda v: -len(adj[v]))
    color = [-1] * n

    def go(i: int) -> bool:
        if i == n:
            return True
        v = order[i]
        used = {color[u] for u in adj[v]}
        for c in range(m):
            if c not in used:
                color[v] = c
                if go(i + 1):
                    return True
                color[v] = -1
            if c >= max((color[u] for u in range(n)), default=-1) + 1:
                break
        return False

    return go(0)
`,
      time: "O(mⁿ) worst case",
      space: "O(n)",
      why: "Graph colouring is NP-hard, so the gain comes from pruning, not from a better bound.",
    },
  ],
  vizInput: "4, [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], 3",
};

export default content;
