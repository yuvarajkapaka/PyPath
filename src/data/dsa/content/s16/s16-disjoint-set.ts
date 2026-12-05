import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-disjoint-set",
  story: "A social network tracking friend groups: as friendships form, it must instantly answer 'are these two people in the same group?' and 'how big is this group?'.",
  task: [
    "Implement `DisjointSet(n)` for nodes 0 … n − 1, each starting alone:",
    "`union(u, v)` merges their groups and returns `True`, or returns `False` if they were already together; `connected(u, v)` says whether they share a group; `component_size(u)` returns the size of u's group.",
    "Every operation should take nearly constant time.",
  ],
  examples: [
    { input: "DisjointSet(5); union(0, 1); union(1, 2); connected(0, 2); connected(0, 3); component_size(2); union(2, 0)", output: "[None, True, True, True, False, 3, False]", why: "True, True, True, False, 3, False." },
    { input: "DisjointSet(3); connected(1, 1); component_size(1)", output: "[None, True, 1]", why: "A node is connected to itself: True, 1." },
    { input: "DisjointSet(4); union(0, 1); union(2, 3); union(1, 3); component_size(0)", output: "[None, True, True, True, 4]", why: "True, True, True, 4." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "up to 10⁵ operations"],
  starter: `class DisjointSet:
    # Track which of the nodes 0 .. n - 1 are connected.
    def __init__(self, n: int):
        pass

    def union(self, u: int, v: int) -> bool:
        # Merge the sets of u and v. Return True if they were separate.
        pass

    def connected(self, u: int, v: int) -> bool:
        pass

    def component_size(self, u: int) -> int:
        pass
`,
  judge: {
    mode: "ops",
    cls: "DisjointSet",
    complexity: "O(α(n)) per operation",
    reference: `class DisjointSet:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x: int) -> int:
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:  # path compression: point everything at the root
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, u: int, v: int) -> bool:
        ru, rv = self.find(u), self.find(v)
        if ru == rv:
            return False
        if self.size[ru] < self.size[rv]:
            ru, rv = rv, ru
        self.parent[rv] = ru  # union by size: the smaller tree goes under the larger
        self.size[ru] += self.size[rv]
        return True

    def connected(self, u: int, v: int) -> bool:
        return self.find(u) == self.find(v)

    def component_size(self, u: int) -> int:
        return self.size[self.find(u)]
`,
    tests: [
      { args: "[\"DisjointSet\", \"union\", \"union\", \"connected\", \"connected\", \"component_size\", \"union\"], [[5], [0, 1], [1, 2], [0, 2], [0, 3], [2], [2, 0]]", visible: true, note: "example 1" },
      { args: "[\"DisjointSet\", \"connected\", \"component_size\"], [[3], [1, 1], [1]]", visible: true, note: "example 2" },
      { args: "[\"DisjointSet\", \"union\", \"union\", \"union\", \"component_size\"], [[4], [0, 1], [2, 3], [1, 3], [0]]", visible: true, note: "example 3" },
      { args: "[\"DisjointSet\", \"component_size\"], [[1], [0]]", note: "one node" },
      { args: "[\"DisjointSet\", \"union\", \"union\", \"connected\"], [[3], [0, 1], [1, 0], [1, 0]]", note: "the same union twice" },
      { args: "[\"DisjointSet\", \"union\", \"union\", \"union\", \"connected\", \"component_size\", \"component_size\"], [[6], [0, 1], [2, 3], [4, 5], [1, 4], [5], [3]]", note: "three pairs" },
      { args: "[\"DisjointSet\", \"union\", \"union\", \"union\", \"union\", \"connected\", \"component_size\"], [[5], [3, 4], [2, 3], [1, 2], [0, 1], [4, 0], [2]]", note: "a chain merged backwards" },
      { gen: "n = 10**5\nops, params = ['DisjointSet'], [[n]]\nfor _ in range(10**5):\n    r = random.random()\n    u, v = random.randrange(n), random.randrange(n)\n    if r < 0.5:\n        ops.append('union'); params.append([u, v])\n    elif r < 0.8:\n        ops.append('connected'); params.append([u, v])\n    else:\n        ops.append('component_size'); params.append([u])\nargs = (ops, params)", large: true, note: "100,000 random operations" },
      { gen: "n = 5 * 10**4\nops, params = ['DisjointSet'], [[n]]\nfor i in range(n - 1):\n    ops.append('union'); params.append([i, i + 1])\nfor _ in range(n):\n    ops.append('connected'); params.append([0, random.randrange(n)])\nargs = (ops, params)", large: true, note: "a 50,000-long chain, then many queries" },
    ],
  },
  hints: [
    "Give each group a representative (a root). Two nodes are together when their roots match.",
    "Store `parent[x]`; the root is the node that is its own parent. Keep trees shallow with **union by size** (hang the smaller tree under the larger) and **path compression** (after a find, point nodes straight at the root). Keep the size at each root.",
    "find(x): follow parent to the root; repoint the path to the root\nunion: roots equal → False; else attach smaller under larger, add sizes, True\ncomponent_size(u) = size[find(u)]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Plain parent pointers: link one root under the other, no balancing or compression."],
      code: `class DisjointSet:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            x = self.parent[x]
        return x

    def union(self, u: int, v: int) -> bool:
        ru, rv = self.find(u), self.find(v)
        if ru == rv:
            return False
        self.parent[ru] = rv
        self.size[rv] += self.size[ru]
        return True

    def connected(self, u: int, v: int) -> bool:
        return self.find(u) == self.find(v)

    def component_size(self, u: int) -> int:
        return self.size[self.find(u)]
`,
      time: "O(n) per operation worst case",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Union by size + path compression.** Together they make the amortised cost per operation α(n), the inverse Ackermann function, which is at most 4 for any realistic n."],
      code: `class DisjointSet:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x: int) -> int:
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:  # path compression: point everything at the root
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, u: int, v: int) -> bool:
        ru, rv = self.find(u), self.find(v)
        if ru == rv:
            return False
        if self.size[ru] < self.size[rv]:
            ru, rv = rv, ru
        self.parent[rv] = ru  # union by size: the smaller tree goes under the larger
        self.size[ru] += self.size[rv]
        return True

    def connected(self, u: int, v: int) -> bool:
        return self.find(u) == self.find(v)

    def component_size(self, u: int) -> int:
        return self.size[self.find(u)]
`,
      time: "O(α(n)) per operation",
      space: "O(n)",
      why: "One of the most useful small data structures in algorithms.",
    },
  ],
  vizInput: "[\"DisjointSet\", \"union\", \"union\", \"connected\", \"connected\", \"component_size\", \"union\"], [[5], [0, 1], [1, 2], [0, 2], [0, 3], [2], [2, 0]]",
};

export default content;
