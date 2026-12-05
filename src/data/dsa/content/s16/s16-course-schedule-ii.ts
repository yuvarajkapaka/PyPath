import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-course-schedule-ii",
  story: "The same student now wants an actual timetable: an order to take every course in.",
  task: [
    "`[a, b]` means course **b before a**. Return an order to take all `n` courses, or `[]` if that's impossible. Any valid order is accepted.",
  ],
  examples: [
    { input: "n = 2, prerequisites = [[1, 0]]", output: "[0, 1]", why: "0 before 1: [0, 1]." },
    { input: "n = 4, prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]", output: "[0, 2, 1, 3]", why: "One valid order is shown." },
    { input: "n = 2, prerequisites = [[0, 1], [1, 0]]", output: "[]", why: "A cycle: []." },
  ],
  constraints: ["1 ≤ n ≤ 500"],
  starter: `def find_order(n: int, prerequisites: list[list[int]]) -> list[int]:
    # Return a valid course order, or [] if impossible.
    pass
`,
  judge: {
    mode: "custom",
    fn: "find_order",
    complexity: "O(n + m)",
    checker: `def check(args, result, expected):
    n, pre = args
    if expected == []:
        return result == [] or "These courses can't all be finished (there's a cycle), so return []."
    if not isinstance(result, list) or sorted(result) != list(range(n)):
        return "Return every course exactly once."
    pos = {v: i for i, v in enumerate(result)}
    for a, b in pre:
        if pos[b] > pos[a]:
            return f"Course {b} must come before course {a}."
    return True
`,
    reference: `def find_order(n: int, prerequisites: list[list[int]]) -> list[int]:
    edges = [[b, a] for a, b in prerequisites]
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
    return order if len(order) == n else []
`,
    tests: [
      { args: "2, [[1, 0]]", visible: true, note: "example 1" },
      { args: "4, [[1, 0], [2, 0], [3, 1], [3, 2]]", visible: true, note: "example 2" },
      { args: "2, [[0, 1], [1, 0]]", visible: true, note: "example 3 – a cycle" },
      { args: "1, []", note: "one course" },
      { args: "3, []", note: "no prerequisites" },
      { args: "3, [[0, 1], [1, 2]]", note: "a reversed chain" },
      { args: "4, [[1, 0], [2, 1], [1, 2]]", note: "a cycle further down" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 2500:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nargs = (n, [[v, u] for u, v in edges])", large: true, note: "500 courses, possible" },
      { gen: "n = 500\norder = list(range(n))\nrandom.shuffle(order)\npos = {v: i for i, v in enumerate(order)}\ndef dag_ok(u, v):\n    return pos[u] < pos[v]\nseen = set()\nedges = []\nwhile len(edges) < 2500:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v or (u, v) in seen:\n        continue\n    if dag_ok(u, v) is False:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nu, v = edges[0]\nedges.append([v, u])\nargs = (n, [[v, u] for u, v in edges])", large: true, note: "500 courses, impossible" },
    ],
  },
  hints: [
    "It's Course Schedule I, but return the order Kahn's algorithm produces.",
    "Run Kahn's algorithm with edges b → a. If the order contains all n courses return it, otherwise return [].",
    "order = Kahn's output\nreturn order if len(order) == n else []",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Kahn's algorithm, returning the order.**"],
      code: `def find_order(n: int, prerequisites: list[list[int]]) -> list[int]:
    edges = [[b, a] for a, b in prerequisites]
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
    return order if len(order) == n else []
`,
      time: "O(n + m)",
      space: "O(n + m)",
      why: "Topological sort with a cycle check built in.",
    },
  ],
  vizInput: "4, [[1, 0], [2, 0], [3, 1], [3, 2]]",
};

export default content;
