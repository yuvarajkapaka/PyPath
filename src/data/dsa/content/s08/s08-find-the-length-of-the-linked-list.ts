import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-find-the-length-of-the-linked-list",
  story: "Counting the coaches of a train by walking from the engine to the last coach.",
  task: [
    "Given the `head` of a singly linked list, return how many nodes it has.",
  ],
  examples: [
    { input: "head = 3 → 4 → 5", output: "3", why: "Three nodes." },
    { input: "head = None", output: "0", why: "An empty list has length 0." },
    { input: "head = 7", output: "1", why: "One node." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def length_of_list(head: ListNode | None) -> int:
    # Return the number of nodes.
    pass
`,
  judge: {
    mode: "exact",
    fn: "length_of_list",
    complexity: "O(n)",
    reference: `def length_of_list(head: ListNode | None) -> int:
    count = 0
    cur = head
    while cur is not None:
        count += 1
        cur = cur.next
    return count
`,
    tests: [
      { args: "build_list([3, 4, 5])", visible: true, note: "example 1" },
      { args: "build_list([])", visible: true, note: "example 2 – empty" },
      { args: "build_list([7])", visible: true, note: "example 3" },
      { args: "build_list([1, 1])", note: "two equal values" },
      { args: "build_list(range(10))", note: "ten nodes" },
      { args: "build_list([0, -1, 0])", note: "zeros and negatives" },
      { args: "build_list([5] * 25)", note: "25 nodes" },
      { args: "build_list(range(100))", note: "100 nodes" },
      { gen: "args = (build_list(range(10**5)),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "There's no stored size. How do you know when you've reached the end?",
    "Walk from the head, adding 1 per node, until `cur` becomes None.",
    "count = 0\ncur = head\nwhile cur:\n    count += 1\n    cur = cur.next\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["The recursive idea (0 for an empty list, else 1 + the length of the rest), written with an explicit stack so long lists don't overflow."],
      code: `def length_of_list(head: ListNode | None) -> int:
    count = 0
    stack = [head]
    while stack:  # recursion written with an explicit stack, so long lists don't overflow
        node = stack.pop()
        if node is not None:
            count += 1
            stack.append(node.next)
    return count
`,
      time: "O(n)",
      space: "O(1)",
      why: "Same count; the recursive form would need n stack frames.",
    },
    {
      name: "Optimal",
      idea: ["**Walk and count.** One pass from head to tail."],
      code: `def length_of_list(head: ListNode | None) -> int:
    count = 0
    cur = head
    while cur is not None:
        count += 1
        cur = cur.next
    return count
`,
      time: "O(n)",
      space: "O(1)",
      why: "The traversal every linked-list problem starts with.",
    },
  ],
  vizInput: "build_list([3, 4, 5])",
};

export default content;
