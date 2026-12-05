import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-insert-node-before-kth-node-in-doubly-linked-list",
  story: "Inserting a new episode so it plays just before episode k.",
  task: [
    "Insert a node with value `val` just before the `k`-th node (1-based) of a doubly linked list, and return the head. `k` is between 1 and the length.",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 3, k = 2, val = 9", output: "1 ⇄ 9 ⇄ 2 ⇄ 3", why: "1 ⇄ 9 ⇄ 2 ⇄ 3." },
    { input: "k = 1", output: "0 ⇄ 1 ⇄ 2", why: "0 ⇄ 1 ⇄ 2: a new head." },
    { input: "k = 2", output: "1 ⇄ 5 ⇄ 2", why: "1 ⇄ 5 ⇄ 2." },
  ],
  constraints: ["1 ≤ k ≤ n ≤ 10⁵"],
  starter: `def dll_insert_before_kth(head: DLLNode, k: int, val: int) -> DLLNode:
    # Insert val just before the k-th node and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "dll_insert_before_kth",
    complexity: "O(k)",
    convert: "dll",
    reference: `def dll_insert_before_kth(head: DLLNode, k: int, val: int) -> DLLNode:
    node = head
    for _ in range(k - 1):
        node = node.next
    new = DLLNode(val, node, node.prev)
    if node.prev is not None:
        node.prev.next = new
    else:
        head = new
    node.prev = new
    return head
`,
    tests: [
      { args: "build_dll([1, 2, 3]), 2, 9", visible: true, note: "example 1" },
      { args: "build_dll([1, 2]), 1, 0", visible: true, note: "example 2 – before the head" },
      { args: "build_dll([1, 2]), 2, 5", visible: true, note: "example 3" },
      { args: "build_dll([4]), 1, 3", note: "one node" },
      { args: "build_dll([1, 2, 3]), 3, 8", note: "before the tail" },
      { args: "build_dll([6, 6, 6]), 2, 6", note: "equal values" },
      { args: "build_dll(range(10)), 7, -1", note: "ten nodes" },
      { gen: "args = (build_dll(range(10**5)), 99999, 0)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Walk to node k, then insert before it.",
    "New node gets `next = node`, `prev = node.prev`. Then fix `node.prev.next` (or the head) and `node.prev`.",
    "walk to node k\nnew = DLLNode(val, node, node.prev)\nif node.prev: node.prev.next = new  else: head = new\nnode.prev = new\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk to node k and splice the new node in before it."],
      code: `def dll_insert_before_kth(head: DLLNode, k: int, val: int) -> DLLNode:
    node = head
    for _ in range(k - 1):
        node = node.next
    new = DLLNode(val, node, node.prev)
    if node.prev is not None:
        node.prev.next = new
    else:
        head = new
    node.prev = new
    return head
`,
      time: "O(k)",
      space: "O(1)",
      why: "Same splice as every DLL insert; only the walk differs.",
    },
  ],
  vizInput: "build_dll([1, 2, 3]), 2, 9",
};

export default content;
