import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-delete-kth-element-of-doubly-linked-list",
  story: "Removing the k-th stop from a route you can drive in both directions.",
  task: [
    "Delete the `k`-th node (1-based) of a doubly linked list and return the head. `k` is between 1 and the length.",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 3 ⇄ 4, k = 2", output: "1 ⇄ 3 ⇄ 4", why: "1 ⇄ 3 ⇄ 4." },
    { input: "k = 1", output: "2", why: "The head goes; 2's prev becomes None." },
    { input: "k = 2", output: "1", why: "The tail goes." },
  ],
  constraints: ["1 ≤ k ≤ n ≤ 10⁵"],
  starter: `def delete_dll_kth(head: DLLNode, k: int) -> DLLNode | None:
    # Remove the k-th node (1-based) and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_dll_kth",
    complexity: "O(k)",
    convert: "dll",
    reference: `def delete_dll_kth(head: DLLNode, k: int) -> DLLNode | None:
    node = head
    for _ in range(k - 1):
        node = node.next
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
      { args: "build_dll([1, 2, 3, 4]), 2", visible: true, note: "example 1" },
      { args: "build_dll([1, 2]), 1", visible: true, note: "example 2 – the head" },
      { args: "build_dll([1, 2]), 2", visible: true, note: "example 3 – the tail" },
      { args: "build_dll([5]), 1", note: "only node" },
      { args: "build_dll([1, 2, 3]), 3", note: "tail of three" },
      { args: "build_dll([7, 7, 7]), 2", note: "equal values" },
      { args: "build_dll(range(10)), 5", note: "middle of ten" },
      { gen: "args = (build_dll(range(10**5)), 50000)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "In a DLL you can stand *on* the node to delete: it knows its previous node.",
    "Walk k − 1 steps, then re-link `node.prev` and `node.next` around it, with None checks at both ends.",
    "walk to node k\nif node.prev: node.prev.next = node.next  else: head = node.next\nif node.next: node.next.prev = node.prev\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk to node k and unlink it in both directions, handling the head and tail with None checks."],
      code: `def delete_dll_kth(head: DLLNode, k: int) -> DLLNode | None:
    node = head
    for _ in range(k - 1):
        node = node.next
    if node.prev is not None:
        node.prev.next = node.next
    else:
        head = node.next
    if node.next is not None:
        node.next.prev = node.prev
    node.next = node.prev = None
    return head
`,
      time: "O(k)",
      space: "O(1)",
      why: "No need to track a separate previous node.",
    },
  ],
  vizInput: "build_dll([1, 2, 3, 4]), 2",
};

export default content;
