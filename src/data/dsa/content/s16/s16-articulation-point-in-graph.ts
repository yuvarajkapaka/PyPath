import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-articulation-point-in-graph",
  story: "Which routers in a network are single points of failure, so that if one goes down the network splits?",
  task: [
    "An undirected graph has `n` nodes and `edges`. An **articulation point** is a node whose removal (with its edges) increases the number of connected components. Return all of them in increasing order, or `[]` if there are none.",
    "Graphs can be deep, so a recursive DFS may exceed Python's recursion limit: use an explicit stack that remembers where each node is in its neighbour list.",
  ],
  examples: [
    { input: "n = 5, edges = [[0, 1], [1, 4], [2, 4], [3, 4], [2, 3]]", output: "[1, 4]", why: "Removing 1 cuts off 0; removing 4 cuts off {2, 3}: [1, 4]." },
    { input: "n = 3, edges = [[0, 1], [1, 2], [2, 0]]", output: "[]", why: "A triangle: []." },
    { input: "n = 3, edges = [[0, 1], [1, 2]]", output: "[1]", why: "A path: [1]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁴", "0 ≤ edges ≤ 3 × 10⁴", "no repeated edges"],
  starter: `def articulation_points(n: int, edges: list[list[int]]) -> list[int]:
    # Return the articulation points, sorted.
    pass
`,
  judge: {
    mode: "exact",
    fn: "articulation_points",
    complexity: "O(n + m)",
    reference: `def articulation_points(n: int, edges: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    tin = [-1] * n
    low = [0] * n
    is_cut = [False] * n
    timer = 0
    for s in range(n):
        if tin[s] != -1:
            continue
        tin[s] = low[s] = timer
        timer += 1
        root_children = 0
        stack = [(s, -1, 0)]  # node, DFS parent, next neighbour index
        while stack:
            u, parent, i = stack[-1]
            if i < len(adj[u]):
                stack[-1] = (u, parent, i + 1)
                v = adj[u][i]
                if v == parent:
                    continue
                if tin[v] == -1:
                    tin[v] = low[v] = timer
                    timer += 1
                    if u == s:
                        root_children += 1
                    stack.append((v, u, 0))
                else:
                    low[u] = min(low[u], tin[v])
            else:
                stack.pop()
                if stack:
                    p = stack[-1][0]
                    low[p] = min(low[p], low[u])
                    if p != s and low[u] >= tin[p]:  # u's subtree can't bypass p
                        is_cut[p] = True
        if root_children > 1:  # the root is a cut point only with 2+ DFS children
            is_cut[s] = True
    return [u for u in range(n) if is_cut[u]]
`,
    tests: [
      { args: "5, [[0, 1], [1, 4], [2, 4], [3, 4], [2, 3]]", visible: true, note: "example 1" },
      { args: "3, [[0, 1], [1, 2], [2, 0]]", visible: true, note: "example 2" },
      { args: "3, [[0, 1], [1, 2]]", visible: true, note: "example 3" },
      { args: "1, []", note: "one node" },
      { args: "2, [[0, 1]]", note: "one edge: no cut points" },
      { args: "5, [[0, 1], [0, 2], [0, 3], [0, 4]]", note: "a star: the centre" },
      { args: "7, [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 5], [5, 3], [6, 0]]", note: "two triangles and a leaf" },
      { args: "6, [[0, 1], [2, 3], [3, 4]]", note: "a disconnected graph" },
      { gen: "n = 10000\nseen = set()\nedges = []\nwhile len(edges) < 20000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "10,000 nodes, 20,000 edges" },
      { gen: "n = 10**4\nedges = [[i, i + 1] for i in range(n - 1)]\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "a path of 10,000" },
    ],
  },
  hints: [
    "A non-root node u is critical if some DFS child's subtree has no back edge reaching **above** u. The root is special.",
    "Use the same `tin` / `low` values as for bridges. For a non-root u with child v: u is an articulation point if `low[v] >= tin[u]` (note ≥, not >). The DFS root is one only if it has two or more DFS children.",
    "low-link DFS (explicit stack)\nnon-root p with child u: low[u] >= tin[p] → p is a cut point\nroot: cut point iff ≥ 2 DFS children",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Remove each node in turn and count components."],
      code: `def articulation_points(n: int, edges: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    def components(skip: int) -> int:
        seen = [False] * n
        if skip >= 0:
            seen[skip] = True
        count = 0
        for s in range(n):
            if seen[s]:
                continue
            count += 1
            seen[s] = True
            stack = [s]
            while stack:
                u = stack.pop()
                for v in adj[u]:
                    if not seen[v]:
                        seen[v] = True
                        stack.append(v)
        return count

    base = components(-1) if n else 0
    out = []
    for u in range(n):
        # removing u also removes u's own component if u was alone
        if components(u) > base - (1 if not adj[u] else 0):
            out.append(u)
    return out
`,
      time: "O(n · (n + m))",
      space: "O(n + m)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Tarjan's low-link DFS**, with `≥` for non-root nodes and the 'two or more children' rule for the root."],
      code: `def articulation_points(n: int, edges: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    tin = [-1] * n
    low = [0] * n
    is_cut = [False] * n
    timer = 0
    for s in range(n):
        if tin[s] != -1:
            continue
        tin[s] = low[s] = timer
        timer += 1
        root_children = 0
        stack = [(s, -1, 0)]  # node, DFS parent, next neighbour index
        while stack:
            u, parent, i = stack[-1]
            if i < len(adj[u]):
                stack[-1] = (u, parent, i + 1)
                v = adj[u][i]
                if v == parent:
                    continue
                if tin[v] == -1:
                    tin[v] = low[v] = timer
                    timer += 1
                    if u == s:
                        root_children += 1
                    stack.append((v, u, 0))
                else:
                    low[u] = min(low[u], tin[v])
            else:
                stack.pop()
                if stack:
                    p = stack[-1][0]
                    low[p] = min(low[p], low[u])
                    if p != s and low[u] >= tin[p]:  # u's subtree can't bypass p
                        is_cut[p] = True
        if root_children > 1:  # the root is a cut point only with 2+ DFS children
            is_cut[s] = True
    return [u for u in range(n) if is_cut[u]]
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "One traversal finds every single point of failure.",
    },
  ],
  vizInput: "5, [[0, 1], [1, 4], [2, 4], [3, 4], [2, 3]]",
};

export default content;
