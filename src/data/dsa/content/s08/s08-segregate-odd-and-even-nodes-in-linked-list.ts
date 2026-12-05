import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-segregate-odd-and-even-nodes-in-linked-list",
  story: "Splitting a line of people into odd and even positions, keeping everyone's order within each group.",
  task: [
    "Rearrange a linked list so all nodes at **odd positions** (1st, 3rd, 5th, …) come first, followed by all nodes at **even positions**, each group keeping its original order. Return the head. Rearrange the nodes themselves; don't create new ones.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 4 → 5", output: "1 → 3 → 5 → 2 → 4", why: "Positions 1, 3, 5 then 2, 4: 1 → 3 → 5 → 2 → 4." },
    { input: "head = 2 → 1 → 3 → 5 → 6 → 4 → 7", output: "2 → 3 → 6 → 7 → 1 → 5 → 4", why: "2 → 3 → 6 → 7 → 1 → 5 → 4." },
    { input: "head = None", output: "None", why: "Empty." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def odd_even_list(head: ListNode | None) -> ListNode | None:
    # Odd-position nodes first, then even-position nodes.
    pass
`,
  judge: {
    mode: "exact",
    fn: "odd_even_list",
    complexity: "O(n)",
    convert: "list",
    reference: `def odd_even_list(head: ListNode | None) -> ListNode | None:
    if head is None:
        return None
    odd, even = head, head.next
    even_head = even
    while even is not None and even.next is not None:
        odd.next = even.next
        odd = odd.next
        even.next = odd.next
        even = even.next
    odd.next = even_head
    return head
`,
    tests: [
      { args: "build_list([1, 2, 3, 4, 5])", visible: true, note: "example 1" },
      { args: "build_list([2, 1, 3, 5, 6, 4, 7])", visible: true, note: "example 2" },
      { args: "build_list([])", visible: true, note: "example 3 – empty" },
      { args: "build_list([1])", note: "one node" },
      { args: "build_list([1, 2])", note: "two nodes" },
      { args: "build_list([1, 2, 3, 4])", note: "even length" },
      { args: "build_list([5, 5, 5])", note: "equal values" },
      { gen: "args = (build_list([random.randint(0, 10**6) for _ in range(10**5)]),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Positions, not values, decide the group.",
    "Keep two chains, `odd` and `even`, and remember where the even chain starts. Alternately hand nodes to each, then join the odd tail to the even head.",
    "odd, even = head, head.next; even_head = even\nwhile even and even.next:\n    odd.next = even.next; odd = odd.next\n    even.next = odd.next; even = even.next\nodd.next = even_head\nreturn head",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the values into a Python list, then write them back: odd positions first, then even."],
      code: `def odd_even_list(head: ListNode | None) -> ListNode | None:
    vals = []
    cur = head
    while cur is not None:
        vals.append(cur.val)
        cur = cur.next
    order = vals[0::2] + vals[1::2]
    cur = head
    for v in order:
        cur.val = v
        cur = cur.next
    return head
`,
      time: "O(n)",
      space: "O(n)",
      why: "Simple, but uses an extra list and rewrites values instead of moving nodes.",
    },
    {
      name: "Optimal",
      idea: ["**Two interleaved chains.** The odd and even nodes alternate, so each `next` can jump over one node. At the end, attach the even chain after the last odd node."],
      code: `def odd_even_list(head: ListNode | None) -> ListNode | None:
    if head is None:
        return None
    odd, even = head, head.next
    even_head = even
    while even is not None and even.next is not None:
        odd.next = even.next
        odd = odd.next
        even.next = odd.next
        even = even.next
    odd.next = even_head
    return head
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass, no extra memory, and the nodes keep their values.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 4, 5])",
};

export default content;
