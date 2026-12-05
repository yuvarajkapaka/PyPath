import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-minimum-time-taken-to-burn-the-bt-from-a-given-node",
  story: "A fire starts at one node of a tree. Each minute it spreads to the parent and children of every burning node. When is the whole tree ablaze?",
  task: [
    "Values are distinct. The fire starts at the node with value `start`. Return how many minutes it takes for every node to burn.",
  ],
  examples: [
    { input: "start = 3", output: "4", why: "The fire needs 4 minutes to reach 9 and 2." },
    { input: "root = [1], start = 1", output: "0", why: "One node: 0." },
    { input: "root = [1, 2, 3, 4, 5], start = 4", output: "3", why: "4 → 2 → 1 → 3: 3." },
  ],
  constraints: ["1 ≤ nodes ≤ 10⁵", "distinct values"],
  starter: `def burn_time(root: TreeNode, start: int) -> int:
    # Return the minutes until every node burns.
    pass
`,
  judge: {
    mode: "exact",
    fn: "burn_time",
    complexity: "O(n)",
    reference: `def burn_time(root: TreeNode, start: int) -> int:
    from collections import deque

    parent = {}
    target = None
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if node.val == start:
            target = node
        for child in (node.left, node.right):
            if child is not None:
                parent[child] = node
                queue.append(child)
    seen = {target}
    frontier = [target]
    minutes = 0
    while True:
        nxt = []
        for node in frontier:
            for nb in (node.left, node.right, parent.get(node)):
                if nb is not None and nb not in seen:
                    seen.add(nb)
                    nxt.append(nb)
        if not nxt:
            return minutes
        frontier = nxt
        minutes += 1
`,
    tests: [
      { args: "build_tree([1, 5, 3, None, 4, 10, 6, 9, 2]), 3", visible: true, note: "example 1" },
      { args: "build_tree([1]), 1", visible: true, note: "example 2" },
      { args: "build_tree([1, 2, 3, 4, 5]), 4", visible: true, note: "example 3" },
      { args: "build_tree([1, 2, 3, 4, 5]), 1", note: "from the root" },
      { args: "build_tree([1, 2, None, 3, None, 4]), 3", note: "middle of a stick" },
      { args: "build_tree([1, 2, 3]), 3", note: "from a leaf" },
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7]), 7", note: "a full tree" },
      { gen: "vals = random.sample(range(1, 10**6), 100000)\nfor i in range(1, 100000):\n    if random.random() < 0.15:\n        vals[i] = None\nroot = build_tree(vals)\npresent = [v for v in tree_to_list(root) if v is not None]\ns = random.choice(present)\nargs = (root, s)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor i in range(1, 501):\n    vals += [i, None]\nargs = (build_tree(vals[:-1]), 250)", large: true, note: "the middle of a 500-node stick" },
    ],
  },
  hints: [
    "It's the previous problem, asking for the farthest distance instead of a fixed one.",
    "Build parent links, then BFS from the start node level by level; count the rounds until no new node catches fire.",
    "parent map; BFS from the start node\nminutes = number of rounds that set at least one new node on fire",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Parent pointers + BFS rounds.** The answer is the BFS depth of the farthest node from the start."],
      code: `def burn_time(root: TreeNode, start: int) -> int:
    from collections import deque

    parent = {}
    target = None
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if node.val == start:
            target = node
        for child in (node.left, node.right):
            if child is not None:
                parent[child] = node
                queue.append(child)
    seen = {target}
    frontier = [target]
    minutes = 0
    while True:
        nxt = []
        for node in frontier:
            for nb in (node.left, node.right, parent.get(node)):
                if nb is not None and nb not in seen:
                    seen.add(nb)
                    nxt.append(nb)
        if not nxt:
            return minutes
        frontier = nxt
        minutes += 1
`,
      time: "O(n)",
      space: "O(n)",
      why: "Same machinery as 'distance K'.",
    },
  ],
  vizInput: "build_tree([1, 5, 3, None, 4, 10, 6, 9, 2]), 3",
};

export default content;
