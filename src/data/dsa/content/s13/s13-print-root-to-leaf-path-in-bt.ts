import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-print-root-to-leaf-path-in-bt",
  story: "Listing every route from a river's source down to each of its mouths.",
  task: [
    "Return every path from the root to a leaf as a list of values, ordered from the leftmost leaf to the rightmost.",
  ],
  examples: [
    { input: "root = [1, 2, 3, None, 5]", output: "[[1, 2, 5], [1, 3]]", why: "[[1, 2, 5], [1, 3]]." },
    { input: "root = [1, 2, 3, 4, 5, 6, 7]", output: "[[1, 2, 4], [1, 2, 5], [1, 3, 6], [1, 3, 7]]", why: "Four paths." },
    { input: "root = [1]", output: "[[1]]", why: "One node: [[1]]." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def root_to_leaf_paths(root: TreeNode | None) -> list[list[int]]:
    # Return all root-to-leaf paths, left to right.
    pass
`,
  judge: {
    mode: "exact",
    fn: "root_to_leaf_paths",
    complexity: "O(n · height)",
    reference: `def root_to_leaf_paths(root: TreeNode | None) -> list[list[int]]:
    out = []
    path = []

    def go(node: TreeNode | None) -> None:
        if node is None:
            return
        path.append(node.val)
        if node.left is None and node.right is None:
            out.append(path[:])
        else:
            go(node.left)
            go(node.right)
        path.pop()  # backtrack

    go(root)
    return out
`,
    tests: [
      { args: "build_tree([1, 2, 3, None, 5])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7])", visible: true, note: "example 2" },
      { args: "build_tree([1])", visible: true, note: "example 3" },
      { args: "build_tree([])", note: "empty" },
      { args: "build_tree([1, 2, None, 3])", note: "one long path" },
      { args: "build_tree([5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1])", note: "several paths" },
      { args: "build_tree([1, 1, 1])", note: "equal values" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "Carry the current path down the tree. When you reach a leaf, save a copy.",
    "Use one shared list: append the node before going down, and pop it on the way back (backtracking). Visit left before right.",
    "go(node):\n    path.append(node.val)\n    leaf: out.append(path[:])\n    else: go(left); go(right)\n    path.pop()",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**DFS with a shared path and backtracking.** Only leaves cost a copy."],
      code: `def root_to_leaf_paths(root: TreeNode | None) -> list[list[int]]:
    out = []
    path = []

    def go(node: TreeNode | None) -> None:
        if node is None:
            return
        path.append(node.val)
        if node.left is None and node.right is None:
            out.append(path[:])
        else:
            go(node.left)
            go(node.right)
        path.pop()  # backtrack

    go(root)
    return out
`,
      time: "O(n · height)",
      space: "O(height) besides the answer",
      why: "Backtracking, as in Step 7, on a tree.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, None, 5])",
};

export default content;
