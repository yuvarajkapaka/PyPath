import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-shortest-path-in-dag",
  story: "A one-way network of hiking trails that never loops back: the shortest walking distance from the trailhead to every junction.",
  task: [
    "A weighted **DAG** has `n` nodes and edges `[u, v, w]` (from u to v, weight w ≥ 1). Return the shortest distance from node 0 to every node, with `-1` for unreachable nodes.",
  ],
  examples: [
    { input: "n = 6, edges = [[0, 1, 2], [0, 4, 1], [4, 5, 4], [4, 2, 2], [1, 2, 3], [2, 3, 6], [5, 3, 1]]", output: "[0, 2, 3, 6, 1, 5]", why: "6 nodes: [0, 2, 3, 6, 1, 5]." },
    { input: "n = 3, edges = [[1, 2, 5]]", output: "[0, -1, -1]", why: "0 has no edges: [0, -1, -1]." },
    { input: "n = 2, edges = [[0, 1, 7]]", output: "[0, 7]", why: "One edge: [0, 7]." },
  ],
  constraints: ["1 ≤ n ≤ 500", "1 ≤ w ≤ 1000"],
  starter: `def shortest_path_dag(n: int, edges: list[list[int]]) -> list[int]:
    # Return shortest distances from node 0 (-1 if unreachable).
    pass
`,
  judge: {
    mode: "exact",
    fn: "shortest_path_dag",
    complexity: "O(n + m)",
    reference: `def shortest_path_dag(n: int, edges: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v, w in edges:
        adj[u].append((v, w))
        indeg[v] += 1
    queue = [u for u in range(n) if indeg[u] == 0]
    order = []
    while queue:
        u = queue.pop()
        order.append(u)
        for v, _ in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    INF = float("inf")
    dist = [INF] * n
    dist[0] = 0
    for u in order:  # relax edges in topological order
        if dist[u] < INF:
            for v, w in adj[u]:
                dist[v] = min(dist[v], dist[u] + w)
    return [d if d < INF else -1 for d in dist]
`,
    tests: [
      { args: "6, [[0, 1, 2], [0, 4, 1], [4, 5, 4], [4, 2, 2], [1, 2, 3], [2, 3, 6], [5, 3, 1]]", visible: true, note: "example 1" },
      { args: "3, [[1, 2, 5]]", visible: true, note: "example 2 – unreachable" },
      { args: "2, [[0, 1, 7]]", visible: true, note: "example 3" },
      { args: "1, []", note: "one node" },
      { args: "4, [[0, 1, 1], [1, 2, 1], [0, 2, 5], [2, 3, 1]]", note: "a shortcut loses" },
      { args: "4, [[1, 0, 3], [0, 2, 4]]", note: "an edge into 0" },
      { args: "5, [[0, 1, 10], [0, 2, 1], [2, 1, 1], [1, 3, 1], [3, 4, 1]]", note: "go around" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 4000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 1000)])\nargs = (n, edges)", large: true, note: "500 nodes, 4,000 edges" },
      { gen: "n = 500\nargs = (n, [[i, i + 1, random.randint(1, 1000)] for i in range(n - 1)] + [[0, n - 1, 10**6]])", large: true, note: "a long chain and a long direct edge" },
    ],
  },
  hints: [
    "In a DAG you can process nodes so that every edge goes forwards. Then each node's distance is final by the time you reach it.",
    "Topologically sort the nodes, then relax the edges of each node in that order: `dist[v] = min(dist[v], dist[u] + w)`.",
    "order = topological order\ndist = [inf] * n; dist[0] = 0\nfor u in order: if dist[u] < inf: relax every edge (u, v, w)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Dijkstra's algorithm (works for any non-negative weights)."],
      code: `def shortest_path_dag(n: int, edges: list[list[int]]) -> list[int]:
    import heapq

    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
    dist = [float("inf")] * n
    dist[0] = 0
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return [d if d < float("inf") else -1 for d in dist]
`,
      time: "O((n + m) log n)",
      space: "O(n + m)",
      why: "More general, a bit slower.",
    },
    {
      name: "Optimal",
      idea: ["**Relax edges in topological order.** No priority queue is needed, and it would even work with negative weights."],
      code: `def shortest_path_dag(n: int, edges: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v, w in edges:
        adj[u].append((v, w))
        indeg[v] += 1
    queue = [u for u in range(n) if indeg[u] == 0]
    order = []
    while queue:
        u = queue.pop()
        order.append(u)
        for v, _ in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    INF = float("inf")
    dist = [INF] * n
    dist[0] = 0
    for u in order:  # relax edges in topological order
        if dist[u] < INF:
            for v, w in adj[u]:
                dist[v] = min(dist[v], dist[u] + w)
    return [d if d < INF else -1 for d in dist]
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "DAGs make shortest paths linear.",
    },
  ],
  vizInput: "6, [[0, 1, 2], [0, 4, 1], [4, 5, 4], [4, 2, 2], [1, 2, 3], [2, 3, 6], [5, 3, 1]]",
};

export default content;
