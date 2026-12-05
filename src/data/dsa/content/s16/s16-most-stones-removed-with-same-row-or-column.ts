import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-most-stones-removed-with-same-row-or-column",
  story: "A puzzle: you may remove a stone whenever another stone shares its row or column. How many stones can you clear?",
  task: [
    "`stones[i] = [x, y]` are distinct positions. A stone can be removed if another **remaining** stone shares its row or column. Return the maximum number of stones that can be removed.",
  ],
  examples: [
    { input: "stones = [[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]", output: "5", why: "All are linked; all but one can go: 5." },
    { input: "stones = [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]]", output: "3", why: "(1, 1) is alone; the other four form a group: 3." },
    { input: "stones = [[0, 0]]", output: "0", why: "One stone: 0." },
  ],
  constraints: ["1 ≤ stones ≤ 10⁴", "0 ≤ x, y ≤ 10⁴"],
  starter: `def remove_stones(stones: list[list[int]]) -> int:
    # Return the most stones that can be removed.
    pass
`,
  judge: {
    mode: "exact",
    fn: "remove_stones",
    complexity: "O(n α(n))",
    reference: `def remove_stones(stones: list[list[int]]) -> int:
    parent = {}

    def find(x):
        parent.setdefault(x, x)
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x, y in stones:  # a stone joins its row node and its column node
        parent[find(("r", x))] = find(("c", y))
    groups = {find(("r", x)) for x, _ in stones}
    return len(stones) - len(groups)
`,
    tests: [
      { args: "[[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]", visible: true, note: "example 1" },
      { args: "[[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]]", visible: true, note: "example 2" },
      { args: "[[0, 0]]", visible: true, note: "example 3" },
      { args: "[[0, 0], [1, 1], [2, 2]]", note: "a diagonal" },
      { args: "[[0, 0], [0, 5], [0, 9]]", note: "one row" },
      { args: "[[3, 1], [3, 2], [7, 2], [7, 9]]", note: "a zigzag chain" },
      { args: "[[0, 1], [1, 0]]", note: "row and column numbers that look equal" },
      { gen: "pts = set()\nwhile len(pts) < 10**4:\n    pts.add((random.randint(0, 10**4), random.randint(0, 10**4)))\nargs = ([list(p) for p in pts],)", large: true, note: "10,000 scattered stones" },
      { gen: "pts = set()\nwhile len(pts) < 10**4:\n    pts.add((random.randint(0, 300), random.randint(0, 300)))\nargs = ([list(p) for p in pts],)", large: true, note: "10,000 stones on a small board" },
    ],
  },
  hints: [
    "Stones sharing a row or column form groups. Within one group, you can always remove every stone but one.",
    "So the answer is (number of stones) − (number of groups). To find groups fast, don't compare stone pairs: treat each **row** and each **column** as a node, and union them for every stone.",
    "for (x, y): union(row x, column y)\ngroups = distinct roots of the stones' rows\nreturn len(stones) - groups",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Compare every pair of stones and count groups with DFS."],
      code: `def remove_stones(stones: list[list[int]]) -> int:
    n = len(stones)
    seen = [False] * n
    groups = 0
    for s in range(n):
        if seen[s]:
            continue
        groups += 1
        seen[s] = True
        stack = [s]
        while stack:
            i = stack.pop()
            for j in range(n):
                if not seen[j] and (stones[i][0] == stones[j][0] or stones[i][1] == stones[j][1]):
                    seen[j] = True
                    stack.append(j)
    return n - groups
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Correct, but 10,000 stones means 100 million comparisons.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Union rows with columns.** Each stone is an edge between its row and its column; the groups of stones are the components of that small graph."],
      code: `def remove_stones(stones: list[list[int]]) -> int:
    parent = {}

    def find(x):
        parent.setdefault(x, x)
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x, y in stones:  # a stone joins its row node and its column node
        parent[find(("r", x))] = find(("c", y))
    groups = {find(("r", x)) for x, _ in stones}
    return len(stones) - len(groups)
`,
      time: "O(n α(n))",
      space: "O(n)",
      why: "Choosing the right nodes turns O(n²) into nearly linear.",
    },
  ],
  vizInput: "[[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]",
};

export default content;
