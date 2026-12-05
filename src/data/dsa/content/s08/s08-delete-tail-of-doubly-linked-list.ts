import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-delete-tail-of-doubly-linked-list",
  story: "Undoing the last step in a history you can walk both ways.",
  task: [
    "Delete the last node of a non-empty doubly linked list and return the head (`None` if it becomes empty).",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 3", output: "1 ⇄ 2", why: "1 ⇄ 2." },
    { input: "head = 5", output: "None", why: "Empty." },
    { input: "head = 1 ⇄ 2", output: "1", why: "Just 1." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def delete_dll_tail(head: DLLNode) -> DLLNode | None:
    # Remove the last node and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_dll_tail",
    complexity: "O(n)",
    convert: "dll",
    reference: `def delete_dll_tail(head: DLLNode) -> DLLNode | None:
    if head.next is None:
        return None
    tail = head
    while tail.next is not None:
        tail = tail.next
    tail.prev.next = None
    tail.prev = None
    return head
`,
    tests: [
      { args: "build_dll([1, 2, 3])", visible: true, note: "example 1" },
      { args: "build_dll([5])", visible: true, note: "example 2 – one node" },
      { args: "build_dll([1, 2])", visible: true, note: "example 3" },
      { args: "build_dll([9, 9, 9])", note: "equal values" },
      { args: "build_dll(range(6))", note: "six nodes" },
      { args: "build_dll([-2, -1])", note: "negatives" },
      { args: "build_dll([3, 1, 2])", note: "unsorted" },
      { gen: "args = (build_dll(range(10**5)),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Walk to the tail. Its `prev` is the new last node.",
    "Set `tail.prev.next = None` (and clear `tail.prev`). A one-node list becomes empty.",
    "if head.next is None: return None\ntail = head\nwhile tail.next: tail = tail.next\ntail.prev.next = None\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk to the tail, then cut it off through its `prev` pointer. (With a stored tail pointer this would be O(1).)"],
      code: `def delete_dll_tail(head: DLLNode) -> DLLNode | None:
    if head.next is None:
        return None
    tail = head
    while tail.next is not None:
        tail = tail.next
    tail.prev.next = None
    tail.prev = None
    return head
`,
      time: "O(n)",
      space: "O(1)",
      why: "Only the walk costs anything.",
    },
  ],
  vizInput: "build_dll([1, 2, 3])",
};

export default content;
