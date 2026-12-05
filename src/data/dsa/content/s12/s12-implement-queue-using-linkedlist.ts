import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-implement-queue-using-linkedlist",
  story: "A conga line: newcomers join at the tail, and the dancer at the head leaves first.",
  task: [
    "Implement `LinkedQueue` with a **singly linked list** of `ListNode`s, keeping both a head (front) and a tail (back) pointer.",
    "Methods: `enqueue(x)`, `dequeue()` and `front()` (both `-1` when empty), `size()`, `is_empty()`.",
  ],
  examples: [
    { input: "LinkedQueue(); enqueue(3); enqueue(7); front(); dequeue(); size()", output: "[None, None, None, 3, 3, 1]", why: "3, 3, 1." },
    { input: "LinkedQueue(); dequeue(); is_empty()", output: "[None, -1, True]", why: "-1, True." },
    { input: "LinkedQueue(); enqueue(1); dequeue(); enqueue(2); front()", output: "[None, None, 1, None, 2]", why: "1, then 2. (The tail must be reset when the queue empties.)" },
  ],
  constraints: ["up to 10⁵ calls", "0 ≤ x ≤ 10⁹"],
  starter: `class LinkedQueue:
    # A queue made of ListNode objects, with head and tail pointers.
    def __init__(self):
        pass

    def enqueue(self, x: int) -> None:
        pass

    def dequeue(self) -> int:   # -1 if empty
        pass

    def front(self) -> int:     # -1 if empty
        pass

    def size(self) -> int:
        pass

    def is_empty(self) -> bool:
        pass
`,
  judge: {
    mode: "ops",
    cls: "LinkedQueue",
    complexity: "O(1) per call",
    reference: `class LinkedQueue:
    def __init__(self):
        self.head = self.tail = None
        self.count = 0

    def enqueue(self, x: int) -> None:
        node = ListNode(x)
        if self.tail is None:
            self.head = self.tail = node
        else:
            self.tail.next = node
            self.tail = node
        self.count += 1

    def dequeue(self) -> int:
        if self.head is None:
            return -1
        x = self.head.val
        self.head = self.head.next
        if self.head is None:
            self.tail = None
        self.count -= 1
        return x

    def front(self) -> int:
        return self.head.val if self.head is not None else -1

    def size(self) -> int:
        return self.count

    def is_empty(self) -> bool:
        return self.head is None
`,
    tests: [
      { args: "[\"LinkedQueue\", \"enqueue\", \"enqueue\", \"front\", \"dequeue\", \"size\"], [[], [3], [7], [], [], []]", visible: true, note: "example 1" },
      { args: "[\"LinkedQueue\", \"dequeue\", \"is_empty\"], [[], [], []]", visible: true, note: "example 2 – empty" },
      { args: "[\"LinkedQueue\", \"enqueue\", \"dequeue\", \"enqueue\", \"front\"], [[], [1], [], [2], []]", visible: true, note: "example 3 – refill" },
      { args: "[\"LinkedQueue\", \"enqueue\", \"enqueue\", \"enqueue\", \"dequeue\", \"dequeue\", \"dequeue\", \"dequeue\", \"size\"], [[], [1], [2], [3], [], [], [], [], []]", note: "dequeue past empty" },
      { gen: "ops, params = ['LinkedQueue'], [[]]\nfor _ in range(100000):\n    op, p = random.choices([('enqueue', '[random.randint(0, 10**9)]'), ('enqueue', '[random.randint(0, 10**9)]'), ('dequeue', '[]'), ('front', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", large: true, note: "100,000 random calls" },
      { gen: "ops, params = ['LinkedQueue'], [[]]\nfor _ in range(40):\n    op, p = random.choices([('enqueue', '[random.randint(0, 10**9)]'), ('enqueue', '[random.randint(0, 10**9)]'), ('dequeue', '[]'), ('front', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['LinkedQueue'], [[]]\nfor _ in range(40):\n    op, p = random.choices([('enqueue', '[random.randint(0, 10**9)]'), ('enqueue', '[random.randint(0, 10**9)]'), ('dequeue', '[]'), ('front', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (2)" },
      { gen: "ops, params = ['LinkedQueue'], [[]]\nfor _ in range(40):\n    op, p = random.choices([('enqueue', '[random.randint(0, 10**9)]'), ('enqueue', '[random.randint(0, 10**9)]'), ('dequeue', '[]'), ('front', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (3)" },
    ],
  },
  hints: [
    "Add at the tail, remove at the head: both O(1) if you keep both pointers.",
    "Watch the edge cases: enqueue into an empty queue sets both head and tail; dequeuing the last node must clear the tail too.",
    "enqueue: node = ListNode(x); if tail is None: head = tail = node else: tail.next = node; tail = node\ndequeue: x = head.val; head = head.next; if head is None: tail = None",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Head for removal, tail for insertion.** Two pointers make both ends O(1)."],
      code: `class LinkedQueue:
    def __init__(self):
        self.head = self.tail = None
        self.count = 0

    def enqueue(self, x: int) -> None:
        node = ListNode(x)
        if self.tail is None:
            self.head = self.tail = node
        else:
            self.tail.next = node
            self.tail = node
        self.count += 1

    def dequeue(self) -> int:
        if self.head is None:
            return -1
        x = self.head.val
        self.head = self.head.next
        if self.head is None:
            self.tail = None
        self.count -= 1
        return x

    def front(self) -> int:
        return self.head.val if self.head is not None else -1

    def size(self) -> int:
        return self.count

    def is_empty(self) -> bool:
        return self.head is None
`,
      time: "O(1) per call",
      space: "O(n)",
      why: "No capacity limit and no shifting.",
    },
  ],
  vizInput: "[\"LinkedQueue\", \"enqueue\", \"enqueue\", \"dequeue\", \"front\"], [[], [3], [7], [], []]",
};

export default content;
