import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-kosarajus-algorithm",
  story: "On a one-way street map, which neighbourhoods can drive to each other and back? Each such region is a strongly connected component.",
  task: [
    "Return the number of **strongly connected components** of the directed graph with `n` nodes and the given `edges` (in an SCC, every node can reach every other node).",
  ],
  examples: [
    { input: "n = 5, edges = [[1, 0], [0, 2], [2, 1], [0, 3], [3, 4]]", output: "3", why: "{0, 1, 2}, {3}, {4}: 3." },
    { input: "n = 3, edges = [[0, 1], [1, 2], [2, 0]]", output: "1", why: "A cycle: 1." },
    { input: "n = 3, edges = []", output: "3", why: "No edges: 3." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ edges ≤ 2 × 10⁵"],
  starter: `def count_scc(n: int, edges: list[list[int]]) -> int:
    # Return the number of strongly connected components.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_scc",
    complexity: "O(n + m)",
    reference: `def count_scc(n: int, edges: list[list[int]]) -> int:
    adj = [[] for _ in range(n)]
    radj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        radj[v].append(u)
    # pass 1: record nodes by finishing time (iterative DFS)
    seen = [False] * n
    finished = []
    for s in range(n):
        if seen[s]:
            continue
        seen[s] = True
        stack = [(s, 0)]
        while stack:
            u, i = stack[-1]
            if i < len(adj[u]):
                stack[-1] = (u, i + 1)
                v = adj[u][i]
                if not seen[v]:
                    seen[v] = True
                    stack.append((v, 0))
            else:
                stack.pop()
                finished.append(u)
    # pass 2: on the reversed graph, in decreasing finish time, each search is one SCC
    seen = [False] * n
    count = 0
    for s in reversed(finished):
        if seen[s]:
            continue
        count += 1
        seen[s] = True
        stack = [s]
        while stack:
            u = stack.pop()
            for v in radj[u]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
    return count
`,
    tests: [
      { args: "5, [[1, 0], [0, 2], [2, 1], [0, 3], [3, 4]]", visible: true, note: "example 1" },
      { args: "3, [[0, 1], [1, 2], [2, 0]]", visible: true, note: "example 2" },
      { args: "3, []", visible: true, note: "example 3" },
      { args: "1, []", note: "one node" },
      { args: "2, [[0, 1], [1, 0]]", note: "two nodes both ways" },
      { args: "4, [[0, 1], [1, 2], [2, 3]]", note: "a chain" },
      { args: "8, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3], [6, 5], [6, 7], [7, 6]]", note: "three cycles" },
      { gen: "n = 100000\nseen = set()\nedges = []\nwhile len(edges) < 200000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nargs = (n, edges)", large: true, note: "100,000 nodes, 200,000 edges" },
      { gen: "n = 10**5\nedges = [[i, i + 1] for i in range(n - 1)] + [[n - 1, 0]]\nargs = (n, edges)", large: true, note: "one cycle through 100,000 nodes" },
    ],
  },
  hints: [
    "If you start a search inside a 'sink' component (one with no edges leaving it), it can't escape, so it finds exactly that component. How do you find a sink first?",
    "Kosaraju: (1) DFS the graph and record nodes by finishing time. (2) Reverse every edge. (3) In decreasing finishing time, run a search on the reversed graph from each unvisited node: each search marks one SCC. Use explicit stacks: the graph can be 100,000 nodes deep.",
    "pass 1: iterative DFS → finished order\npass 2: reversed graph, nodes in reverse finish order; each new search = one SCC",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Kosaraju's two-pass algorithm.** The node that finishes last lies in a 'source' component; in the reversed graph that component becomes a sink, so a search from it stays inside it."],
      code: `def count_scc(n: int, edges: list[list[int]]) -> int:
    adj = [[] for _ in range(n)]
    radj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        radj[v].append(u)
    # pass 1: record nodes by finishing time (iterative DFS)
    seen = [False] * n
    finished = []
    for s in range(n):
        if seen[s]:
            continue
        seen[s] = True
        stack = [(s, 0)]
        while stack:
            u, i = stack[-1]
            if i < len(adj[u]):
                stack[-1] = (u, i + 1)
                v = adj[u][i]
                if not seen[v]:
                    seen[v] = True
                    stack.append((v, 0))
            else:
                stack.pop()
                finished.append(u)
    # pass 2: on the reversed graph, in decreasing finish time, each search is one SCC
    seen = [False] * n
    count = 0
    for s in reversed(finished):
        if seen[s]:
            continue
        count += 1
        seen[s] = True
        stack = [s]
        while stack:
            u = stack.pop()
            for v in radj[u]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
    return count
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "Two plain traversals solve a problem that looks much harder.",
    },
  ],
  vizInput: "5, [[1, 0], [0, 2], [2, 1], [0, 3], [3, 4]]",
};

export default content;
