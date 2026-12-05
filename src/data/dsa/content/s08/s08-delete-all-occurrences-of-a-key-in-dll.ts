import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-delete-all-occurrences-of-a-key-in-dll",
  story: "Removing every reservation under one name from a two-way guest list.",
  task: [
    "Delete **every** node with value `key` from a doubly linked list and return the head.",
  ],
  examples: [
    { input: "head = 10 ⇄ 4 ⇄ 10 ⇄ 10 ⇄ 6 ⇄ 10, key = 10", output: "4 ⇄ 6", why: "4 ⇄ 6." },
    { input: "key = 5", output: "1 ⇄ 2 ⇄ 3", why: "Unchanged." },
    { input: "key = 2", output: "None", why: "Empty." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def delete_all_key(head: DLLNode | None, key: int) -> DLLNode | None:
    # Remove every node holding key and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_all_key",
    complexity: "O(n)",
    convert: "dll",
    reference: `def delete_all_key(head: DLLNode | None, key: int) -> DLLNode | None:
    cur = head
    while cur is not None:
        nxt = cur.next
        if cur.val == key:
            if cur.prev is not None:
                cur.prev.next = cur.next
            else:
                head = cur.next
            if cur.next is not None:
                cur.next.prev = cur.prev
            cur.next = cur.prev = None
        cur = nxt
    return head
`,
    tests: [
      { args: "build_dll([10, 4, 10, 10, 6, 10]), 10", visible: true, note: "example 1" },
      { args: "build_dll([1, 2, 3]), 5", visible: true, note: "example 2 – missing" },
      { args: "build_dll([2, 2]), 2", visible: true, note: "example 3 – all of them" },
      { args: "build_dll([]), 1", note: "empty" },
      { args: "build_dll([1, 2, 3]), 1", note: "the head" },
      { args: "build_dll([1, 2, 3]), 3", note: "the tail" },
      { args: "build_dll([4, 5, 4, 5]), 5", note: "alternating" },
      { gen: "args = (build_dll([random.randint(0, 3) for _ in range(10**5)]), 2)", large: true, note: "100,000 nodes, about a quarter removed" },
    ],
  },
  hints: [
    "Walk the list once; when a node matches, unlink it. Save `next` before unlinking.",
    "Unlinking in a DLL: fix `prev.next` (or move the head) and `next.prev`. Because each node knows its neighbours, there's no need for a separate previous pointer.",
    "cur = head\nwhile cur:\n    nxt = cur.next\n    if cur.val == key: unlink cur (update head if it was the head)\n    cur = nxt\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["One walk, unlinking matches in O(1) each. Save `cur.next` before unlinking so the walk can continue."],
      code: `def delete_all_key(head: DLLNode | None, key: int) -> DLLNode | None:
    cur = head
    while cur is not None:
        nxt = cur.next
        if cur.val == key:
            if cur.prev is not None:
                cur.prev.next = cur.next
            else:
                head = cur.next
            if cur.next is not None:
                cur.next.prev = cur.prev
            cur.next = cur.prev = None
        cur = nxt
    return head
`,
      time: "O(n)",
      space: "O(1)",
      why: "A single pass.",
    },
  ],
  vizInput: "build_dll([10, 4, 10, 10, 6, 10]), 10",
};

export default content;
