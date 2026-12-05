import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-serialize-and-de-serialize-bt",
  story: "Saving a tree to a text file and loading it back, so a program can resume exactly where it left off.",
  task: [
    "Write `serialize(root)`, which turns a tree into a **string**, and `deserialize(data)`, which rebuilds the identical tree from that string. Any format is fine as long as the round trip is exact.",
    "The judge calls `round_trip(root)` (already written in the starter) and checks that the rebuilt tree matches the original.",
  ],
  examples: [
    { input: "root = [1, 2, 3, None, None, 4, 5]", output: "tree [1, 2, 3, None, None, 4, 5]", why: "The rebuilt tree is the same." },
    { input: "empty", output: "None", why: "[]." },
    { input: "negatives and gaps", output: "tree [-7, None, 10]", why: "[-7, None, 10]." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "-1000 ≤ val ≤ 1000"],
  starter: `def serialize(root: TreeNode | None) -> str:
    # Turn the tree into a string.
    pass


def deserialize(data: str) -> TreeNode | None:
    # Rebuild the tree from your string.
    pass


def round_trip(root: TreeNode | None) -> TreeNode | None:
    # The judge calls this. Leave it as it is.
    data = serialize(root)
    assert isinstance(data, str), "serialize must return a string"
    return deserialize(data)
`,
  judge: {
    mode: "exact",
    fn: "round_trip",
    complexity: "O(n)",
    convert: "tree",
    reference: `def serialize(root: TreeNode | None) -> str:
    from collections import deque

    out = []
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if node is None:
            out.append("#")
        else:
            out.append(str(node.val))
            queue.append(node.left)
            queue.append(node.right)
    return ",".join(out)


def deserialize(data: str) -> TreeNode | None:
    from collections import deque

    parts = data.split(",")
    if parts[0] == "#":
        return None
    root = TreeNode(int(parts[0]))
    queue = deque([root])
    i = 1
    while queue:
        node = queue.popleft()
        for side in ("left", "right"):
            if parts[i] != "#":
                child = TreeNode(int(parts[i]))
                setattr(node, side, child)
                queue.append(child)
            i += 1
    return root


def round_trip(root: TreeNode | None) -> TreeNode | None:
    data = serialize(root)
    assert isinstance(data, str), "serialize must return a string"
    return deserialize(data)
`,
    tests: [
      { args: "build_tree([1, 2, 3, None, None, 4, 5])", visible: true, note: "example 1" },
      { args: "build_tree([])", visible: true, note: "example 2 – empty" },
      { args: "build_tree([-7, None, 10])", visible: true, note: "example 3" },
      { args: "build_tree([0])", note: "a zero" },
      { args: "build_tree([1, 2, None, 3, None, 4])", note: "a left stick" },
      { args: "build_tree([5, 5, 5, 5, None, None, 5])", note: "equal values" },
      { args: "build_tree([1, None, 2, None, 3])", note: "a right stick" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "A traversal alone loses the shape. What if you also write down where the children are missing?",
    "Write the level order with a marker (say `#`) for every missing child, joined by commas. To rebuild, read the values back with a queue, giving each node its next two entries as children.",
    "serialize: BFS; append str(val) or '#'; ','.join\ndeserialize: split; root from parts[0]; queue; for each node read two entries (left, right)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Preorder with `#` markers, rebuilt by a recursive reader."],
      code: `def serialize(root: TreeNode | None) -> str:
    out = []
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None:
            out.append("#")
        else:
            out.append(str(node.val))
            stack.append(node.right)
            stack.append(node.left)
    return " ".join(out)


def deserialize(data: str) -> TreeNode | None:
    tokens = iter(data.split())

    def read() -> TreeNode | None:
        t = next(tokens)
        if t == "#":
            return None
        node = TreeNode(int(t))
        node.left = read()
        node.right = read()
        return node

    return read()


def round_trip(root: TreeNode | None) -> TreeNode | None:
    data = serialize(root)
    assert isinstance(data, str), "serialize must return a string"
    return deserialize(data)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Compact; recursion depth equals the tree height.",
    },
    {
      name: "Optimal",
      idea: ["**Level order with null markers.** The markers record the shape; reading back with a queue rebuilds it without recursion."],
      code: `def serialize(root: TreeNode | None) -> str:
    from collections import deque

    out = []
    queue = deque([root])
    while queue:
        node = queue.popleft()
        if node is None:
            out.append("#")
        else:
            out.append(str(node.val))
            queue.append(node.left)
            queue.append(node.right)
    return ",".join(out)


def deserialize(data: str) -> TreeNode | None:
    from collections import deque

    parts = data.split(",")
    if parts[0] == "#":
        return None
    root = TreeNode(int(parts[0]))
    queue = deque([root])
    i = 1
    while queue:
        node = queue.popleft()
        for side in ("left", "right"):
            if parts[i] != "#":
                child = TreeNode(int(parts[i]))
                setattr(node, side, child)
                queue.append(child)
            i += 1
    return root


def round_trip(root: TreeNode | None) -> TreeNode | None:
    data = serialize(root)
    assert isinstance(data, str), "serialize must return a string"
    return deserialize(data)
`,
      time: "O(n)",
      space: "O(n)",
      why: "The same format the tests themselves use.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, None, None, 4, 5])",
};

export default content;
