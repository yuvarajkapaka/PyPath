import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-traversal-techniques",
  story: "Exploring a cave network from the entrance: once room by room in widening rings, once following each tunnel to its end.",
  task: [
    "`adj[u]` lists the neighbours of node u (an undirected graph), in the order to try them. Starting from node 0, return `[bfs_order, dfs_order]`:",
    "the order nodes are first visited by **BFS**, and by a **recursive-style DFS** (visit a node, then each unvisited neighbour in list order). Only nodes reachable from 0 appear.",
  ],
  examples: [
    { input: "adj = [[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]]", output: "[[0, 1, 2, 3, 4], [0, 1, 3, 2, 4]]", why: "BFS 0 1 2 3 4; DFS 0 1 3 2 4." },
    { input: "adj = [[1, 2, 3], [0], [0, 4], [0], [2]]", output: "[[0, 1, 2, 3, 4], [0, 1, 2, 4, 3]]", why: "BFS 0 1 2 3 4; DFS 0 1 2 4 3." },
    { input: "adj = [[]]", output: "[[0], [0]]", why: "One node: [[0], [0]]." },
  ],
  constraints: ["1 ≤ n ≤ 600", "up to 2000 edges"],
  starter: `def bfs_and_dfs(adj: list[list[int]]) -> list[list[int]]:
    # Return [BFS order, DFS order] from node 0.
    pass
`,
  judge: {
    mode: "exact",
    fn: "bfs_and_dfs",
    complexity: "O(n + m)",
    reference: `def bfs_and_dfs(adj: list[list[int]]) -> list[list[int]]:
    from collections import deque

    n = len(adj)
    seen = [False] * n
    seen[0] = True
    bfs = []
    queue = deque([0])
    while queue:
        u = queue.popleft()
        bfs.append(u)
        for v in adj[u]:
            if not seen[v]:
                seen[v] = True
                queue.append(v)
    seen = [False] * n
    dfs = []
    stack = [0]
    while stack:  # visit on pop; push neighbours reversed so the first one is handled first
        u = stack.pop()
        if seen[u]:
            continue
        seen[u] = True
        dfs.append(u)
        for v in reversed(adj[u]):
            if not seen[v]:
                stack.append(v)
    return [bfs, dfs]
`,
    tests: [
      { args: "[[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]]", visible: true, note: "example 1" },
      { args: "[[1, 2, 3], [0], [0, 4], [0], [2]]", visible: true, note: "example 2" },
      { args: "[[]]", visible: true, note: "example 3 – one node" },
      { args: "[[1], [0], [3], [2]]", note: "an unreachable part" },
      { args: "[[2, 1], [0, 2], [1, 0]]", note: "a triangle, neighbours in a different order" },
      { args: "[[1], [0, 2], [1, 3], [2]]", note: "a path" },
      { args: "[[1, 2, 3, 4], [0], [0], [0], [0]]", note: "a star" },
      { gen: "n = 600\nseen = set()\nedges = []\nfor v in range(1, n):\n    u = random.randrange(v)\n    seen.add((u, v))\n    edges.append([u, v])\nwhile len(edges) < 1500:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nadj = [[] for _ in range(n)]\nfor u, v in edges:\n    adj[u].append(v)\n    adj[v].append(u)\nargs = (adj,)", large: true, note: "600 nodes, connected" },
      { gen: "n = 600\nargs = ([[v for v in (i - 1, i + 1) if 0 <= v < n] for i in range(n)],)", large: true, note: "a path of 600 nodes" },
    ],
  },
  hints: [
    "BFS uses a queue; DFS goes deep first. Both need a visited list.",
    "For BFS mark nodes when you enqueue them. For DFS without recursion (the graph can be deep), pop a node, skip it if already visited, record it, and push its neighbours **in reverse** so the first neighbour is popped first.",
    "BFS: queue = [0]; pop, record, enqueue unseen neighbours (mark on enqueue)\nDFS: stack = [0]; pop; if seen: skip; mark, record; push reversed(adj[u])",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["BFS with a queue and DFS with real recursion."],
      code: `def bfs_and_dfs(adj: list[list[int]]) -> list[list[int]]:
    from collections import deque

    n = len(adj)
    seen = [False] * n
    seen[0] = True
    bfs, queue = [], deque([0])
    while queue:
        u = queue.popleft()
        bfs.append(u)
        for v in adj[u]:
            if not seen[v]:
                seen[v] = True
                queue.append(v)
    seen = [False] * n
    dfs = []

    def go(u: int) -> None:
        seen[u] = True
        dfs.append(u)
        for v in adj[u]:
            if not seen[v]:
                go(v)

    go(0)
    return [bfs, dfs]
`,
      time: "O(n + m)",
      space: "O(n) (recursion as deep as the graph)",
      why: "The textbook DFS. Fine here, but a path of a few thousand nodes would exceed Python's recursion limit.",
    },
    {
      name: "Optimal",
      idea: ["**BFS with a queue, DFS with an explicit stack.** Visiting on pop and pushing neighbours in reverse reproduces the recursive order exactly, with no depth limit."],
      code: `def bfs_and_dfs(adj: list[list[int]]) -> list[list[int]]:
    from collections import deque

    n = len(adj)
    seen = [False] * n
    seen[0] = True
    bfs = []
    queue = deque([0])
    while queue:
        u = queue.popleft()
        bfs.append(u)
        for v in adj[u]:
            if not seen[v]:
                seen[v] = True
                queue.append(v)
    seen = [False] * n
    dfs = []
    stack = [0]
    while stack:  # visit on pop; push neighbours reversed so the first one is handled first
        u = stack.pop()
        if seen[u]:
            continue
        seen[u] = True
        dfs.append(u)
        for v in reversed(adj[u]):
            if not seen[v]:
                stack.append(v)
    return [bfs, dfs]
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "Both traversals, safe on deep graphs.",
    },
  ],
  vizInput: "[[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]]",
};

export default content;
