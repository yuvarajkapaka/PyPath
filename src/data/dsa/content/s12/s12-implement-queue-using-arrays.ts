import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-implement-queue-using-arrays",
  story: "A revolving sushi belt with a fixed number of plates: new dishes go in behind the last one, and the oldest comes off first.",
  task: [
    "Implement `ArrayQueue(capacity)` as a **circular queue** in a fixed-size list:",
    "`enqueue(x)` adds x at the back and returns `True` (or `False` if full). `dequeue()` removes and returns the front, `front()` returns it; both give `-1` when empty. Also `size()` and `is_empty()`.",
    "Freed slots at the start must be reused, so wrap indexes around with `% capacity`.",
  ],
  examples: [
    { input: "ArrayQueue(2); enqueue(3); enqueue(4); enqueue(5); dequeue(); enqueue(5); front(); size()", output: "[None, True, True, False, 3, True, 4, 2]", why: "The third enqueue fails; after a dequeue there's room again." },
    { input: "ArrayQueue(3); dequeue(); is_empty()", output: "[None, -1, True]", why: "-1 and True." },
    { input: "ArrayQueue(1); enqueue(7); front(); dequeue(); is_empty()", output: "[None, True, 7, 7, True]", why: "7, 7, True." },
  ],
  constraints: ["1 ≤ capacity ≤ 10⁵", "up to 10⁵ calls", "0 ≤ x ≤ 10⁹"],
  starter: `class ArrayQueue:
    # A circular queue in a fixed-size list of \`capacity\` slots.
    def __init__(self, capacity: int):
        pass

    def enqueue(self, x: int) -> bool:   # False if full
        pass

    def dequeue(self) -> int:            # -1 if empty
        pass

    def front(self) -> int:              # -1 if empty
        pass

    def size(self) -> int:
        pass

    def is_empty(self) -> bool:
        pass
`,
  judge: {
    mode: "ops",
    cls: "ArrayQueue",
    complexity: "O(1) per call",
    reference: `class ArrayQueue:
    def __init__(self, capacity: int):
        self.data = [0] * capacity
        self.head = 0
        self.count = 0

    def enqueue(self, x: int) -> bool:
        if self.count == len(self.data):
            return False
        self.data[(self.head + self.count) % len(self.data)] = x
        self.count += 1
        return True

    def dequeue(self) -> int:
        if self.count == 0:
            return -1
        x = self.data[self.head]
        self.head = (self.head + 1) % len(self.data)
        self.count -= 1
        return x

    def front(self) -> int:
        return self.data[self.head] if self.count else -1

    def size(self) -> int:
        return self.count

    def is_empty(self) -> bool:
        return self.count == 0
`,
    tests: [
      { args: "[\"ArrayQueue\", \"enqueue\", \"enqueue\", \"enqueue\", \"dequeue\", \"enqueue\", \"front\", \"size\"], [[2], [3], [4], [5], [], [5], [], []]", visible: true, note: "example 1" },
      { args: "[\"ArrayQueue\", \"dequeue\", \"is_empty\"], [[3], [], []]", visible: true, note: "example 2 – empty" },
      { args: "[\"ArrayQueue\", \"enqueue\", \"front\", \"dequeue\", \"is_empty\"], [[1], [7], [], [], []]", visible: true, note: "example 3" },
      { args: "[\"ArrayQueue\", \"enqueue\", \"enqueue\", \"enqueue\", \"dequeue\", \"dequeue\", \"enqueue\", \"enqueue\", \"dequeue\", \"dequeue\", \"dequeue\", \"dequeue\"], [[3], [1], [2], [3], [], [], [4], [5], [], [], [], []]", note: "wrap around" },
      { gen: "ops, params = ['ArrayQueue'], [[500]]\nfor _ in range(100000):\n    op, p = random.choices([('enqueue', '[random.randint(0, 10**9)]'), ('enqueue', '[random.randint(0, 10**9)]'), ('dequeue', '[]'), ('front', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", large: true, note: "100,000 random calls" },
      { gen: "ops, params = ['ArrayQueue'], [[3]]\nfor _ in range(40):\n    op, p = random.choices([('enqueue', '[random.randint(0, 10**9)]'), ('enqueue', '[random.randint(0, 10**9)]'), ('dequeue', '[]'), ('front', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['ArrayQueue'], [[3]]\nfor _ in range(40):\n    op, p = random.choices([('enqueue', '[random.randint(0, 10**9)]'), ('enqueue', '[random.randint(0, 10**9)]'), ('dequeue', '[]'), ('front', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (2)" },
      { gen: "ops, params = ['ArrayQueue'], [[3]]\nfor _ in range(40):\n    op, p = random.choices([('enqueue', '[random.randint(0, 10**9)]'), ('enqueue', '[random.randint(0, 10**9)]'), ('dequeue', '[]'), ('front', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (3)" },
    ],
  },
  hints: [
    "Track the index of the front (`head`) and how many items are stored (`count`).",
    "The back slot is `(head + count) % capacity`. Dequeue reads `data[head]` and moves head forward with wrap-around.",
    "enqueue: if count == cap: False; data[(head + count) % cap] = x; count += 1\ndequeue: if count == 0: -1; x = data[head]; head = (head + 1) % cap; count -= 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep a growing Python list and `pop(0)` to dequeue (ignoring the fixed array)."],
      code: `class ArrayQueue:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.items = []

    def enqueue(self, x: int) -> bool:
        if len(self.items) == self.cap:
            return False
        self.items.append(x)
        return True

    def dequeue(self) -> int:
        return self.items.pop(0) if self.items else -1

    def front(self) -> int:
        return self.items[0] if self.items else -1

    def size(self) -> int:
        return len(self.items)

    def is_empty(self) -> bool:
        return not self.items
`,
      time: "O(n) per dequeue",
      space: "O(capacity)",
      why: "It works, but `pop(0)` shifts every item: exactly what a circular array avoids.",
    },
    {
      name: "Optimal",
      idea: ["**Circular array with head and count.** Indexes wrap with `% capacity`, so slots are reused and nothing ever shifts."],
      code: `class ArrayQueue:
    def __init__(self, capacity: int):
        self.data = [0] * capacity
        self.head = 0
        self.count = 0

    def enqueue(self, x: int) -> bool:
        if self.count == len(self.data):
            return False
        self.data[(self.head + self.count) % len(self.data)] = x
        self.count += 1
        return True

    def dequeue(self) -> int:
        if self.count == 0:
            return -1
        x = self.data[self.head]
        self.head = (self.head + 1) % len(self.data)
        self.count -= 1
        return x

    def front(self) -> int:
        return self.data[self.head] if self.count else -1

    def size(self) -> int:
        return self.count

    def is_empty(self) -> bool:
        return self.count == 0
`,
      time: "O(1) per call",
      space: "O(capacity)",
      why: "The standard fixed-memory queue.",
    },
  ],
  vizInput: "[\"ArrayQueue\", \"enqueue\", \"enqueue\", \"dequeue\", \"enqueue\", \"front\"], [[2], [3], [4], [], [5], []]",
};

export default content;
