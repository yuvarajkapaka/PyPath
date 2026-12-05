import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-find-pairs-with-given-sum-in-doubly-linked-list",
  story: "A sorted price list you can read from both ends: which pairs of items cost exactly your budget together?",
  task: [
    "Given a **sorted** doubly linked list of **distinct** integers and a `target`, return every pair `[a, b]` (with `a < b`) of node values that adds up to `target`, ordered by `a` ascending.",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 4 ⇄ 5 ⇄ 6 ⇄ 8 ⇄ 9, target = 7", output: "[[1, 6], [2, 5]]", why: "[1, 6] and [2, 5]." },
    { input: "target = 6", output: "[[1, 5]]", why: "[1, 5]." },
    { input: "target = 10", output: "[]", why: "None." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "sorted, distinct"],
  starter: `def pairs_with_sum(head: DLLNode | None, target: int) -> list[list[int]]:
    # Return all [a, b] with a < b and a + b == target, by a ascending.
    pass
`,
  judge: {
    mode: "exact",
    fn: "pairs_with_sum",
    complexity: "O(n)",
    reference: `def pairs_with_sum(head: DLLNode | None, target: int) -> list[list[int]]:
    out = []
    if head is None:
        return out
    left, right = head, head
    while right.next is not None:
        right = right.next
    while left is not right and left.prev is not right:
        s = left.val + right.val
        if s == target:
            out.append([left.val, right.val])
            left = left.next
            right = right.prev
        elif s < target:
            left = left.next
        else:
            right = right.prev
    return out
`,
    tests: [
      { args: "build_dll([1, 2, 4, 5, 6, 8, 9]), 7", visible: true, note: "example 1" },
      { args: "build_dll([1, 5, 6]), 6", visible: true, note: "example 2" },
      { args: "build_dll([1, 2]), 10", visible: true, note: "example 3 – none" },
      { args: "build_dll([]), 3", note: "empty" },
      { args: "build_dll([4]), 8", note: "one node can't pair with itself" },
      { args: "build_dll([-3, -1, 1, 3]), 0", note: "negatives" },
      { args: "build_dll([1, 2, 3, 4, 5, 6]), 7", note: "three pairs" },
      { gen: "args = (build_dll(list(range(10**5))), 99999)", large: true, note: "100,000 nodes, 50,000 pairs" },
      { gen: "args = (build_dll(sorted(random.sample(range(10**6), 10**5))), 777777)", large: true, note: "100,000 random values" },
    ],
  },
  hints: [
    "Checking every pair is O(n²). The list is sorted and you can walk it backwards.",
    "Two pointers: `left` at the head, `right` at the tail. If the sum is too small move `left` forward; too big, move `right` back; equal, record and move both. Stop when they meet or cross.",
    "left = head; right = tail\nwhile left is not right and left.prev is not right:\n    s = left.val + right.val\n    equal: record; left = left.next; right = right.prev\n    smaller: left = left.next\n    bigger: right = right.prev",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each node, scan every later node."],
      code: `def pairs_with_sum(head: DLLNode | None, target: int) -> list[list[int]]:
    out = []
    a = head
    while a is not None:
        b = a.next
        while b is not None:
            if a.val + b.val == target:
                out.append([a.val, b.val])
            b = b.next
        a = a.next
    return out
`,
      time: "O(n²)",
      space: "O(1) besides the answer",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Two pointers from both ends.** This only works because the list is sorted and doubly linked: `right` can step backwards. The pairs come out in increasing order of `a` automatically."],
      code: `def pairs_with_sum(head: DLLNode | None, target: int) -> list[list[int]]:
    out = []
    if head is None:
        return out
    left, right = head, head
    while right.next is not None:
        right = right.next
    while left is not right and left.prev is not right:
        s = left.val + right.val
        if s == target:
            out.append([left.val, right.val])
            left = left.next
            right = right.prev
        elif s < target:
            left = left.next
        else:
            right = right.prev
    return out
`,
      time: "O(n)",
      space: "O(1) besides the answer",
      why: "Two Sum on a sorted list, done in one sweep.",
    },
  ],
  vizInput: "build_dll([1, 2, 4, 5, 6, 8, 9]), 7",
};

export default content;
