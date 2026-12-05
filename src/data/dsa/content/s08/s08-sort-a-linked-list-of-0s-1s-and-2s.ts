import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-sort-a-linked-list-of-0s-1s-and-2s",
  story: "A conveyor of red, white and blue tokens needs regrouping, without stopping the belt to rebuild it.",
  task: [
    "A linked list contains only the values 0, 1 and 2. Sort it so all 0s come first, then the 1s, then the 2s, and return the head.",
  ],
  examples: [
    { input: "head = 1 → 2 → 2 → 1 → 2 → 0 → 2 → 2", output: "0 → 1 → 1 → 2 → 2 → 2 → 2 → 2", why: "0 → 1 → 1 → 2 → 2 → 2 → 2 → 2." },
    { input: "head = 2 → 0", output: "0 → 2", why: "0 → 2." },
    { input: "head = None", output: "None", why: "Empty." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def sort_012(head: ListNode | None) -> ListNode | None:
    # Return the list sorted: 0s, then 1s, then 2s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sort_012",
    complexity: "O(n)",
    convert: "list",
    reference: `def sort_012(head: ListNode | None) -> ListNode | None:
    dummies = [ListNode(0), ListNode(0), ListNode(0)]
    tails = dummies[:]
    cur = head
    while cur is not None:
        tails[cur.val].next = cur
        tails[cur.val] = cur
        cur = cur.next
    tails[2].next = None
    tails[1].next = dummies[2].next
    tails[0].next = dummies[1].next
    return dummies[0].next
`,
    tests: [
      { args: "build_list([1, 2, 2, 1, 2, 0, 2, 2])", visible: true, note: "example 1" },
      { args: "build_list([2, 0])", visible: true, note: "example 2" },
      { args: "build_list([])", visible: true, note: "example 3 – empty" },
      { args: "build_list([1])", note: "one node" },
      { args: "build_list([2, 2, 2])", note: "only 2s" },
      { args: "build_list([0, 1, 2])", note: "already sorted" },
      { args: "build_list([2, 1, 0])", note: "reversed" },
      { args: "build_list([2, 0, 2, 0])", note: "no 1s" },
      { gen: "args = (build_list([random.randint(0, 2) for _ in range(10**5)]),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Counting the 0s, 1s and 2s and rewriting the values works. Can you move the nodes instead?",
    "Make three separate chains (0s, 1s, 2s) behind three dummy nodes, appending each node to its chain. Then join 0s → 1s → 2s, skipping empty chains naturally.",
    "dummies = three ListNode(0); tails = dummies copy\nfor each node: tails[node.val].next = node; tails[node.val] = node\ntails[2].next = None\ntails[1].next = dummies[2].next\ntails[0].next = dummies[1].next\nreturn dummies[0].next",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Count each value, then overwrite the node values in order."],
      code: `def sort_012(head: ListNode | None) -> ListNode | None:
    counts = [0, 0, 0]
    cur = head
    while cur is not None:
        counts[cur.val] += 1
        cur = cur.next
    cur = head
    for v in range(3):
        for _ in range(counts[v]):
            cur.val = v
            cur = cur.next
    return head
`,
      time: "O(n), two passes",
      space: "O(1)",
      why: "Easy, but it rewrites data instead of relinking nodes.",
    },
    {
      name: "Optimal",
      idea: ["**Three chains with dummy heads.** Each node is appended to the chain for its value, then the chains are joined. The dummies make empty chains harmless.", "Remember to end the last chain with `None`, or it may still point into the old list."],
      code: `def sort_012(head: ListNode | None) -> ListNode | None:
    dummies = [ListNode(0), ListNode(0), ListNode(0)]
    tails = dummies[:]
    cur = head
    while cur is not None:
        tails[cur.val].next = cur
        tails[cur.val] = cur
        cur = cur.next
    tails[2].next = None
    tails[1].next = dummies[2].next
    tails[0].next = dummies[1].next
    return dummies[0].next
`,
      time: "O(n), one pass",
      space: "O(1)",
      why: "Nodes move; values stay attached to them.",
    },
  ],
  vizInput: "build_list([1, 2, 2, 1, 2, 0, 2, 2])",
};

export default content;
