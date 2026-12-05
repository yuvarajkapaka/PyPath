import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-shortest-path-in-undirected-graph-with-unit-weights",
  story: "Counting the fewest train hops from your home station to every other station.",
  task: [
    "An undirected graph has `n` nodes; every edge has length 1. Return the shortest distance from `src` to every node, with `-1` for unreachable ones.",
  ],
  examples: [
    { input: "n = 9, edges = [[0, 1], [0, 3], [3, 4], [4, 5], [5, 6], [1, 2], [2, 6], [6, 7], [7, 8], [6, 8]], src = 0", output: "[0, 1, 2, 1, 2, 3, 3, 4, 4]", why: "[0, 1, 2, 1, 2, 3, 3, 4, 4]." },
    { input: "n = 3, edges = [[1, 2]], src = 0", output: "[0, -1, -1]", why: "0 is alone: [0, -1, -1]." },
    { input: "n = 2, edges = [[0, 1]], src = 1", output: "[1, 0]", why: "[1, 0]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ edges ≤ 2 × 10⁵"],
  starter: `def shortest_unit(n: int, edges: list[list[int]], src: int) -> list[int]:
    # Return hop distances from src (-1 if unreachable).
    pass
`,
  judge: {
    mode: "exact",
    fn: "shortest_unit",
    complexity: "O(n + m)",
    reference: `def shortest_unit(n: int, edges: list[list[int]], src: int) -> list[int]:
    from collections import deque

    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * n
    dist[src] = 0
    queue = deque([src])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dist
`,
    tests: [
      { args: "9, [[0, 1], [0, 3], [3, 4], [4, 5], [5, 6], [1, 2], [2, 6], [6, 7], [7, 8], [6, 8]], 0", visible: true, note: "example 1" },
      { args: "3, [[1, 2]], 0", visible: true, note: "example 2" },
      { args: "2, [[0, 1]], 1", visible: true, note: "example 3" },
      { args: "1, [], 0", note: "one node" },
      { args: "4, [[0, 1], [1, 2], [2, 3], [3, 0]], 2", note: "a square" },
      { args: "5, [[0, 1], [1, 2], [2, 3], [3, 4], [0, 4]], 0", note: "a ring" },
      { args: "4, [[0, 1], [2, 3]], 3", note: "two components" },
      { gen: "n = 100000\nseen = set()\nedges = []\nwhile len(edges) < 200000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nargs = (n, edges, 0)", large: true, note: "100,000 nodes" },
      { gen: "n = 10**5\nargs = (n, [[i, i + 1] for i in range(n - 1)], n // 2)", large: true, note: "a path of 100,000, from the middle" },
    ],
  },
  hints: [
    "With every edge the same length, the fewest edges is the shortest distance.",
    "BFS from src: a node's distance is its parent's distance + 1, assigned when first discovered.",
    "dist = [-1] * n; dist[src] = 0; queue = [src]\nBFS: unseen neighbour v → dist[v] = dist[u] + 1",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**BFS.** The queue processes nodes in order of distance, so the first time a node is reached is the shortest."],
      code: `def shortest_unit(n: int, edges: list[list[int]], src: int) -> list[int]:
    from collections import deque

    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * n
    dist[src] = 0
    queue = deque([src])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dist
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "No priority queue needed for unit weights.",
    },
  ],
  vizInput: "9, [[0, 1], [0, 3], [3, 4], [4, 5], [5, 6], [1, 2], [2, 6], [6, 7], [7, 8], [6, 8]], 0",
};

export default content;
