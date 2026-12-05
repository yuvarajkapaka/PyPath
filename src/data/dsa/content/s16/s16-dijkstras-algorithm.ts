import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-dijkstras-algorithm",
  story: "A sat-nav computing the shortest driving distance from your home to every town.",
  task: [
    "An undirected graph has `n` nodes and edges `[u, v, w]` with **non-negative** weights. Return the shortest distance from `src` to every node, with `-1` for unreachable nodes.",
  ],
  examples: [
    { input: "n = 3, edges = [[0, 1, 1], [0, 2, 6], [1, 2, 3]], src = 2", output: "[4, 3, 0]", why: "To 1: 3; to 0: 3 + 1 = 4 (shorter than 6)." },
    { input: "n = 2, edges = [[0, 1, 9]], src = 0", output: "[0, 9]", why: "One edge: [0, 9]." },
    { input: "n = 4, edges = [[0, 1, 2]], src = 3", output: "[-1, -1, -1, 0]", why: "Src isolated: [-1, -1, -1, 0]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ edges ≤ 2 × 10⁵", "0 ≤ w ≤ 10⁴"],
  starter: `def dijkstra(n: int, edges: list[list[int]], src: int) -> list[int]:
    # Return shortest distances from src (-1 if unreachable).
    pass
`,
  judge: {
    mode: "exact",
    fn: "dijkstra",
    complexity: "O((n + m) log n)",
    reference: `def dijkstra(n: int, edges: list[list[int]], src: int) -> list[int]:
    import heapq

    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    dist = [INF] * n
    dist[src] = 0
    heap = [(0, src)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:  # a stale entry: u was already settled with a smaller distance
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return [x if x < INF else -1 for x in dist]
`,
    tests: [
      { args: "3, [[0, 1, 1], [0, 2, 6], [1, 2, 3]], 2", visible: true, note: "example 1" },
      { args: "2, [[0, 1, 9]], 0", visible: true, note: "example 2" },
      { args: "4, [[0, 1, 2]], 3", visible: true, note: "example 3 – isolated" },
      { args: "1, [], 0", note: "one node" },
      { args: "4, [[0, 1, 0], [1, 2, 0], [2, 3, 5]], 0", note: "zero-weight edges" },
      { args: "5, [[0, 1, 10], [0, 2, 1], [2, 3, 1], [3, 1, 1], [1, 4, 1]], 0", note: "a detour is shorter" },
      { args: "3, [[0, 1, 5], [0, 1, 2], [1, 2, 1]], 0", note: "two parallel edges" },
      { gen: "n = 100000\nseen = set()\nedges = []\nwhile len(edges) < 200000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(0, 10000)])\nrandom.shuffle(edges)\nargs = (n, edges, 0)", large: true, note: "100,000 nodes, 200,000 edges" },
      { gen: "n = 10**5\nargs = (n, [[i, i + 1, random.randint(1, 10**4)] for i in range(n - 1)], 0)", large: true, note: "a weighted path of 100,000" },
    ],
  },
  hints: [
    "BFS works when every edge costs the same. With different weights, which node should you settle next?",
    "Always settle the unsettled node with the **smallest known distance**: no later route can beat it, because weights are non-negative. A min-heap of (distance, node) finds it quickly. Skip heap entries that are out of date.",
    "dist[src] = 0; heap = [(0, src)]\npop (d, u); if d > dist[u]: continue\nfor (v, w): if d + w < dist[v]: dist[v] = d + w; push (dist[v], v)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Array Dijkstra: each round scans every node for the closest unsettled one."],
      code: `def dijkstra(n: int, edges: list[list[int]], src: int) -> list[int]:
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    dist = [INF] * n
    dist[src] = 0
    done = [False] * n
    for _ in range(n):
        u = min((i for i in range(n) if not done[i]), key=dist.__getitem__)
        if dist[u] == INF:
            break
        done[u] = True
        for v, w in adj[u]:
            dist[v] = min(dist[v], dist[u] + w)
    return [x if x < INF else -1 for x in dist]
`,
      time: "O(n² + m)",
      space: "O(n + m)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Dijkstra with a binary heap.** Each edge can push one entry; each entry is popped once, so the total is O((n + m) log n).", "It fails with negative weights, because a settled node could later be improved; Bellman–Ford handles those."],
      code: `def dijkstra(n: int, edges: list[list[int]], src: int) -> list[int]:
    import heapq

    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    dist = [INF] * n
    dist[src] = 0
    heap = [(0, src)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:  # a stale entry: u was already settled with a smaller distance
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return [x if x < INF else -1 for x in dist]
`,
      time: "O((n + m) log n)",
      space: "O(n + m)",
      why: "The standard single-source shortest path.",
    },
  ],
  vizInput: "3, [[0, 1, 1], [0, 2, 6], [1, 2, 3]], 2",
};

export default content;
