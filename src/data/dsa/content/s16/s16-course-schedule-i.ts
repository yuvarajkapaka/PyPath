import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-course-schedule-i",
  story: "A student plans which courses to take, where some courses require others first. Can they finish everything?",
  task: [
    "There are `n` courses. Each `[a, b]` in `prerequisites` means course **b must be taken before a**. Return `True` if all courses can be completed.",
  ],
  examples: [
    { input: "n = 2, prerequisites = [[1, 0]]", output: "True", why: "Take 0 before 1: True." },
    { input: "n = 2, prerequisites = [[1, 0], [0, 1]]", output: "False", why: "Each needs the other: False." },
    { input: "n = 4, prerequisites = [[1, 0], [2, 1], [3, 2]]", output: "True", why: "A chain: True." },
  ],
  constraints: ["1 ≤ n ≤ 500"],
  starter: `def can_finish(n: int, prerequisites: list[list[int]]) -> bool:
    # Return True if every course can be completed.
    pass
`,
  judge: {
    mode: "exact",
    fn: "can_finish",
    complexity: "O(n + m)",
    reference: `def can_finish(n: int, prerequisites: list[list[int]]) -> bool:
    edges = [[b, a] for a, b in prerequisites]  # b → a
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
    return len(order) == n
`,
    tests: [
      { args: "2, [[1, 0]]", visible: true, note: "example 1" },
      { args: "2, [[1, 0], [0, 1]]", visible: true, note: "example 2 – a cycle" },
      { args: "4, [[1, 0], [2, 1], [3, 2]]", visible: true, note: "example 3" },
      { args: "1, []", note: "one course" },
      { args: "3, []", note: "no prerequisites" },
      { args: "3, [[0, 1], [1, 2], [2, 0]]", note: "a 3-cycle" },
      { args: "4, [[1, 0], [2, 0], [3, 1], [3, 2]]", note: "a diamond" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 2500:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nargs = (n, [[v, u] for u, v in edges])", large: true, note: "500 courses, possible" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 2500:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nu, v = edges[0]\nedges.append([v, u])\nargs = (n, [[v, u] for u, v in edges])", large: true, note: "500 courses, one circular requirement" },
    ],
  },
  hints: [
    "The courses and requirements form a directed graph. When is finishing impossible?",
    "Exactly when there's a cycle. Run Kahn's algorithm (edges b → a) and check whether every course gets taken.",
    "build edges b → a; Kahn's algorithm\nreturn number of courses taken == n",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Cycle detection with Kahn's algorithm.** Taking courses with no remaining prerequisites is exactly topological sorting."],
      code: `def can_finish(n: int, prerequisites: list[list[int]]) -> bool:
    edges = [[b, a] for a, b in prerequisites]  # b → a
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
    return len(order) == n
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "A real-world face of topological sort.",
    },
  ],
  vizInput: "4, [[1, 0], [2, 1], [3, 2]]",
};

export default content;
