import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-find-the-mst-weight",
  story: "The power company from the lesson: what's the least total cable needed to connect every village?",
  task: [
    "A **connected** undirected graph has `n` nodes and edges `[u, v, w]`. Return the total weight of its **minimum spanning tree**.",
  ],
  examples: [
    { input: "n = 4, edges = [[0, 1, 1], [1, 2, 2], [0, 2, 3], [2, 3, 4]]", output: "7", why: "1 + 2 + 4 = 7." },
    { input: "n = 3, edges = [[0, 1, 5], [1, 2, 3], [0, 2, 1]]", output: "4", why: "Drop the heaviest edge: 4." },
    { input: "n = 1, edges = []", output: "0", why: "One node: 0." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "n − 1 ≤ edges ≤ 2 × 10⁵", "1 ≤ w ≤ 10⁴"],
  starter: `def mst_weight(n: int, edges: list[list[int]]) -> int:
    # Return the minimum spanning tree's total weight.
    pass
`,
  judge: {
    mode: "exact",
    fn: "mst_weight",
    complexity: "O(m log m)",
    reference: `def mst_weight(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))
    size = [1] * n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru == rv:
            continue
        if size[ru] < size[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        size[ru] += size[rv]
        total += w
    return total
`,
    tests: [
      { args: "4, [[0, 1, 1], [1, 2, 2], [0, 2, 3], [2, 3, 4]]", visible: true, note: "example 1" },
      { args: "3, [[0, 1, 5], [1, 2, 3], [0, 2, 1]]", visible: true, note: "example 2" },
      { args: "1, []", visible: true, note: "example 3" },
      { args: "2, [[0, 1, 7]]", note: "one edge" },
      { args: "2, [[0, 1, 7], [0, 1, 2]]", note: "parallel edges" },
      { args: "4, [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1], [0, 2, 1]]", note: "all weights equal" },
      { args: "5, [[0, 1, 10], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 2, 2]]", note: "a star plus one" },
      { gen: "n = 100000\nseen = set()\nedges = []\nfor v in range(1, n):\n    u = random.randrange(v)\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 10000)])\nwhile len(edges) < 200000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 10000)])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "100,000 nodes, 200,000 edges" },
      { gen: "n = 2000\nseen = set()\nedges = []\nfor v in range(1, n):\n    u = random.randrange(v)\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 10000)])\nwhile len(edges) < 20000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v, random.randint(1, 10000)])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "2,000 nodes, dense" },
    ],
  },
  hints: [
    "Greedy works: the cheapest edge that doesn't create a cycle is always safe to take.",
    "Kruskal: sort edges by weight; use a disjoint set to skip edges whose ends are already connected. (Prim with a min-heap works too.)",
    "for (u, v, w) in sorted edges:\n    if find(u) != find(v): union; total += w\nreturn total",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Prim's algorithm: grow a tree from node 0 with a min-heap of edges leaving it."],
      code: `def mst_weight(n: int, edges: list[list[int]]) -> int:
    import heapq

    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((w, v))
        adj[v].append((w, u))
    in_tree = [False] * n
    heap = [(0, 0)]
    total = 0
    while heap:
        w, u = heapq.heappop(heap)
        if in_tree[u]:
            continue
        in_tree[u] = True
        total += w
        for e in adj[u]:
            if not in_tree[e[1]]:
                heapq.heappush(heap, e)
    return total
`,
      time: "O(m log m)",
      space: "O(n + m)",
      why: "Equally fast; nicer for dense graphs given as adjacency lists.",
    },
    {
      name: "Optimal",
      idea: ["**Kruskal with a disjoint set.** Sort once, then each edge costs nearly O(1)."],
      code: `def mst_weight(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))
    size = [1] * n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru == rv:
            continue
        if size[ru] < size[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        size[ru] += size[rv]
        total += w
    return total
`,
      time: "O(m log m)",
      space: "O(n)",
      why: "Short, and the DSU is reusable everywhere.",
    },
  ],
  vizInput: "4, [[0, 1, 1], [1, 2, 2], [0, 2, 3], [2, 3, 4]]",
};

export default content;
