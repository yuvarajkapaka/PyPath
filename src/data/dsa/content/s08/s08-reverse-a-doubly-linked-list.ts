import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-reverse-a-doubly-linked-list",
  story: "Turning a two-way train around: the last carriage becomes the engine.",
  task: [
    "Reverse a doubly linked list **in place** and return the new head. Every node's `next` and `prev` must point the right way afterwards.",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 3 ⇄ 4", output: "4 ⇄ 3 ⇄ 2 ⇄ 1", why: "4 is the new head." },
    { input: "head = 7", output: "7", why: "One node is its own reverse." },
    { input: "head = None", output: "None", why: "Empty." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def reverse_dll(head: DLLNode | None) -> DLLNode | None:
    # Reverse the list in place and return the new head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "reverse_dll",
    complexity: "O(n)",
    convert: "dll",
    reference: `def reverse_dll(head: DLLNode | None) -> DLLNode | None:
    cur = head
    new_head = None
    while cur is not None:
        cur.prev, cur.next = cur.next, cur.prev  # swap the two pointers
        new_head = cur
        cur = cur.prev  # the old next
    return new_head
`,
    tests: [
      { args: "build_dll([1, 2, 3, 4])", visible: true, note: "example 1" },
      { args: "build_dll([7])", visible: true, note: "example 2 – one node" },
      { args: "build_dll([])", visible: true, note: "example 3 – empty" },
      { args: "build_dll([1, 2])", note: "two nodes" },
      { args: "build_dll([3, 3, 3])", note: "equal values" },
      { args: "build_dll([-2, 0, 2])", note: "negatives" },
      { args: "build_dll(range(10))", note: "ten nodes" },
      { args: "build_dll([9, 1, 8, 2, 7])", note: "five nodes" },
      { gen: "args = (build_dll(range(10**5)),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "In a reversed list, what happens to each node's next and prev?",
    "Swap `next` and `prev` on every node. After swapping, the old `next` is in `prev`, so move along with `cur = cur.prev`. The last node you visit is the new head.",
    "cur = head\nwhile cur:\n    cur.prev, cur.next = cur.next, cur.prev\n    new_head = cur\n    cur = cur.prev\nreturn new_head",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect the values, then write them back in reverse order (the nodes stay, the values move)."],
      code: `def reverse_dll(head: DLLNode | None) -> DLLNode | None:
    values = []
    cur = head
    while cur is not None:
        values.append(cur.val)
        cur = cur.next
    cur = head
    while cur is not None:
        cur.val = values.pop()
        cur = cur.next
    return head
`,
      time: "O(n)",
      space: "O(n)",
      why: "Gives the right values, but uses a stack and doesn't really move any links.",
    },
    {
      name: "Optimal",
      idea: ["**Swap next and prev on every node.** One pass, no extra memory."],
      code: `def reverse_dll(head: DLLNode | None) -> DLLNode | None:
    cur = head
    new_head = None
    while cur is not None:
        cur.prev, cur.next = cur.next, cur.prev  # swap the two pointers
        new_head = cur
        cur = cur.prev  # the old next
    return new_head
`,
      time: "O(n)",
      space: "O(1)",
      why: "Real pointer reversal, which is what the problem is about.",
    },
  ],
  vizInput: "build_dll([1, 2, 3, 4])",
};

export default content;
