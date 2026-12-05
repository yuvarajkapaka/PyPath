import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-detect-a-cycle-in-a-directed-graph",
  story: "A build system with tasks that depend on each other: is there a circular dependency that can never be satisfied?",
  task: [
    "Return `True` if the **directed** graph contains a cycle.",
  ],
  examples: [
    { input: "n = 4, edges = [[0, 1], [1, 2], [2, 3], [3, 1]]", output: "True", why: "A cycle." },
    { input: "n = 4, edges = [[0, 1], [0, 2], [1, 3], [2, 3]]", output: "False", why: "Two paths meet at 3, but no cycle." },
    { input: "n = 2, edges = [[0, 1], [1, 0]]", output: "True", why: "A cycle." },
  ],
  constraints: ["1 ≤ n ≤ 500"],
  starter: `def has_cycle_directed(n: int, edges: list[list[int]]) -> bool:
    # Return True if the directed graph has a cycle.
    pass
`,
  judge: {
    mode: "exact",
    fn: "has_cycle_directed",
    complexity: "O(n + m)",
    reference: `def has_cycle_directed(n: int, edges: list[list[int]]) -> bool:
    indeg = [0] * n
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    queue = [u for u in range(n) if indeg[u] == 0]
    order = []
    while queue:
        u = queue.pop()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    return len(order) < n  # nodes on a cycle never reach in-degree 0
`,
    tests: [
      { args: "4, [[0, 1], [1, 2], [2, 3], [3, 1]]", visible: true, note: "example 1" },
      { args: "4, [[0, 1], [0, 2], [1, 3], [2, 3]]", visible: true, note: "example 2 – a diamond" },
      { args: "2, [[0, 1], [1, 0]]", visible: true, note: "example 3" },
      { args: "1, []", note: "one node" },
      { args: "3, []", note: "no edges" },
      { args: "3, [[0, 1], [1, 2], [2, 0]]", note: "a triangle" },
      { args: "5, [[0, 1], [1, 2], [3, 4], [4, 3]]", note: "a cycle in another component" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 3000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nargs = (n, edges)", large: true, note: "a DAG of 500 nodes" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 3000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nu, v = edges[0]\nedges.append([v, u])\nargs = (n, edges)", large: true, note: "the same with one edge reversed" },
    ],
  },
  hints: [
    "In an undirected graph any visited neighbour (except the parent) means a cycle. Here a diamond revisits a node without a cycle. What's different about a real cycle?",
    "A cycle means you meet a node that is **still on the current DFS path** (track an 'on path' flag). Or use Kahn's algorithm: if some nodes never reach in-degree 0, they lie on a cycle.",
    "Kahn: process in-degree-0 nodes; return len(order) < n\nDFS: state 0 = new, 1 = on the path, 2 = done; reaching a state-1 node = cycle",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["DFS with three states: unvisited, on the current path, finished."],
      code: `def has_cycle_directed(n: int, edges: list[list[int]]) -> bool:
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
    state = [0] * n  # 0 new, 1 on the current path, 2 finished

    def go(u: int) -> bool:
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1 or (state[v] == 0 and go(v)):
                return True
        state[u] = 2
        return False

    return any(state[u] == 0 and go(u) for u in range(n))
`,
      time: "O(n + m)",
      space: "O(n)",
      why: "The classic path-tracking DFS.",
    },
    {
      name: "Optimal",
      idea: ["**Kahn's algorithm.** If the topological order can't include every node, the leftovers sit on a cycle."],
      code: `def has_cycle_directed(n: int, edges: list[list[int]]) -> bool:
    indeg = [0] * n
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    queue = [u for u in range(n) if indeg[u] == 0]
    order = []
    while queue:
        u = queue.pop()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    return len(order) < n  # nodes on a cycle never reach in-degree 0
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "No recursion.",
    },
  ],
  vizInput: "4, [[0, 1], [1, 2], [2, 3], [3, 1]]",
};

export default content;
