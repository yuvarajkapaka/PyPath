import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-find-the-intersection-point-of-y-ll",
  story: "Two roads merge into one. Find the junction where they first share the same stretch.",
  task: [
    "Two singly linked lists may merge at some node and share every node after it (a 'Y' shape). Return the **first shared node**, or `None` if they never meet.",
    "Shared means the same node object, not just an equal value. (The result is shown as the list from that node onward.)",
  ],
  examples: [
    { input: "a = 4 → 1 → [8 → 4 → 5], b = 5 → 6 → 1 → [8 → 4 → 5]", output: "8 → 4 → 5", why: "They meet at the node 8 (the two 1s are different nodes)." },
    { input: "a = 2 → 6 → 4, b = 1 → 5", output: "None", why: "No shared nodes." },
    { input: "a = [7 → 9], b = 3 → [7 → 9]", output: "7 → 9", why: "a starts at the junction." },
  ],
  constraints: ["0 ≤ lengths ≤ 10⁵"],
  starter: `def get_intersection(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    # Return the first node both lists share, or None.
    pass
`,
  judge: {
    mode: "exact",
    fn: "get_intersection",
    complexity: "O(m + n)",
    convert: "list",
    setup: `def y_lists(a, b, common):
    shared = build_list(common)
    def attach(vals):
        head = build_list(vals)
        if head is None:
            return shared
        tail = head
        while tail.next:
            tail = tail.next
        tail.next = shared
        return head
    return attach(a), attach(b)
`,
    reference: `def get_intersection(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    p, q = a, b
    while p is not q:
        p = p.next if p is not None else b
        q = q.next if q is not None else a
    return p
`,
    tests: [
      { args: "*y_lists([4, 1], [5, 6, 1], [8, 4, 5])", visible: true, note: "example 1" },
      { args: "*y_lists([2, 6, 4], [1, 5], [])", visible: true, note: "example 2 – no junction" },
      { args: "*y_lists([], [3], [7, 9])", visible: true, note: "example 3" },
      { args: "*y_lists([], [], [1, 2])", note: "identical lists" },
      { args: "*y_lists([1], [2], [])", note: "two separate single nodes" },
      { args: "*y_lists([1, 2, 3], [], [4])", note: "b is the shared tail" },
      { args: "*y_lists([1, 1], [1, 1, 1], [1])", note: "equal values everywhere" },
      { gen: "args = y_lists(list(range(60000)), list(range(30000)), list(range(40000)))", large: true, note: "long arms and a long shared tail" },
      { gen: "args = y_lists(list(range(10**5)), list(range(10**5)), [])", large: true, note: "two long separate lists" },
    ],
  },
  hints: [
    "Storing every node of one list in a set and walking the other works with O(m) memory.",
    "Two pointers: walk `p` along a then b, and `q` along b then a. Both travel m + n nodes in total, so they line up and meet at the junction (or both reach None together).",
    "p, q = a, b\nwhile p is not q:\n    p = p.next if p else b\n    q = q.next if q else a\nreturn p",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each node of a, scan all of b for the same object."],
      code: `def get_intersection(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    p = a
    while p is not None:
        q = b
        while q is not None:
            if p is q:
                return p
            q = q.next
        p = p.next
    return None
`,
      time: "O(m · n)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Put every node of a in a set (by identity), then walk b until a node is in the set."],
      code: `def get_intersection(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    seen = set()
    while a is not None:
        seen.add(id(a))
        a = a.next
    while b is not None:
        if id(b) in seen:
            return b
        b = b.next
    return None
`,
      time: "O(m + n)",
      space: "O(m)",
      why: "Linear time, linear memory.",
    },
    {
      name: "Optimal",
      idea: ["**Switch lists at the end.** After both pointers have walked their own list and then the other one, they've covered the same distance, so they reach the junction at the same moment.", "If there's no junction, both become None at the same time and the loop ends."],
      code: `def get_intersection(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    p, q = a, b
    while p is not q:
        p = p.next if p is not None else b
        q = q.next if q is not None else a
    return p
`,
      time: "O(m + n)",
      space: "O(1)",
      why: "No length counting and no extra memory.",
    },
  ],
  vizInput: "*y_lists([4, 1], [5, 6, 1], [8, 4, 5])",
  vizCall: `def y_lists(a, b, common):
    shared = build_list(common)
    def attach(vals):
        head = build_list(vals)
        if head is None:
            return shared
        tail = head
        while tail.next:
            tail = tail.next
        tail.next = shared
        return head
    return attach(a), attach(b)

result = get_intersection(*y_lists([4, 1], [5, 6, 1], [8, 4, 5]))
print(pretty(result))
`,
};

export default content;
