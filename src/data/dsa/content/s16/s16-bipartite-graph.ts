import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-bipartite-graph",
  story: "Splitting party guests into two rooms so that no two people who dislike each other share a room.",
  task: [
    "Return `True` if the undirected graph can be **2-coloured**: every edge joins nodes of different colours. The graph may be disconnected.",
  ],
  examples: [
    { input: "n = 4, edges = [[0, 1], [1, 2], [2, 3], [3, 0]]", output: "True", why: "Colour 0, 2 red and 1, 3 blue." },
    { input: "n = 3, edges = [[0, 1], [1, 2], [2, 0]]", output: "False", why: "An odd cycle can't be 2-coloured." },
    { input: "n = 5, edges = [[0, 1], [2, 3], [3, 4], [4, 2]]", output: "False", why: "A pair and a triangle: False." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ edges ≤ 2 × 10⁵"],
  starter: `def is_bipartite(n: int, edges: list[list[int]]) -> bool:
    # Return True if the graph is bipartite.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_bipartite",
    complexity: "O(n + m)",
    reference: `def is_bipartite(n: int, edges: list[list[int]]) -> bool:
    from collections import deque

    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    color = [-1] * n
    for s in range(n):
        if color[s] != -1:
            continue
        color[s] = 0
        queue = deque([s])
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    queue.append(v)
                elif color[v] == color[u]:
                    return False
    return True
`,
    tests: [
      { args: "4, [[0, 1], [1, 2], [2, 3], [3, 0]]", visible: true, note: "example 1" },
      { args: "3, [[0, 1], [1, 2], [2, 0]]", visible: true, note: "example 2 – odd cycle" },
      { args: "5, [[0, 1], [2, 3], [3, 4], [4, 2]]", visible: true, note: "example 3" },
      { args: "1, []", note: "one node" },
      { args: "4, []", note: "no edges" },
      { args: "6, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]", note: "an even cycle" },
      { args: "5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]", note: "an odd cycle of five" },
      { gen: "n = 10**5\nside = [random.randint(0, 1) for _ in range(n)]\nedges = set()\nwhile len(edges) < 2 * 10**5:\n    u, v = random.randrange(n), random.randrange(n)\n    if side[u] != side[v]:\n        edges.add((min(u, v), max(u, v)))\nargs = (n, [list(e) for e in edges])", large: true, note: "100,000 nodes, bipartite" },
      { gen: "n = 100000\nseen = set()\nedges = []\nwhile len(edges) < 200000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "100,000 random nodes" },
    ],
  },
  hints: [
    "Try colouring: give a node colour 0, then all its neighbours colour 1, their neighbours colour 0, …",
    "BFS (or DFS) colouring each component. If you ever find an edge whose two ends got the same colour, it's impossible.",
    "color = [-1] * n\nfor each uncoloured s: color[s] = 0; BFS\n    uncoloured neighbour: opposite colour\n    same colour: return False\nreturn True",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**BFS 2-colouring per component.** A graph is bipartite exactly when it has no odd cycle, and the colouring finds one if it exists."],
      code: `def is_bipartite(n: int, edges: list[list[int]]) -> bool:
    from collections import deque

    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    color = [-1] * n
    for s in range(n):
        if color[s] != -1:
            continue
        color[s] = 0
        queue = deque([s])
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    queue.append(v)
                elif color[v] == color[u]:
                    return False
    return True
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "One traversal.",
    },
  ],
  vizInput: "4, [[0, 1], [1, 2], [2, 3], [3, 0]]",
};

export default content;
