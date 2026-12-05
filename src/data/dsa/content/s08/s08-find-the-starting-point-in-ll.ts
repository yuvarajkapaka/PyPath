import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-find-the-starting-point-in-ll",
  story: "A road that ends in a roundabout. At which junction does the roundabout start?",
  task: [
    "If the linked list has a loop, return the **position** (0-based, counted from the head) of the node where the loop begins; return `-1` if there's no loop.",
    "(Find the node first, then count its position.)",
  ],
  examples: [
    { input: "3 → 2 → 0 → -4 → back to 2", output: "1", why: "The loop starts at position 1." },
    { input: "1 → 2 → back to 1", output: "0", why: "Position 0." },
    { input: "1", output: "-1", why: "No loop: -1." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def cycle_start(head: ListNode | None) -> int:
    # Return the 0-based position of the loop's first node, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "cycle_start",
    complexity: "O(n)",
    reference: `def cycle_start(head: ListNode | None) -> int:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            break
    else:
        return -1
    slow = head
    while slow is not fast:
        slow = slow.next
        fast = fast.next
    pos, cur = 0, head
    while cur is not slow:
        cur = cur.next
        pos += 1
    return pos
`,
    tests: [
      { args: "build_cycle_list([3, 2, 0, -4], 1)", visible: true, note: "example 1" },
      { args: "build_cycle_list([1, 2], 0)", visible: true, note: "example 2" },
      { args: "build_cycle_list([1], -1)", visible: true, note: "example 3 – no loop" },
      { args: "build_cycle_list([], -1)", note: "empty" },
      { args: "build_cycle_list([1], 0)", note: "self loop" },
      { args: "build_cycle_list([7, 7, 7, 7], 2)", note: "equal values" },
      { args: "build_cycle_list(list(range(10)), 9)", note: "loop at the tail" },
      { gen: "args = (build_cycle_list(list(range(10**5)), 12345),)", large: true, note: "100,000 nodes" },
      { gen: "args = (build_cycle_list(list(range(10**5)), -1),)", large: true, note: "100,000 nodes, no loop" },
    ],
  },
  hints: [
    "A set of visited nodes finds the first repeated node directly.",
    "Floyd, phase two: after slow and fast meet, put one pointer back at the head. Move both **one** step at a time; they meet exactly at the loop's start.",
    "meet with slow/fast (return -1 if fast hits None)\nslow = head\nwhile slow is not fast: slow = slow.next; fast = fast.next\ncount slow's position from the head",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Walk the list remembering positions of visited nodes; the first node seen twice starts the loop."],
      code: `def cycle_start(head: ListNode | None) -> int:
    pos = {}
    i = 0
    while head is not None:
        if id(head) in pos:
            return pos[id(head)]
        pos[id(head)] = i
        head = head.next
        i += 1
    return -1
`,
      time: "O(n)",
      space: "O(n)",
      why: "Direct, with a dictionary.",
    },
    {
      name: "Optimal",
      idea: ["**Floyd's second phase.** If the head is `a` steps from the loop start and they meet `b` steps into the loop, the maths gives `a ≡ (loop length − b)`, so walking `a` steps from the head and from the meeting point lands both on the start.", "Then one more walk counts the position."],
      code: `def cycle_start(head: ListNode | None) -> int:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            break
    else:
        return -1
    slow = head
    while slow is not fast:
        slow = slow.next
        fast = fast.next
    pos, cur = 0, head
    while cur is not slow:
        cur = cur.next
        pos += 1
    return pos
`,
      time: "O(n)",
      space: "O(1)",
      why: "Constant memory, at the cost of a neat proof.",
    },
  ],
  vizInput: "build_cycle_list([3, 2, 0, -4], 1)",
};

export default content;
