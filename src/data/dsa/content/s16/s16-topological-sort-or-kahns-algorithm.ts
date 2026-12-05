import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-topological-sort-or-kahns-algorithm",
  story: "Getting dressed: socks before shoes, shirt before jacket. In what order can you put everything on?",
  task: [
    "The directed graph is a **DAG** (no cycles). Return a **topological order**: every node exactly once, with u before v for every edge u → v. Any valid order is accepted.",
  ],
  examples: [
    { input: "n = 6, edges = [[5, 2], [5, 0], [4, 0], [4, 1], [2, 3], [3, 1]]", output: "[5, 2, 3, 4, 1, 0]", why: "One valid order is shown." },
    { input: "n = 3, edges = []", output: "[2, 1, 0]", why: "Any order works." },
    { input: "n = 3, edges = [[0, 1], [1, 2]]", output: "[0, 1, 2]", why: "[0, 1, 2] is the only order." },
  ],
  constraints: ["1 ≤ n ≤ 500", "the graph is a DAG"],
  starter: `def topo_sort(n: int, edges: list[list[int]]) -> list[int]:
    # Return any topological order of the DAG.
    pass
`,
  judge: {
    mode: "custom",
    fn: "topo_sort",
    complexity: "O(n + m)",
    checker: `def check(args, result, expected):
    n, edges = args
    if not isinstance(result, list) or sorted(result) != list(range(n)):
        return "Return every node exactly once."
    pos = {v: i for i, v in enumerate(result)}
    for u, v in edges:
        if pos[u] > pos[v]:
            return f"Edge {u} → {v}: {u} must come before {v}."
    return True
`,
    reference: `def topo_sort(n: int, edges: list[list[int]]) -> list[int]:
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
    return order
`,
    tests: [
      { args: "6, [[5, 2], [5, 0], [4, 0], [4, 1], [2, 3], [3, 1]]", visible: true, note: "example 1" },
      { args: "3, []", visible: true, note: "example 2 – no edges" },
      { args: "3, [[0, 1], [1, 2]]", visible: true, note: "example 3 – a chain" },
      { args: "1, []", note: "one node" },
      { args: "4, [[3, 2], [2, 1], [1, 0]]", note: "a reversed chain" },
      { args: "5, [[0, 4], [1, 4], [2, 4], [3, 4]]", note: "many into one" },
      { args: "5, [[0, 1], [0, 2], [0, 3], [0, 4]]", note: "one into many" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 3000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nargs = (n, edges)", large: true, note: "500 nodes, 3,000 edges" },
      { gen: "n = 500\nargs = (n, [[i, i + 1] for i in range(n - 1)])", large: true, note: "a chain of 500" },
    ],
  },
  hints: [
    "A node with no incoming edges can safely go first.",
    "**Kahn's algorithm:** count in-degrees; start with every node of in-degree 0; repeatedly take one, output it, and lower its neighbours' in-degrees, adding any that reach 0. (A DFS that outputs nodes after finishing them, reversed, also works.)",
    "indeg = count of incoming edges\nqueue = nodes with indeg 0\nwhile queue: u = pop; order.append(u); for v in adj[u]: indeg[v] -= 1; if 0: push v",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["DFS: push a node onto a stack after all its descendants are finished; the reversed stack is a topological order."],
      code: `def topo_sort(n: int, edges: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
    seen = [False] * n
    done = []

    def go(u: int) -> None:
        seen[u] = True
        for v in adj[u]:
            if not seen[v]:
                go(v)
        done.append(u)

    for u in range(n):
        if not seen[u]:
            go(u)
    return done[::-1]
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "Elegant; recursion depth can reach n.",
    },
    {
      name: "Optimal",
      idea: ["**Kahn's algorithm (BFS on in-degrees).** No recursion, and it also detects cycles (the order comes out short)."],
      code: `def topo_sort(n: int, edges: list[list[int]]) -> list[int]:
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
    return order
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "The workhorse for dependency problems.",
    },
  ],
  vizInput: "6, [[5, 2], [5, 0], [4, 0], [4, 1], [2, 3], [3, 1]]",
};

export default content;
