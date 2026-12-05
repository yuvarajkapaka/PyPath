import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-number-of-operations-to-make-network-connected",
  story: "An office network: some computers are linked, some groups are isolated. You can unplug a redundant cable and replug it elsewhere. How many moves to connect everyone?",
  task: [
    "There are `n` computers and cables `connections[i] = [a, b]`. In one operation you may remove any cable and use it to connect any two computers. Return the minimum operations to make every computer reachable, or `-1` if impossible.",
  ],
  examples: [
    { input: "n = 4, connections = [[0, 1], [0, 2], [1, 2]]", output: "1", why: "One spare cable (the triangle) connects computer 3: 1." },
    { input: "n = 6, connections = [[0, 1], [0, 2], [0, 3], [1, 2]]", output: "-1", why: "Only 4 cables for 6 computers: -1." },
    { input: "n = 3, connections = [[0, 1], [1, 2]]", output: "0", why: "Already connected: 0." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ cables ≤ 2 × 10⁵"],
  starter: `def make_connected(n: int, connections: list[list[int]]) -> int:
    # Return the fewest cable moves, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "make_connected",
    complexity: "O((n + m) α(n))",
    reference: `def make_connected(n: int, connections: list[list[int]]) -> int:
    if len(connections) < n - 1:  # not enough cables in total
        return -1
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    components = n
    for a, b in connections:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            components -= 1
    return components - 1
`,
    tests: [
      { args: "4, [[0, 1], [0, 2], [1, 2]]", visible: true, note: "example 1" },
      { args: "6, [[0, 1], [0, 2], [0, 3], [1, 2]]", visible: true, note: "example 2 – too few cables" },
      { args: "3, [[0, 1], [1, 2]]", visible: true, note: "example 3" },
      { args: "1, []", note: "one computer" },
      { args: "6, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]]", note: "two spares, two isolated" },
      { args: "5, [[0, 1], [0, 1], [2, 3], [3, 4]]", note: "a duplicate cable is a spare" },
      { args: "2, []", note: "two computers, no cables" },
      { gen: "n = 100000\nseen = set()\nedges = []\nwhile len(edges) < 99999:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "100,000 computers, exactly n - 1 cables" },
      { gen: "n = 100000\nseen = set()\nedges = []\nwhile len(edges) < 200000:\n    u, v = random.randrange(n), random.randrange(n)\n    if u == v:\n        continue\n    u, v = min(u, v), max(u, v)\n    if (u, v) in seen:\n        continue\n    seen.add((u, v))\n    edges.append([u, v])\nrandom.shuffle(edges)\nargs = (n, edges)", large: true, note: "100,000 computers, many cables" },
    ],
  },
  hints: [
    "If there are c separate groups, how many cables do you need to move? And when is it impossible?",
    "You need c − 1 moves, and that's always possible when there are at least n − 1 cables in total (any connected setup needs n − 1, and every extra cable inside a group is a spare). Count groups with a disjoint set.",
    "if cables < n - 1: return -1\ncount components c (DSU or traversal)\nreturn c - 1",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Count components; the answer is c − 1.** The only impossible case is having fewer than n − 1 cables."],
      code: `def make_connected(n: int, connections: list[list[int]]) -> int:
    if len(connections) < n - 1:  # not enough cables in total
        return -1
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    components = n
    for a, b in connections:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            components -= 1
    return components - 1
`,
      time: "O((n + m) α(n))",
      space: "O(n)",
      why: "A counting argument replaces any simulation.",
    },
  ],
  vizInput: "4, [[0, 1], [0, 2], [1, 2]]",
};

export default content;
