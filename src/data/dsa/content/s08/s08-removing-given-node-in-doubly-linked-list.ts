import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-removing-given-node-in-doubly-linked-list",
  story: "A guest you're standing next to leaves the table: no need to count seats.",
  task: [
    "You're given the `head` of a doubly linked list and a reference to one of its nodes, `node`. Remove `node` from the list and return the head.",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 3, node = the 2", output: "1 ⇄ 3", why: "1 ⇄ 3." },
    { input: "node = the head", output: "2 ⇄ 3", why: "2 ⇄ 3." },
    { input: "the only node", output: "None", why: "Empty." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "node is in the list"],
  starter: `def remove_node(head: DLLNode, node: DLLNode) -> DLLNode | None:
    # Unlink node from the list and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "remove_node",
    complexity: "O(1)",
    convert: "dll",
    reference: `def remove_node(head: DLLNode, node: DLLNode) -> DLLNode | None:
    if node.prev is not None:
        node.prev.next = node.next
    else:
        head = node.next
    if node.next is not None:
        node.next.prev = node.prev
    node.next = node.prev = None
    return head
`,
    tests: [
      { args: "(h := build_dll([1, 2, 3])), h.next", visible: true, note: "example 1 – middle" },
      { args: "(h := build_dll([1, 2, 3])), h", visible: true, note: "example 2 – the head" },
      { args: "(h := build_dll([4])), h", visible: true, note: "example 3 – only node" },
      { args: "(h := build_dll([1, 2, 3])), h.next.next", note: "the tail" },
      { args: "(h := build_dll([5, 5])), h.next", note: "equal values, second" },
      { args: "(h := build_dll([5, 5])), h", note: "equal values, first" },
      { args: "(h := build_dll(range(6))), h.next.next.next", note: "fourth of six" },
      { gen: "h = build_dll(range(10**5))\nnode = h\nfor _ in range(99998):\n    node = node.next\nargs = (h, node)", large: true, note: "100,000 nodes, the second-last" },
    ],
  },
  hints: [
    "The node knows both neighbours. Make them point at each other.",
    "`node.prev.next = node.next` and `node.next.prev = node.prev`. If `node.prev` is None, `node` was the head, so the head becomes `node.next`.",
    "if node.prev: node.prev.next = node.next  else: head = node.next\nif node.next: node.next.prev = node.prev\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Re-link the two neighbours to each other. No walking: this is what a DLL is for."],
      code: `def remove_node(head: DLLNode, node: DLLNode) -> DLLNode | None:
    if node.prev is not None:
        node.prev.next = node.next
    else:
        head = node.next
    if node.next is not None:
        node.next.prev = node.prev
    node.next = node.prev = None
    return head
`,
      time: "O(1)",
      space: "O(1)",
      why: "Constant time whatever the list's length.",
    },
  ],
  vizInput: "(h := build_dll([1, 2, 3])), h.next",
};

export default content;
