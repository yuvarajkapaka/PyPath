import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-delete-head-of-doubly-linked-list",
  story: "The first carriage of a two-way train is uncoupled: the second one becomes the front.",
  task: [
    "Delete the first node of a doubly linked list and return the new head (None if the list becomes empty).",
    "Remember to clear the new head's `prev` pointer.",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 3", output: "2 ⇄ 3", why: "2 is the new head." },
    { input: "head = 5", output: "None", why: "Nothing is left." },
    { input: "head = 4 ⇄ 9", output: "9", why: "Only 9 is left." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def delete_dll_head(head: DLLNode) -> DLLNode | None:
    # Remove the head and return the new head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_dll_head",
    complexity: "O(1)",
    convert: "dll",
    reference: `def delete_dll_head(head: DLLNode) -> DLLNode | None:
    new_head = head.next
    if new_head is not None:
        new_head.prev = None  # the new head has nothing before it
    head.next = None
    return new_head
`,
    tests: [
      { args: "build_dll([1, 2, 3])", visible: true, note: "example 1" },
      { args: "build_dll([5])", visible: true, note: "example 2 – one node" },
      { args: "build_dll([4, 9])", visible: true, note: "example 3" },
      { args: "build_dll([2, 2, 2])", note: "equal values" },
      { args: "build_dll(range(6))", note: "six nodes" },
      { args: "build_dll([-1, 0])", note: "negatives" },
      { args: "build_dll([8, 7, 6, 5])", note: "four nodes" },
      { args: "build_dll([0])", note: "a single zero" },
      { gen: "args = (build_dll(range(10**5)),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Which node becomes the new head, and which of its pointers is now wrong?",
    "The second node becomes the head. Its `prev` still points to the old head, so set it to None.",
    "new_head = head.next\nif new_head: new_head.prev = None\nhead.next = None\nreturn new_head",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the values (minus the first) and build a brand-new list."],
      code: `def delete_dll_head(head: DLLNode) -> DLLNode | None:
    values = []
    cur = head.next
    while cur is not None:
        values.append(cur.val)
        cur = cur.next
    return build_dll(values)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Rebuilds the whole list to remove one node.",
    },
    {
      name: "Optimal",
      idea: ["**Move the head and fix one pointer.** Only the old head and the new head change."],
      code: `def delete_dll_head(head: DLLNode) -> DLLNode | None:
    new_head = head.next
    if new_head is not None:
        new_head.prev = None  # the new head has nothing before it
    head.next = None
    return new_head
`,
      time: "O(1)",
      space: "O(1)",
      why: "Deleting at the front is constant time in a linked list.",
    },
  ],
  vizInput: "build_dll([1, 2, 3])",
};

export default content;
