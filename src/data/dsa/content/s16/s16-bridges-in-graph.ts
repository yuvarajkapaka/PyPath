import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-bridges-in-graph",
  story: "Which roads in a road network are critical, so that closing any one of them cuts some towns off?",
  task: [
    "An undirected connected graph has `n` nodes and `connections`. A **bridge** is an edge whose removal disconnects the graph. Return all bridges as `[u, v]` pairs, in any order (and either orientation).",
    "Graphs can be deep, so a recursive DFS may exceed Python's recursion limit: use an explicit stack that remembers where each node is in its neighbour list.",
  ],
  examples: [
    { input: "n = 4, connections = [[0, 1], [1, 2], [2, 0], [1, 3]]", output: "[[1, 3]]", why: "Only 1-3 is a bridge." },
    { input: "n = 2, connections = [[0, 1]]", output: "[[0, 1]]", why: "One edge: [[0, 1]]." },
    { input: "n = 3, connections = [[0, 1], [1, 2], [2, 0]]", output: "[]", why: "No bridges: []." },
  ],
  constraints: ["2 ≤ n ≤ 10⁴", "n − 1 ≤ connections ≤ 3 × 10⁴", "no repeated edges"],
  starter: `def critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:
    # Return every bridge.
    pass
`,
  judge: {
    mode: "unordered-nested",
    fn: "critical_connections",
    complexity: "O(n + m)",
    reference: `def critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:
    adj = [[] for _ in range(n)]
    for i, (u, v) in enumerate(connections):
        adj[u].append((v, i))
        adj[v].append((u, i))
    tin = [-1] * n  # discovery time
    low = [0] * n  # earliest discovery time reachable using one back edge
    timer = 0
    bridges = []
    for s in range(n):
        if tin[s] != -1:
            continue
        tin[s] = low[s] = timer
        timer += 1
        stack = [(s, -1, 0)]  # node, edge used to enter it, next neighbour index
        while stack:
            u, via, i = stack[-1]
            if i < len(adj[u]):
                stack[-1] = (u, via, i + 1)
                v, eid = adj[u][i]
                if eid == via:
                    continue
                if tin[v] == -1:
                    tin[v] = low[v] = timer
                    timer += 1
                    stack.append((v, eid, 0))
                else:
                    low[u] = min(low[u], tin[v])
            else:
                stack.pop()
                if stack:
                    p = stack[-1][0]
                    low[p] = min(low[p], low[u])
                    if low[u] > tin[p]:  # u's subtree can't get back above p
                        bridges.append([p, u])
    return bridges
`,
    tests: [
      { args: "4, [[0, 1], [1, 2], [2, 0], [1, 3]]", visible: true, note: "example 1" },
      { args: "2, [[0, 1]]", visible: true, note: "example 2" },
      { args: "3, [[0, 1], [1, 2], [2, 0]]", visible: true, note: "example 3 – a cycle" },
      { args: "4, [[0, 1], [1, 2], [2, 3]]", note: "a path: every edge" },
      { args: "5, [[0, 1], [0, 2], [0, 3], [0, 4]]", note: "a star" },
      { args: "6, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3]]", note: "two triangles joined" },
      { args: "5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2]]", note: "a ring with a chord" },
      { gen: "n = 10000\nseen = set()\nedges = []\nfor v in range(1, n):\n    u = random.randrange(v)\n    seen.add((u, v))\n    edges.append([u, v])\nwhile len(edges) < 30000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "10,000 nodes, 30,000 edges" },
      { gen: "n = 10**4\nedges = [[i, i + 1] for i in range(n - 1)]\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "a path of 10,000: all bridges" },
      { gen: "n = 10000\nseen = set()\nedges = []\nfor v in range(1, n):\n    u = random.randrange(v)\n    seen.add((u, v))\n    edges.append([u, v])\nwhile len(edges) < 10050:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "10,000 nodes, a tree plus a few edges" },
    ],
  },
  hints: [
    "An edge u–v (v a DFS child of u) is a bridge exactly when nothing in v's subtree has another way back up to u or above.",
    "Record each node's DFS discovery time `tin` and `low` = the smallest `tin` reachable from its subtree using at most one back edge. Edge p–u is a bridge when `low[u] > tin[p]`. Skip the edge you came in on (by edge id, so parallel edges still count).",
    "DFS: tin[u] = low[u] = timer++\nback edge to visited v: low[u] = min(low[u], tin[v])\nafter child u of p finishes: low[p] = min(low[p], low[u]); if low[u] > tin[p]: bridge",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Remove each edge in turn and check whether the graph stays connected."],
      code: `def critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:
    out = []
    for skip in range(len(connections)):
        adj = [[] for _ in range(n)]
        for i, (u, v) in enumerate(connections):
            if i != skip:
                adj[u].append(v)
                adj[v].append(u)
        seen = [False] * n
        seen[0] = True
        stack = [0]
        while stack:
            u = stack.pop()
            for v in adj[u]:
                if not seen[v]:
                    seen[v] = True
                    stack.append(v)
        if not all(seen):
            out.append(connections[skip])
    return out
`,
      time: "O(m · (n + m))",
      space: "O(n + m)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Tarjan's low-link DFS.** One traversal computes discovery times and low values; the bridge test is a single comparison per tree edge."],
      code: `def critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:
    adj = [[] for _ in range(n)]
    for i, (u, v) in enumerate(connections):
        adj[u].append((v, i))
        adj[v].append((u, i))
    tin = [-1] * n  # discovery time
    low = [0] * n  # earliest discovery time reachable using one back edge
    timer = 0
    bridges = []
    for s in range(n):
        if tin[s] != -1:
            continue
        tin[s] = low[s] = timer
        timer += 1
        stack = [(s, -1, 0)]  # node, edge used to enter it, next neighbour index
        while stack:
            u, via, i = stack[-1]
            if i < len(adj[u]):
                stack[-1] = (u, via, i + 1)
                v, eid = adj[u][i]
                if eid == via:
                    continue
                if tin[v] == -1:
                    tin[v] = low[v] = timer
                    timer += 1
                    stack.append((v, eid, 0))
                else:
                    low[u] = min(low[u], tin[v])
            else:
                stack.pop()
                if stack:
                    p = stack[-1][0]
                    low[p] = min(low[p], low[u])
                    if low[u] > tin[p]:  # u's subtree can't get back above p
                        bridges.append([p, u])
    return bridges
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "The same low values also find articulation points.",
    },
  ],
  vizInput: "4, [[0, 1], [1, 2], [2, 0], [1, 3]]",
};

export default content;
