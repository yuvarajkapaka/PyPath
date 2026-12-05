import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-check-if-ll-is-palindrome-or-not",
  story: "Does the train's carriage sequence read the same from the front and from the back?",
  task: [
    "Return `True` if the linked list's values read the same forwards and backwards.",
  ],
  examples: [
    { input: "head = 1 → 2 → 2 → 1", output: "True", why: "Same both ways." },
    { input: "head = 1 → 2", output: "False", why: "Reversed it's 2 → 1." },
    { input: "head = 3 → 4 → 3", output: "True", why: "Odd length works too." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def is_palindrome_list(head: ListNode | None) -> bool:
    # Return True if the values form a palindrome.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_palindrome_list",
    complexity: "O(n)",
    reference: `def is_palindrome_list(head: ListNode | None) -> bool:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    prev = None
    while slow is not None:
        slow.next, prev, slow = prev, slow, slow.next
    a, b = head, prev
    while b is not None:
        if a.val != b.val:
            return False
        a, b = a.next, b.next
    return True
`,
    tests: [
      { args: "build_list([1, 2, 2, 1])", visible: true, note: "example 1" },
      { args: "build_list([1, 2])", visible: true, note: "example 2" },
      { args: "build_list([3, 4, 3])", visible: true, note: "example 3 – odd length" },
      { args: "build_list([])", note: "empty" },
      { args: "build_list([5])", note: "one node" },
      { args: "build_list([1, 2, 3, 2, 2])", note: "almost" },
      { args: "build_list([9, 9])", note: "two equal" },
      { gen: "v = [random.randint(0, 9) for _ in range(5 * 10**4)]\nargs = (build_list(v + v[::-1]),)", large: true, note: "100,000 nodes, a palindrome" },
      { gen: "v = [random.randint(0, 9) for _ in range(5 * 10**4)]\nargs = (build_list(v + [10] + v[::-1][1:] + [11]),)", large: true, note: "100,000 nodes, differs at the end" },
    ],
  },
  hints: [
    "Copying the values into a Python list and comparing it with its reverse works with O(n) extra memory.",
    "For O(1) memory: find the middle (slow/fast), **reverse the second half**, then walk from the head and from the reversed half together, comparing values.",
    "find middle with slow/fast\nreverse from slow onward → prev\ncompare head... with prev... until prev runs out",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the values to a Python list and compare it with its reverse."],
      code: `def is_palindrome_list(head: ListNode | None) -> bool:
    vals = []
    while head is not None:
        vals.append(head.val)
        head = head.next
    return vals == vals[::-1]
`,
      time: "O(n)",
      space: "O(n)",
      why: "Clear and quick to write.",
    },
    {
      name: "Optimal",
      idea: ["**Middle + reverse the second half + compare.** No extra list: the second half is turned around in place so both halves can be walked forward together.", "In a real program you'd reverse the half back afterwards so the caller's list isn't left changed."],
      code: `def is_palindrome_list(head: ListNode | None) -> bool:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    prev = None
    while slow is not None:
        slow.next, prev, slow = prev, slow, slow.next
    a, b = head, prev
    while b is not None:
        if a.val != b.val:
            return False
        a, b = a.next, b.next
    return True
`,
      time: "O(n)",
      space: "O(1)",
      why: "Combines two classic moves: finding the middle and reversing.",
    },
  ],
  vizInput: "build_list([1, 2, 2, 1])",
};

export default content;
