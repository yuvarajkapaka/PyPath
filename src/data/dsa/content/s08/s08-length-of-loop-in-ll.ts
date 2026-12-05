import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-length-of-loop-in-ll",
  story: "How many laps' worth of stops does the roundabout have?",
  task: [
    "Return the number of nodes in the loop of the linked list, or `0` if there's no loop.",
  ],
  examples: [
    { input: "1 → 2 → 3 → 4 → 5 → back to 2", output: "4", why: "The loop is 2, 3, 4, 5: 4 nodes." },
    { input: "1 → 2", output: "0", why: "0." },
    { input: "4 → itself", output: "1", why: "1." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def loop_length(head: ListNode | None) -> int:
    # Return how many nodes are in the loop (0 if none).
    pass
`,
  judge: {
    mode: "exact",
    fn: "loop_length",
    complexity: "O(n)",
    reference: `def loop_length(head: ListNode | None) -> int:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            length = 1
            cur = slow.next
            while cur is not slow:
                cur = cur.next
                length += 1
            return length
    return 0
`,
    tests: [
      { args: "build_cycle_list([1, 2, 3, 4, 5], 1)", visible: true, note: "example 1" },
      { args: "build_cycle_list([1, 2], -1)", visible: true, note: "example 2 – no loop" },
      { args: "build_cycle_list([4], 0)", visible: true, note: "example 3" },
      { args: "build_cycle_list([], -1)", note: "empty" },
      { args: "build_cycle_list([1, 2, 3], 0)", note: "the whole list" },
      { args: "build_cycle_list([1, 2, 3], 2)", note: "tail to itself" },
      { args: "build_cycle_list([2, 2, 2, 2], 1)", note: "equal values" },
      { gen: "args = (build_cycle_list(list(range(10**5)), 30000),)", large: true, note: "100,000 nodes, 70,000 in the loop" },
    ],
  },
  hints: [
    "First find out whether there is a loop.",
    "Once slow and fast meet, they're inside the loop. Walk around once from the meeting point, counting nodes until you're back.",
    "detect with slow/fast\non meeting: count = 1; cur = slow.next\n    while cur is not slow: cur = cur.next; count += 1\n    return count\nreturn 0",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Record each node's position; when a node repeats, the loop length is the current position minus its first position."],
      code: `def loop_length(head: ListNode | None) -> int:
    pos = {}
    i = 0
    while head is not None:
        if id(head) in pos:
            return i - pos[id(head)]
        pos[id(head)] = i
        head = head.next
        i += 1
    return 0
`,
      time: "O(n)",
      space: "O(n)",
      why: "One pass with a dictionary.",
    },
    {
      name: "Optimal",
      idea: ["Floyd's meeting point is inside the loop; one lap from there counts its length."],
      code: `def loop_length(head: ListNode | None) -> int:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            length = 1
            cur = slow.next
            while cur is not slow:
                cur = cur.next
                length += 1
            return length
    return 0
`,
      time: "O(n)",
      space: "O(1)",
      why: "Constant memory.",
    },
  ],
  vizInput: "build_cycle_list([1, 2, 3, 4, 5], 1)",
};

export default content;
