import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-traversal-in-linked-list",
  story: "Reading every station name off a train route, one stop after another.",
  task: [
    "Given the `head` of a singly linked list, return a Python list of its values from head to tail.",
  ],
  examples: [
    { input: "head = 5 → 6 → 7", output: "[5, 6, 7]", why: "Follow next from the head." },
    { input: "head = None", output: "[]", why: "An empty list has no values." },
    { input: "head = 9", output: "[9]", why: "One node." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def traverse(head: ListNode | None) -> list[int]:
    # Return the values from head to tail.
    pass
`,
  judge: {
    mode: "exact",
    fn: "traverse",
    complexity: "O(n)",
    reference: `def traverse(head: ListNode | None) -> list[int]:
    out = []
    cur = head
    while cur is not None:
        out.append(cur.val)
        cur = cur.next
    return out
`,
    tests: [
      { args: "build_list([5, 6, 7])", visible: true, note: "example 1" },
      { args: "build_list([])", visible: true, note: "example 2 – empty" },
      { args: "build_list([9])", visible: true, note: "example 3" },
      { args: "build_list([1, 1, 1])", note: "repeated values" },
      { args: "build_list([-3, 0, 3])", note: "negatives" },
      { args: "build_list(range(10))", note: "ten nodes" },
      { args: "build_list([2, 4])", note: "two nodes" },
      { gen: "args = (build_list(range(10**5)),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "There's no index. Start at the head and follow `next`.",
    "Use a separate variable `cur` so you don't lose the head. Stop when `cur` is None.",
    "out = []; cur = head\nwhile cur is not None:\n    out.append(cur.val)\n    cur = cur.next\nreturn out",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk from the head with a `cur` pointer, collecting values until `cur` is None."],
      code: `def traverse(head: ListNode | None) -> list[int]:
    out = []
    cur = head
    while cur is not None:
        out.append(cur.val)
        cur = cur.next
    return out
`,
      time: "O(n)",
      space: "O(n) for the answer",
      why: "Every node must be visited once.",
    },
  ],
  vizInput: "build_list([5, 6, 7])",
};

export default content;
