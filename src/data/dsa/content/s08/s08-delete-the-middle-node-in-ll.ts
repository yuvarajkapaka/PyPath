import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-delete-the-middle-node-in-ll",
  story: "Taking out the middle carriage of a train.",
  task: [
    "Delete the middle node of a linked list and return the head. The middle is node `n // 2` counting from 0 (so the second middle for even lengths). A one-node list becomes empty.",
  ],
  examples: [
    { input: "head = 1 → 3 → 4 → 7 → 1 → 2 → 6", output: "1 → 3 → 4 → 1 → 2 → 6", why: "n = 7, so index 3 (the 7) goes." },
    { input: "head = 1 → 2 → 3 → 4", output: "1 → 2 → 4", why: "Index 2 (the 3) goes." },
    { input: "head = 2 → 1", output: "2", why: "Index 1 goes." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def delete_middle(head: ListNode) -> ListNode | None:
    # Remove node n // 2 (0-based) and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_middle",
    complexity: "O(n)",
    convert: "list",
    reference: `def delete_middle(head: ListNode) -> ListNode | None:
    if head.next is None:
        return None
    slow, fast = head, head.next.next
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    slow.next = slow.next.next
    return head
`,
    tests: [
      { args: "build_list([1, 3, 4, 7, 1, 2, 6])", visible: true, note: "example 1" },
      { args: "build_list([1, 2, 3, 4])", visible: true, note: "example 2" },
      { args: "build_list([2, 1])", visible: true, note: "example 3" },
      { args: "build_list([5])", note: "one node" },
      { args: "build_list([1, 2, 3])", note: "three nodes" },
      { args: "build_list([9, 9, 9, 9, 9])", note: "equal values" },
      { args: "build_list(range(10))", note: "ten nodes" },
      { gen: "args = (build_list([random.randint(0, 10**6) for _ in range(10**5)]),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "To delete the middle you need the node **before** it.",
    "Start `fast` two steps ahead (`head.next.next`) while `slow` starts at the head. When `fast` stops, `slow` is just before the middle.",
    "if head.next is None: return None\nslow, fast = head, head.next.next\nwhile fast and fast.next:\n    slow = slow.next; fast = fast.next.next\nslow.next = slow.next.next\nreturn head",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count the nodes, walk to index n // 2 − 1, unlink the next one."],
      code: `def delete_middle(head: ListNode) -> ListNode | None:
    n = 0
    cur = head
    while cur is not None:
        n += 1
        cur = cur.next
    if n == 1:
        return None
    cur = head
    for _ in range(n // 2 - 1):
        cur = cur.next
    cur.next = cur.next.next
    return head
`,
      time: "O(n), two passes",
      space: "O(1)",
      why: "Straightforward.",
    },
    {
      name: "Optimal",
      idea: ["**Slow/fast with a head start.** Giving `fast` a one-loop head start makes `slow` stop one node earlier than usual: right before the middle, where the unlink happens."],
      code: `def delete_middle(head: ListNode) -> ListNode | None:
    if head.next is None:
        return None
    slow, fast = head, head.next.next
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    slow.next = slow.next.next
    return head
`,
      time: "O(n), one pass",
      space: "O(1)",
      why: "A small twist on finding the middle.",
    },
  ],
  vizInput: "build_list([1, 3, 4, 7, 1, 2, 6])",
};

export default content;
