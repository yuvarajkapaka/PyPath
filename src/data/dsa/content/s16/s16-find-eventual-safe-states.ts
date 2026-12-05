import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-find-eventual-safe-states",
  story: "In a maze of one-way corridors, a room is safe if every route from it eventually reaches a dead end instead of looping forever.",
  task: [
    "`graph[u]` lists the nodes u points to. A node is **safe** if every path starting from it ends at a node with no outgoing edges (a terminal node). Return all safe nodes in increasing order.",
  ],
  examples: [
    { input: "graph = [[1, 2], [2, 3], [5], [0], [5], [], []]", output: "[2, 4, 5, 6]", why: "0, 1, 3 can loop; 2, 4, 5, 6 are safe." },
    { input: "graph = [[1, 2, 3, 4], [1, 2], [3, 4], [0, 4], []]", output: "[4]", why: "Only 4 is safe." },
    { input: "graph = [[]]", output: "[0]", why: "One terminal node: [0]." },
  ],
  constraints: ["1 ≤ n ≤ 500"],
  starter: `def eventual_safe_nodes(graph: list[list[int]]) -> list[int]:
    # Return the safe nodes, sorted.
    pass
`,
  judge: {
    mode: "exact",
    fn: "eventual_safe_nodes",
    complexity: "O(n + m)",
    reference: `def eventual_safe_nodes(graph: list[list[int]]) -> list[int]:
    n = len(graph)
    rev = [[] for _ in range(n)]
    out = [len(graph[u]) for u in range(n)]
    for u in range(n):
        for v in graph[u]:
            rev[v].append(u)
    queue = [u for u in range(n) if out[u] == 0]  # terminal nodes are safe
    safe = [False] * n
    while queue:
        v = queue.pop()
        safe[v] = True
        for u in rev[v]:
            out[u] -= 1
            if out[u] == 0:  # every edge of u leads to a safe node
                queue.append(u)
    return [u for u in range(n) if safe[u]]
`,
    tests: [
      { args: "[[1, 2], [2, 3], [5], [0], [5], [], []]", visible: true, note: "example 1" },
      { args: "[[1, 2, 3, 4], [1, 2], [3, 4], [0, 4], []]", visible: true, note: "example 2" },
      { args: "[[]]", visible: true, note: "example 3" },
      { args: "[[0]]", note: "a self loop" },
      { args: "[[1], [2], []]", note: "a chain" },
      { args: "[[1], [0], []]", note: "a 2-cycle and a terminal" },
      { args: "[[], [0, 2], [3], [2]]", note: "1 can reach a loop" },
      { gen: "n = 500\nseen = set()\nedges = []\nwhile len(edges) < 1200:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\ngraph = [[] for _ in range(n)]\nfor u, v in edges:\n    graph[u].append(v)\nargs = (graph,)", large: true, note: "500 nodes, 1,200 edges" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 2000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\ngraph = [[] for _ in range(n)]\nfor u, v in edges:\n    graph[u].append(v)\nargs = (graph,)", large: true, note: "a DAG: everything is safe" },
    ],
  },
  hints: [
    "A node is unsafe exactly when it can reach a cycle.",
    "Reverse every edge and run Kahn's algorithm on **out-degrees**: terminal nodes are safe; a node becomes safe once all its outgoing edges lead to safe nodes. (Or use cycle-detecting DFS: nodes not on or leading to a cycle are safe.)",
    "rev = reversed graph; out = out-degree\nqueue = terminal nodes\npop v: safe; for u in rev[v]: out[u] -= 1; if 0: push u\nreturn sorted safe nodes",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Cycle-detecting DFS; nodes that finish without touching a cycle are safe."],
      code: `def eventual_safe_nodes(graph: list[list[int]]) -> list[int]:
    n = len(graph)
    state = [0] * n  # 0 new, 1 on path / unsafe, 2 safe

    def safe(u: int) -> bool:
        if state[u]:
            return state[u] == 2
        state[u] = 1
        for v in graph[u]:
            if not safe(v):
                return False
        state[u] = 2
        return True

    return [u for u in range(n) if safe(u)]
`,
      time: "O(n + m)",
      space: "O(n)",
      why: "Neat; nodes left in state 1 are on or lead to a cycle.",
    },
    {
      name: "Optimal",
      idea: ["**Kahn's algorithm on the reversed graph.** Safety spreads backwards from the terminal nodes."],
      code: `def eventual_safe_nodes(graph: list[list[int]]) -> list[int]:
    n = len(graph)
    rev = [[] for _ in range(n)]
    out = [len(graph[u]) for u in range(n)]
    for u in range(n):
        for v in graph[u]:
            rev[v].append(u)
    queue = [u for u in range(n) if out[u] == 0]  # terminal nodes are safe
    safe = [False] * n
    while queue:
        v = queue.pop()
        safe[v] = True
        for u in rev[v]:
            out[u] -= 1
            if out[u] == 0:  # every edge of u leads to a safe node
                queue.append(u)
    return [u for u in range(n) if safe[u]]
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "No recursion.",
    },
  ],
  vizInput: "[[1, 2], [2, 3], [5], [0], [5], [], []]",
};

export default content;
