import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-print-all-nodes-at-a-distance-of-k-in-bt",
  story: "A rumour spreads through a family tree one link per day, up to parents and down to children. Who hears it on exactly day k?",
  task: [
    "Values are distinct. Return the values of all nodes exactly `k` edges away from the node with value `start` (in any order).",
  ],
  examples: [
    { input: "start = 5, k = 2", output: "[7, 4, 1]", why: "Down: 7 and 4; up and over: 1." },
    { input: "root = [1], start = 1, k = 3", output: "[]", why: "One node: []." },
    { input: "k = 0", output: "[2]", why: "[2]." },
  ],
  constraints: ["1 ≤ nodes ≤ 10⁵", "distinct values", "0 ≤ k ≤ 1000"],
  starter: `def distance_k(root: TreeNode, start: int, k: int) -> list[int]:
    # Return the values exactly k edges from start.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "distance_k",
    complexity: "O(n)",
    reference: `def distance_k(root: TreeNode, start: int, k: int) -> list[int]:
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
    for _ in range(k):
        nxt = []
        for node in frontier:
            for nb in (node.left, node.right, parent.get(node)):
                if nb is not None and nb not in seen:
                    seen.add(nb)
                    nxt.append(nb)
        frontier = nxt
    return [node.val for node in frontier]
`,
    tests: [
      { args: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 2", visible: true, note: "example 1" },
      { args: "build_tree([1]), 1, 3", visible: true, note: "example 2" },
      { args: "build_tree([1, 2, 3]), 2, 0", visible: true, note: "example 3 – k = 0" },
      { args: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 3", note: "from a leaf" },
      { args: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 3, 1", note: "from the root" },
      { args: "build_tree([1, 2, None, 3, None, 4]), 4, 3", note: "up a stick" },
      { args: "build_tree([1, 2, 3]), 1, 5", note: "too far" },
      { gen: "vals = random.sample(range(1, 10**6), 100000)\nfor i in range(1, 100000):\n    if random.random() < 0.15:\n        vals[i] = None\nroot = build_tree(vals)\npresent = [v for v in tree_to_list(root) if v is not None]\ns = random.choice(present)\nargs = (root, s, 6)", large: true, note: "about 85,000 nodes, k = 6" },
      { gen: "vals = random.sample(range(1, 10**6), 100000)\nfor i in range(1, 100000):\n    if random.random() < 0.15:\n        vals[i] = None\nroot = build_tree(vals)\npresent = [v for v in tree_to_list(root) if v is not None]\ns = random.choice(present)\nargs = (root, s, 20)", large: true, note: "about 85,000 nodes, k = 20" },
    ],
  },
  hints: [
    "Trees only point down, but the rumour also travels up. How can a node reach its parent?",
    "First record every node's parent (a BFS with a dict). Then the tree is an undirected graph: do a BFS from the start node, k rounds, never revisiting a node.",
    "parent map via BFS\nfrontier = [start node]; seen = {start}\nrepeat k times: expand to left, right, parent (if unseen)\nreturn values in frontier",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Parent pointers + BFS by distance.** With parents, each node has up to three neighbours; k rounds of BFS reach exactly distance k."],
      code: `def distance_k(root: TreeNode, start: int, k: int) -> list[int]:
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
    for _ in range(k):
        nxt = []
        for node in frontier:
            for nb in (node.left, node.right, parent.get(node)):
                if nb is not None and nb not in seen:
                    seen.add(nb)
                    nxt.append(nb)
        frontier = nxt
    return [node.val for node in frontier]
`,
      time: "O(n)",
      space: "O(n)",
      why: "Turns the tree into a graph.",
    },
  ],
  vizInput: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 2",
};

export default content;
