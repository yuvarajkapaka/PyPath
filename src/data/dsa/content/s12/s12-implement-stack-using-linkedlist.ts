import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-implement-stack-using-linkedlist",
  story: "A pile of stacked boxes where each box only knows the box underneath it.",
  task: [
    "Implement `LinkedStack` with a **singly linked list** of `ListNode`s (no Python list): push and pop at the head.",
    "Methods: `push(x)`, `pop()` and `top()` (both `-1` when empty), `size()`, `is_empty()`.",
  ],
  examples: [
    { input: "LinkedStack(); push(3); push(7); top(); pop(); size()", output: "[None, None, None, 7, 7, 1]", why: "7, 7, 1." },
    { input: "LinkedStack(); pop(); is_empty()", output: "[None, -1, True]", why: "-1, True." },
    { input: "LinkedStack(); push(0); is_empty(); pop(); top()", output: "[None, None, False, 0, -1]", why: "False, 0, -1." },
  ],
  constraints: ["up to 10⁵ calls", "0 ≤ x ≤ 10⁹"],
  starter: `class LinkedStack:
    # A stack made of ListNode objects (val, next).
    def __init__(self):
        pass

    def push(self, x: int) -> None:
        pass

    def pop(self) -> int:     # -1 if empty
        pass

    def top(self) -> int:     # -1 if empty
        pass

    def size(self) -> int:
        pass

    def is_empty(self) -> bool:
        pass
`,
  judge: {
    mode: "ops",
    cls: "LinkedStack",
    complexity: "O(1) per call",
    reference: `class LinkedStack:
    def __init__(self):
        self.head = None
        self.count = 0

    def push(self, x: int) -> None:
        self.head = ListNode(x, self.head)
        self.count += 1

    def pop(self) -> int:
        if self.head is None:
            return -1
        x = self.head.val
        self.head = self.head.next
        self.count -= 1
        return x

    def top(self) -> int:
        return self.head.val if self.head is not None else -1

    def size(self) -> int:
        return self.count

    def is_empty(self) -> bool:
        return self.head is None
`,
    tests: [
      { args: "[\"LinkedStack\", \"push\", \"push\", \"top\", \"pop\", \"size\"], [[], [3], [7], [], [], []]", visible: true, note: "example 1" },
      { args: "[\"LinkedStack\", \"pop\", \"is_empty\"], [[], [], []]", visible: true, note: "example 2 – empty" },
      { args: "[\"LinkedStack\", \"push\", \"is_empty\", \"pop\", \"top\"], [[], [0], [], [], []]", visible: true, note: "example 3" },
      { args: "[\"LinkedStack\", \"push\", \"push\", \"push\", \"pop\", \"pop\", \"pop\", \"pop\", \"size\"], [[], [1], [2], [3], [], [], [], [], []]", note: "pop past empty" },
      { gen: "ops, params = ['LinkedStack'], [[]]\nfor _ in range(100000):\n    op, p = random.choices([('push', '[random.randint(0, 10**9)]'), ('push', '[random.randint(0, 10**9)]'), ('pop', '[]'), ('top', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", large: true, note: "100,000 random calls" },
      { gen: "ops, params = ['LinkedStack'], [[]]\nfor _ in range(40):\n    op, p = random.choices([('push', '[random.randint(0, 10**9)]'), ('push', '[random.randint(0, 10**9)]'), ('pop', '[]'), ('top', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['LinkedStack'], [[]]\nfor _ in range(40):\n    op, p = random.choices([('push', '[random.randint(0, 10**9)]'), ('push', '[random.randint(0, 10**9)]'), ('pop', '[]'), ('top', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (2)" },
      { gen: "ops, params = ['LinkedStack'], [[]]\nfor _ in range(40):\n    op, p = random.choices([('push', '[random.randint(0, 10**9)]'), ('push', '[random.randint(0, 10**9)]'), ('pop', '[]'), ('top', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (3)" },
    ],
  },
  hints: [
    "The head of a linked list is the easiest place to add and remove.",
    "push: a new node pointing at the old head becomes the head. pop: read the head's value, then move head to `head.next`. Keep a counter for size.",
    "push: head = ListNode(x, head); count += 1\npop: if head is None: return -1; x = head.val; head = head.next; count -= 1; return x",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Push and pop at the head.** Both are a couple of pointer updates; a counter makes `size` O(1)."],
      code: `class LinkedStack:
    def __init__(self):
        self.head = None
        self.count = 0

    def push(self, x: int) -> None:
        self.head = ListNode(x, self.head)
        self.count += 1

    def pop(self) -> int:
        if self.head is None:
            return -1
        x = self.head.val
        self.head = self.head.next
        self.count -= 1
        return x

    def top(self) -> int:
        return self.head.val if self.head is not None else -1

    def size(self) -> int:
        return self.count

    def is_empty(self) -> bool:
        return self.head is None
`,
      time: "O(1) per call",
      space: "O(n)",
      why: "No capacity limit.",
    },
  ],
  vizInput: "[\"LinkedStack\", \"push\", \"push\", \"pop\", \"top\"], [[], [3], [7], [], []]",
};

export default content;
