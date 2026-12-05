import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-remove-duplicates-from-sorted-dll",
  story: "A sorted, two-way list of visitors where some signed in twice: keep each name once.",
  task: [
    "A doubly linked list is sorted. Remove nodes so that each value appears **once**, and return the head.",
  ],
  examples: [
    { input: "head = 1 ⇄ 1 ⇄ 1 ⇄ 2 ⇄ 3 ⇄ 4", output: "1 ⇄ 2 ⇄ 3 ⇄ 4", why: "1 ⇄ 2 ⇄ 3 ⇄ 4." },
    { input: "head = 1 ⇄ 2 ⇄ 2 ⇄ 3 ⇄ 3 ⇄ 4 ⇄ 4", output: "1 ⇄ 2 ⇄ 3 ⇄ 4", why: "1 ⇄ 2 ⇄ 3 ⇄ 4." },
    { input: "empty", output: "None", why: "Empty." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "sorted"],
  starter: `def remove_duplicates_dll(head: DLLNode | None) -> DLLNode | None:
    # Keep one node per value in the sorted DLL.
    pass
`,
  judge: {
    mode: "exact",
    fn: "remove_duplicates_dll",
    complexity: "O(n)",
    convert: "dll",
    reference: `def remove_duplicates_dll(head: DLLNode | None) -> DLLNode | None:
    cur = head
    while cur is not None:
        nxt = cur.next
        while nxt is not None and nxt.val == cur.val:
            nxt = nxt.next
        cur.next = nxt
        if nxt is not None:
            nxt.prev = cur
        cur = nxt
    return head
`,
    tests: [
      { args: "build_dll([1, 1, 1, 2, 3, 4])", visible: true, note: "example 1" },
      { args: "build_dll([1, 2, 2, 3, 3, 4, 4])", visible: true, note: "example 2" },
      { args: "build_dll([])", visible: true, note: "example 3 – empty" },
      { args: "build_dll([5])", note: "one node" },
      { args: "build_dll([7, 7, 7])", note: "all equal" },
      { args: "build_dll([1, 2, 3])", note: "no duplicates" },
      { args: "build_dll([-2, -2, 0, 0])", note: "negatives" },
      { gen: "args = (build_dll(sorted(random.randint(0, 1000) for _ in range(10**5))),)", large: true, note: "100,000 nodes, many repeats" },
    ],
  },
  hints: [
    "Equal values sit next to each other in a sorted list.",
    "For each node, skip ahead past every following node with the same value, then link the node to the first different one (both directions).",
    "cur = head\nwhile cur:\n    nxt = cur.next\n    while nxt and nxt.val == cur.val: nxt = nxt.next\n    cur.next = nxt; if nxt: nxt.prev = cur\n    cur = nxt\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["For each kept node, jump over its run of duplicates in one relink (setting both `next` and the new neighbour's `prev`)."],
      code: `def remove_duplicates_dll(head: DLLNode | None) -> DLLNode | None:
    cur = head
    while cur is not None:
        nxt = cur.next
        while nxt is not None and nxt.val == cur.val:
            nxt = nxt.next
        cur.next = nxt
        if nxt is not None:
            nxt.prev = cur
        cur = nxt
    return head
`,
      time: "O(n)",
      space: "O(1)",
      why: "Each node is looked at once.",
    },
  ],
  vizInput: "build_dll([1, 1, 1, 2, 3, 4])",
};

export default content;
