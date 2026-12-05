import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-detect-a-loop-in-ll",
  story: "A runner on a track that might loop back on itself: will they ever reach a finish line?",
  task: [
    "Return `True` if the linked list contains a **loop** (some node's `next` points back to an earlier node), else `False`.",
    "Inputs are built with `build_cycle_list(values, pos)`: the last node points to index `pos` (−1 means no loop).",
  ],
  examples: [
    { input: "3 → 2 → 0 → -4 → back to 2", output: "True", why: "There's a loop." },
    { input: "1 → 2", output: "False", why: "It ends." },
    { input: "1 → back to 1", output: "True", why: "A node pointing to itself." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def has_cycle(head: ListNode | None) -> bool:
    # Return True if following next ever revisits a node.
    pass
`,
  judge: {
    mode: "exact",
    fn: "has_cycle",
    complexity: "O(n)",
    reference: `def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
`,
    tests: [
      { args: "build_cycle_list([3, 2, 0, -4], 1)", visible: true, note: "example 1" },
      { args: "build_cycle_list([1, 2], -1)", visible: true, note: "example 2 – no loop" },
      { args: "build_cycle_list([1], 0)", visible: true, note: "example 3 – self loop" },
      { args: "build_cycle_list([], -1)", note: "empty" },
      { args: "build_cycle_list([1, 2], 0)", note: "loop back to the head" },
      { args: "build_cycle_list([5, 5, 5], -1)", note: "equal values, no loop" },
      { args: "build_cycle_list(list(range(10)), 9)", note: "the tail points to itself" },
      { gen: "args = (build_cycle_list(list(range(10**5)), 50000),)", large: true, note: "100,000 nodes with a loop" },
      { gen: "args = (build_cycle_list(list(range(10**5)), -1),)", large: true, note: "100,000 nodes, no loop" },
    ],
  },
  hints: [
    "Walking until None never ends if there's a loop. Remembering every node you've seen in a set works.",
    "**Floyd's tortoise and hare:** slow moves 1 step, fast moves 2. If there's a loop, fast eventually laps slow and they meet; otherwise fast hits None.",
    "slow = fast = head\nwhile fast and fast.next:\n    slow = slow.next; fast = fast.next.next\n    if slow is fast: return True\nreturn False",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Remember the identity of every node visited; seeing one again means a loop."],
      code: `def has_cycle(head: ListNode | None) -> bool:
    seen = set()
    while head is not None:
        if id(head) in seen:
            return True
        seen.add(id(head))
        head = head.next
    return False
`,
      time: "O(n)",
      space: "O(n)",
      why: "Simple and linear, with a set of up to n nodes.",
    },
    {
      name: "Optimal",
      idea: ["**Floyd's cycle detection.** Inside a loop, the gap between fast and slow shrinks by one each step, so they must meet within one lap. No memory needed.", "Compare nodes with `is`, not values: different nodes can hold equal values."],
      code: `def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
`,
      time: "O(n)",
      space: "O(1)",
      why: "Constant memory, and the basis of the next two problems.",
    },
  ],
  vizInput: "build_cycle_list([3, 2, 0, -4], 1)",
};

export default content;
