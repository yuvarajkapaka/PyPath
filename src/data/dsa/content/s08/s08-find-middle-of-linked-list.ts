import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-find-middle-of-linked-list",
  story: "Finding the halfway carriage of a train when you can only walk forward.",
  task: [
    "Return the **middle node** of a linked list. If there are two middle nodes (even length), return the **second** one.",
    "(The result is shown as the list from the middle onward.)",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 4 → 5", output: "3 → 4 → 5", why: "The middle is 3." },
    { input: "head = 1 → … → 6", output: "4 → 5 → 6", why: "Two middles (3 and 4): return 4." },
    { input: "head = 7", output: "7", why: "The only node." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def middle_node(head: ListNode) -> ListNode:
    # Return the middle node (the second middle for even lengths).
    pass
`,
  judge: {
    mode: "exact",
    fn: "middle_node",
    complexity: "O(n)",
    convert: "list",
    reference: `def middle_node(head: ListNode) -> ListNode:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    return slow
`,
    tests: [
      { args: "build_list([1, 2, 3, 4, 5])", visible: true, note: "example 1" },
      { args: "build_list([1, 2, 3, 4, 5, 6])", visible: true, note: "example 2 – even length" },
      { args: "build_list([7])", visible: true, note: "example 3" },
      { args: "build_list([1, 2])", note: "two nodes" },
      { args: "build_list([1, 2, 3])", note: "three nodes" },
      { args: "build_list([4, 4, 4, 4])", note: "equal values" },
      { args: "build_list(range(11))", note: "eleven nodes" },
      { gen: "args = (build_list([random.randint(0, 10**6) for _ in range(10**5)]),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Counting the length and walking half way works in two passes.",
    "**Tortoise and hare:** move `slow` one step and `fast` two steps. When `fast` falls off the end, `slow` is in the middle.",
    "slow = fast = head\nwhile fast and fast.next:\n    slow = slow.next\n    fast = fast.next.next\nreturn slow",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count the nodes, then walk n // 2 steps."],
      code: `def middle_node(head: ListNode) -> ListNode:
    n = 0
    cur = head
    while cur is not None:
        n += 1
        cur = cur.next
    cur = head
    for _ in range(n // 2):
        cur = cur.next
    return cur
`,
      time: "O(n), two passes",
      space: "O(1)",
      why: "Correct and simple.",
    },
    {
      name: "Optimal",
      idea: ["**Slow and fast pointers.** Fast covers twice the distance, so when it reaches the end, slow has covered half. The loop condition decides which middle you get for even lengths."],
      code: `def middle_node(head: ListNode) -> ListNode:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    return slow
`,
      time: "O(n), one pass",
      space: "O(1)",
      why: "The tortoise-and-hare trick, which also powers loop detection.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 4, 5, 6])",
};

export default content;
