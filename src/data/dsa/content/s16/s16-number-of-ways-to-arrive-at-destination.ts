import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-number-of-ways-to-arrive-at-destination",
  story: "A city's road network: in how many different ways can you drive from 0 to n − 1 in the shortest possible time?",
  task: [
    "An undirected graph has roads `[u, v, time]`. Return the number of different **shortest-time** routes from node 0 to node n − 1, modulo 10⁹ + 7.",
  ],
  examples: [
    { input: "n = 7, roads = [[0, 6, 7], [0, 1, 2], [1, 2, 3], [1, 3, 3], [6, 3, 3], [3, 5, 1], [6, 5, 1], [2, 5, 1], [0, 4, 5], [4, 6, 2]]", output: "4", why: "The shortest time is 7, reached in 4 ways." },
    { input: "n = 2, roads = [[1, 0, 10]]", output: "1", why: "One road: 1." },
    { input: "n = 4, roads = [[0, 1, 1], [0, 2, 1], [1, 3, 1], [2, 3, 1]]", output: "2", why: "A diamond: 2." },
  ],
  constraints: ["1 ≤ n ≤ 200", "1 ≤ time ≤ 10⁹", "the graph is connected"],
  starter: `def count_paths(n: int, roads: list[list[int]]) -> int:
    # Count shortest routes from 0 to n - 1, mod 1e9 + 7.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_paths",
    complexity: "O(m log n)",
    reference: `def count_paths(n: int, roads: list[list[int]]) -> int:
    import heapq

    MOD = 10**9 + 7
    adj = [[] for _ in range(n)]
    for u, v, t in roads:
        adj[u].append((v, t))
        adj[v].append((u, t))
    dist = [float("inf")] * n
    ways = [0] * n
    dist[0], ways[0] = 0, 1
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, t in adj[u]:
            if d + t < dist[v]:  # a strictly better route: start counting again
                dist[v] = d + t
                ways[v] = ways[u]
                heapq.heappush(heap, (dist[v], v))
            elif d + t == dist[v]:  # another route of the same length
                ways[v] = (ways[v] + ways[u]) % MOD
    return ways[n - 1] % MOD
`,
    tests: [
      { args: "7, [[0, 6, 7], [0, 1, 2], [1, 2, 3], [1, 3, 3], [6, 3, 3], [3, 5, 1], [6, 5, 1], [2, 5, 1], [0, 4, 5], [4, 6, 2]]", visible: true, note: "example 1" },
      { args: "2, [[1, 0, 10]]", visible: true, note: "example 2" },
      { args: "4, [[0, 1, 1], [0, 2, 1], [1, 3, 1], [2, 3, 1]]", visible: true, note: "example 3 – a diamond" },
      { args: "1, []", note: "one node" },
      { args: "3, [[0, 1, 1], [1, 2, 1], [0, 2, 2]]", note: "a direct road ties" },
      { args: "3, [[0, 1, 1], [1, 2, 1], [0, 2, 3]]", note: "the direct road loses" },
      { args: "4, [[0, 1, 1], [0, 2, 1], [1, 2, 1], [1, 3, 1], [2, 3, 1]]", note: "a cross link" },
      { gen: "n = 200\nroads = []\nfor layer in range(0, 198, 2):\n    a, b = layer + 1, layer + 2\n    prev = [layer] if layer == 0 else [layer - 1, layer]\n    for p in prev:\n        roads += [[p, a, 1], [p, b, 1]]\nroads += [[197, 199, 1], [198, 199, 1]]\nargs = (n, roads)", large: true, note: "a ladder with 2^99 shortest routes" },
      { gen: "n = 200\nseen = set()\nedges = []\nfor v in range(1, n):\n    u = random.randrange(v)\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 3)])\nwhile len(edges) < 3000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 3)])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "200 nodes, small travel times" },
    ],
  },
  hints: [
    "First you need shortest times (Dijkstra). How can you count routes along the way?",
    "Keep `ways[v]`. When you find a strictly shorter time to v, set `ways[v] = ways[u]`; when you find an equally short time, add `ways[u]`. Work modulo 10⁹ + 7.",
    "Dijkstra; ways[0] = 1\nshorter: dist[v] = d + t; ways[v] = ways[u]; push\nequal: ways[v] += ways[u]",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Dijkstra with path counting.** Nodes are settled in order of distance, so by the time u is popped, `ways[u]` already counts all of its shortest routes."],
      code: `def count_paths(n: int, roads: list[list[int]]) -> int:
    import heapq

    MOD = 10**9 + 7
    adj = [[] for _ in range(n)]
    for u, v, t in roads:
        adj[u].append((v, t))
        adj[v].append((u, t))
    dist = [float("inf")] * n
    ways = [0] * n
    dist[0], ways[0] = 0, 1
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, t in adj[u]:
            if d + t < dist[v]:  # a strictly better route: start counting again
                dist[v] = d + t
                ways[v] = ways[u]
                heapq.heappush(heap, (dist[v], v))
            elif d + t == dist[v]:  # another route of the same length
                ways[v] = (ways[v] + ways[u]) % MOD
    return ways[n - 1] % MOD
`,
      time: "O(m log n)",
      space: "O(n + m)",
      why: "Dijkstra can carry extra information along with distances.",
    },
  ],
  vizInput: "4, [[0, 1, 1], [0, 2, 1], [1, 3, 1], [2, 3, 1]]",
};

export default content;
