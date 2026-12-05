import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-bellman-ford-algorithm",
  story: "Currency exchanges with fees and rebates (some edges even pay you back). Find the cheapest cost from one currency to all others, and spot any money-making loop.",
  task: [
    "A **directed** graph has edges `[u, v, w]`; weights may be **negative**. Return the shortest distance from `src` to every node, using `100000000` (10⁸) for unreachable nodes.",
    "If a **negative cycle** is reachable from `src`, return `[-1]` instead.",
  ],
  examples: [
    { input: "n = 3, edges = [[0, 1, 5], [1, 0, 3], [1, 2, -1], [2, 0, 1]], src = 2", output: "[1, 6, 0]", why: "[1, 6, 0]." },
    { input: "n = 2, edges = [[0, 1, -1], [1, 0, -1]], src = 0", output: "[-1]", why: "A loop of total -2: [-1]." },
    { input: "n = 3, edges = [[0, 1, 4]], src = 0", output: "[0, 4, 100000000]", why: "Node 2 unreachable: [0, 4, 100000000]." },
  ],
  constraints: ["1 ≤ n ≤ 500", "0 ≤ edges ≤ 3000", "-1000 ≤ w ≤ 1000"],
  starter: `def bellman_ford(n: int, edges: list[list[int]], src: int) -> list[int]:
    # Return distances from src (10**8 if unreachable), or [-1] on a negative cycle.
    pass
`,
  judge: {
    mode: "exact",
    fn: "bellman_ford",
    complexity: "O(n · m)",
    reference: `def bellman_ford(n: int, edges: list[list[int]], src: int) -> list[int]:
    INF = 10**8
    dist = [INF] * n
    dist[src] = 0
    for _ in range(n - 1):  # a shortest path uses at most n - 1 edges
        changed = False
        for u, v, w in edges:
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break
    for u, v, w in edges:  # still improvable: a negative cycle
        if dist[u] != INF and dist[u] + w < dist[v]:
            return [-1]
    return dist
`,
    tests: [
      { args: "3, [[0, 1, 5], [1, 0, 3], [1, 2, -1], [2, 0, 1]], 2", visible: true, note: "example 1" },
      { args: "2, [[0, 1, -1], [1, 0, -1]], 0", visible: true, note: "example 2 – negative cycle" },
      { args: "3, [[0, 1, 4]], 0", visible: true, note: "example 3 – unreachable" },
      { args: "1, [], 0", note: "one node" },
      { args: "4, [[0, 1, 1], [1, 2, -5], [0, 2, 1], [2, 3, 2]], 0", note: "a negative edge helps" },
      { args: "4, [[0, 1, 1], [2, 3, -1], [3, 2, -1]], 0", note: "an unreachable negative cycle" },
      { args: "3, [[0, 1, 2], [1, 2, 3], [2, 1, -3]], 0", note: "a zero-weight cycle" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 3000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(-1000, 1000)])\nargs = (n, edges, 0)", large: true, note: "a DAG of 500 nodes with negative edges" },
      { gen: "n = 500\nseen = set()\nedges = []\nwhile len(edges) < 3000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 1000)])\nedges.append([1, 0, -10**6])\nedges.append([0, 1, 1])\nargs = (n, edges, 0)", large: true, note: "500 nodes with a negative cycle" },
    ],
  },
  hints: [
    "Dijkstra breaks with negative edges. What if you simply relaxed every edge, many times?",
    "Relax all edges n − 1 times: after round i, every shortest path with at most i edges is correct, and a shortest path never needs more than n − 1 edges. If a further round still improves something, there's a negative cycle.",
    "dist[src] = 0\nrepeat n - 1 times: for u, v, w: if dist[u] != INF and dist[u] + w < dist[v]: update\none more pass: any improvement → return [-1]",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Bellman–Ford.** n − 1 rounds of relaxing every edge, plus one detection round. Stopping early when nothing changes often saves a lot of time."],
      code: `def bellman_ford(n: int, edges: list[list[int]], src: int) -> list[int]:
    INF = 10**8
    dist = [INF] * n
    dist[src] = 0
    for _ in range(n - 1):  # a shortest path uses at most n - 1 edges
        changed = False
        for u, v, w in edges:
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break
    for u, v, w in edges:  # still improvable: a negative cycle
        if dist[u] != INF and dist[u] + w < dist[v]:
            return [-1]
    return dist
`,
      time: "O(n · m)",
      space: "O(n)",
      why: "Slower than Dijkstra, but handles negative weights and detects negative cycles.",
    },
  ],
  vizInput: "3, [[0, 1, 5], [1, 0, 3], [1, 2, -1], [2, 0, 1]], 2",
};

export default content;
