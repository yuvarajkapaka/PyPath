import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-print-shortest-path",
  story: "The sat-nav again, but now it must show the actual route, not just the distance.",
  task: [
    "An undirected weighted graph has nodes 0 … n − 1. Return a **shortest path** from node 0 to node n − 1 as a list of nodes, or `[]` if n − 1 is unreachable. Any shortest path is accepted.",
  ],
  examples: [
    { input: "n = 5, edges = [[0, 1, 2], [1, 4, 5], [1, 2, 4], [0, 3, 1], [3, 2, 3], [2, 4, 1]]", output: "[0, 3, 2, 4]", why: "0 → 3 → 2 → 4 costs 5." },
    { input: "n = 2, edges = []", output: "[]", why: "No edges: []." },
    { input: "n = 1, edges = []", output: "[0]", why: "One node: [0]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "1 ≤ w ≤ 10⁴"],
  starter: `def shortest_path(n: int, edges: list[list[int]]) -> list[int]:
    # Return a shortest path from 0 to n - 1 (or []).
    pass
`,
  judge: {
    mode: "custom",
    fn: "shortest_path",
    complexity: "O((n + m) log n)",
    checker: `def check(args, result, expected):
    n, edges = args
    best = {}
    for u, v, w in edges:
        for a, b in ((u, v), (v, u)):
            best[(a, b)] = min(best.get((a, b), float("inf")), w)

    def cost(path):
        return sum(best[(a, b)] for a, b in zip(path, path[1:]))

    if expected == []:
        return result == [] or "Node n - 1 can't be reached, so return []."
    if not isinstance(result, list) or not result or result[0] != 0 or result[-1] != n - 1:
        return "Return a path that starts at 0 and ends at n - 1."
    for a, b in zip(result, result[1:]):
        if (a, b) not in best:
            return f"There's no edge between {a} and {b}."
    if cost(result) != cost(expected):
        return f"Your path costs {cost(result)}, but the shortest costs {cost(expected)}."
    return True
`,
    reference: `def shortest_path(n: int, edges: list[list[int]]) -> list[int]:
    import heapq

    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    dist = [INF] * n
    parent = list(range(n))
    dist[0] = 0
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                parent[v] = u  # remember how we got here
                heapq.heappush(heap, (dist[v], v))
    if dist[n - 1] == INF:
        return []
    path = [n - 1]
    while path[-1] != 0:
        path.append(parent[path[-1]])
    return path[::-1]
`,
    tests: [
      { args: "5, [[0, 1, 2], [1, 4, 5], [1, 2, 4], [0, 3, 1], [3, 2, 3], [2, 4, 1]]", visible: true, note: "example 1" },
      { args: "2, []", visible: true, note: "example 2 – unreachable" },
      { args: "1, []", visible: true, note: "example 3 – one node" },
      { args: "2, [[0, 1, 3]]", note: "one edge" },
      { args: "4, [[0, 1, 1], [1, 3, 1], [0, 2, 1], [2, 3, 1]]", note: "two equal paths" },
      { args: "4, [[0, 3, 10], [0, 1, 1], [1, 2, 1], [2, 3, 1]]", note: "the long way is cheaper" },
      { args: "3, [[0, 1, 1], [0, 1, 5], [1, 2, 1]]", note: "parallel edges" },
      { gen: "n = 100000\nseen = set()\nedges = []\nfor v in range(1, n):\n    u = random.randrange(v)\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 10000)])\nwhile len(edges) < 200000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 10000)])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "100,000 nodes, connected" },
    ],
  },
  hints: [
    "Dijkstra gives distances. To recover the route, what do you need to remember for each node?",
    "Whenever you improve `dist[v]` from u, record `parent[v] = u`. At the end, follow parents back from n − 1 to 0 and reverse.",
    "Dijkstra with parent[v] = u on each improvement\nif unreachable: []\npath = follow parent from n - 1 to 0; reverse",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Dijkstra plus parent pointers.** The parents form a shortest-path tree; walking it backwards gives the route."],
      code: `def shortest_path(n: int, edges: list[list[int]]) -> list[int]:
    import heapq

    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    INF = float("inf")
    dist = [INF] * n
    parent = list(range(n))
    dist[0] = 0
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                parent[v] = u  # remember how we got here
                heapq.heappush(heap, (dist[v], v))
    if dist[n - 1] == INF:
        return []
    path = [n - 1]
    while path[-1] != 0:
        path.append(parent[path[-1]])
    return path[::-1]
`,
      time: "O((n + m) log n)",
      space: "O(n + m)",
      why: "The same trick recovers paths from BFS too.",
    },
  ],
  vizInput: "5, [[0, 1, 2], [1, 4, 5], [1, 2, 4], [0, 3, 1], [3, 2, 3], [2, 4, 1]]",
};

export default content;
