import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-children-sum-property-in-binary-tree",
  story: "A company's budget tree: every manager's budget must equal the sum of their direct reports' budgets. You may only ever raise budgets.",
  task: [
    "Change the tree so every node that has children equals the **sum of its children's values**. You may only **increase** values (by any amount, any number of times) and must not change the shape. Return the root.",
    "Any valid result is accepted.",
  ],
  examples: [
    { input: "root = [50, 7, 2, 3, 5, 1, 30]", output: "tree [200, 100, 100, 50, 50, 50, 50]", why: "One valid answer is shown; others exist." },
    { input: "root = [2, 35, 10, 2, 3, 5, 2]", output: "tree [90, 70, 20, 35, 35, 10, 10]", why: "The root rises to match its children." },
    { input: "root = [5]", output: "tree [5]", why: "A leaf has no rule." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁴", "0 ≤ val ≤ 1000", "height ≤ 500"],
  starter: `def children_sum(root: TreeNode | None) -> TreeNode | None:
    # Raise values so each parent equals the sum of its children; return root.
    pass
`,
  judge: {
    mode: "custom",
    fn: "children_sum",
    complexity: "O(n)",
    convert: "tree",
    checker: `def check(args, result, expected):
    before = tree_to_list(args[0])
    if not isinstance(result, list) or len(result) != len(before) or any((a is None) != (b is None) for a, b in zip(before, result)):
        return "Return the same tree (same shape); only change the values."
    for a, b in zip(before, result):
        if a is not None and b < a:
            return f"A value went down from {a} to {b}. Values may only be increased."
    stack = [build_tree(result)]
    while stack:
        node = stack.pop()
        if node is None:
            continue
        if node.left is not None or node.right is not None:
            kids = (node.left.val if node.left else 0) + (node.right.val if node.right else 0)
            if kids != node.val:
                return f"The node with value {node.val} has children adding up to {kids}."
        stack += [node.left, node.right]
    return True
`,
    reference: `def children_sum(root: TreeNode | None) -> TreeNode | None:
    def fix(node: TreeNode | None) -> None:
        if node is None:
            return
        kids = (node.left.val if node.left else 0) + (node.right.val if node.right else 0)
        if kids < node.val:  # push the parent's value down so the children are big enough
            if node.left:
                node.left.val = node.val
            if node.right:
                node.right.val = node.val
        fix(node.left)
        fix(node.right)
        if node.left or node.right:  # pull the (possibly bigger) sum back up
            node.val = (node.left.val if node.left else 0) + (node.right.val if node.right else 0)

    fix(root)
    return root
`,
    tests: [
      { args: "build_tree([50, 7, 2, 3, 5, 1, 30])", visible: true, note: "example 1" },
      { args: "build_tree([2, 35, 10, 2, 3, 5, 2])", visible: true, note: "example 2" },
      { args: "build_tree([5])", visible: true, note: "example 3 – a leaf" },
      { args: "build_tree([])", note: "empty" },
      { args: "build_tree([10, 4, 6])", note: "already fine" },
      { args: "build_tree([1, 2, None, 3])", note: "a left stick" },
      { args: "build_tree([0, 0, 0, 0, 0])", note: "zeros" },
      { gen: "vals = [random.randint(0, 1000) if random.random() > 0.15 else None for _ in range(10000)]\nvals[0] = random.randint(0, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 8,500 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(0, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "Raising a parent is easy; the trouble is when the children are too small. You can't lower the parent. What can you raise instead?",
    "Going down: if the children add up to less than the node, set each child to the node's value (that only raises them). Recurse. Coming back up: set the node to the sum of its children; this can only be ≥ what it was.",
    "fix(node):\n    if children sum < node.val: set each child's val = node.val\n    fix(left); fix(right)\n    if node has children: node.val = left.val + right.val",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Push down, then pull up.** On the way down, make sure the children are big enough by copying the parent's value into them. On the way back up, the parent becomes the sum of its (fixed) children, which is never smaller than before."],
      code: `def children_sum(root: TreeNode | None) -> TreeNode | None:
    def fix(node: TreeNode | None) -> None:
        if node is None:
            return
        kids = (node.left.val if node.left else 0) + (node.right.val if node.right else 0)
        if kids < node.val:  # push the parent's value down so the children are big enough
            if node.left:
                node.left.val = node.val
            if node.right:
                node.right.val = node.val
        fix(node.left)
        fix(node.right)
        if node.left or node.right:  # pull the (possibly bigger) sum back up
            node.val = (node.left.val if node.left else 0) + (node.right.val if node.right else 0)

    fix(root)
    return root
`,
      time: "O(n)",
      space: "O(height)",
      why: "One traversal, only increments.",
    },
  ],
  vizInput: "build_tree([50, 7, 2, 3, 5, 1, 30])",
};

export default content;
