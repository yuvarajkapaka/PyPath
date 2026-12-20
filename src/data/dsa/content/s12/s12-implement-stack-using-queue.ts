import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-implement-stack-using-queue",
  story: "A tube that only lets things in at one end and out at the other, used to fake a pile where the newest item comes out first.",
  task: [
    "Implement `MyStack` using only queue operations on a `collections.deque`: `append` to the back, `popleft` from the front, `len` and `[0]`.",
    "Methods: `push(x)`, `pop()` (remove and return the top), `top()` and `empty()`. Calls are always valid (no pop or top on an empty stack).",
  ],
  examples: [
    { input: "MyStack(); push(1); push(2); top(); pop(); empty()", output: "[None, None, None, 2, 2, False]", why: "2, 2, False." },
    { input: "MyStack(); push(9); pop(); empty()", output: "[None, None, 9, True]", why: "9, True." },
    { input: "MyStack(); push(1); push(2); push(3); pop(); pop(); top()", output: "[None, None, None, None, 3, 2, 1]", why: "3, 2, then top is 1." },
  ],
  constraints: ["up to 2 × 10⁴ calls", "the stack never holds more than 1000 items"],
  starter: `from collections import deque


class MyStack:
    # A stack built from a queue (append / popleft only).
    def __init__(self):
        pass

    def push(self, x: int) -> None:
        pass

    def pop(self) -> int:
        pass

    def top(self) -> int:
        pass

    def empty(self) -> bool:
        pass
`,
  judge: {
    mode: "ops",
    cls: "MyStack",
    complexity: "O(n) push, O(1) pop",
    reference: `from collections import deque


class MyStack:
    def __init__(self):
        self.q = deque()

    def push(self, x: int) -> None:
        self.q.append(x)
        for _ in range(len(self.q) - 1):  # rotate so x is at the front
            self.q.append(self.q.popleft())

    def pop(self) -> int:
        return self.q.popleft()

    def top(self) -> int:
        return self.q[0]

    def empty(self) -> bool:
        return not self.q
`,
    tests: [
      { args: "[\"MyStack\", \"push\", \"push\", \"top\", \"pop\", \"empty\"], [[], [1], [2], [], [], []]", visible: true, note: "example 1" },
      { args: "[\"MyStack\", \"push\", \"pop\", \"empty\"], [[], [9], [], []]", visible: true, note: "example 2" },
      { args: "[\"MyStack\", \"push\", \"push\", \"push\", \"pop\", \"pop\", \"top\"], [[], [1], [2], [3], [], [], []]", visible: true, note: "example 3" },
      { args: "[\"MyStack\", \"empty\", \"push\", \"top\", \"empty\"], [[], [], [0], [], []]", note: "starts empty" },
      { gen: "ops, params = ['MyStack'], [[]]\nsize = 0\nfor _ in range(2 * 10**4):\n    if size and (size >= 1000 or random.random() < 0.5):\n        op = random.choice(['pop', 'top', 'empty'])\n        ops.append(op); params.append([])\n        size -= op == 'pop'\n    else:\n        ops.append('push'); params.append([random.randint(0, 10**9)]); size += 1\nargs = (ops, params)", large: true, note: "20,000 calls" },
      { gen: "ops, params = ['MyStack'], [[]]\nsize = 0\nfor _ in range(40):\n    if size and (size >= 5 or random.random() < 0.5):\n        op = random.choice(['pop', 'top', 'empty'])\n        ops.append(op); params.append([])\n        size -= op == 'pop'\n    else:\n        ops.append('push'); params.append([random.randint(0, 10**9)]); size += 1\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['MyStack'], [[]]\nsize = 0\nfor _ in range(40):\n    if size and (size >= 5 or random.random() < 0.5):\n        op = random.choice(['pop', 'top', 'empty'])\n        ops.append(op); params.append([])\n        size -= op == 'pop'\n    else:\n        ops.append('push'); params.append([random.randint(0, 10**9)]); size += 1\nargs = (ops, params)", note: "a short run of random calls (2)" },
      { gen: "ops, params = ['MyStack'], [[]]\nsize = 0\nfor _ in range(40):\n    if size and (size >= 5 or random.random() < 0.5):\n        op = random.choice(['pop', 'top', 'empty'])\n        ops.append(op); params.append([])\n        size -= op == 'pop'\n    else:\n        ops.append('push'); params.append([random.randint(0, 10**9)]); size += 1\nargs = (ops, params)", note: "a short run of random calls (3)" },
    ],
  },
  hints: [
    "A queue gives back the **oldest** item; a stack needs the **newest**. Can you rearrange the queue after each push?",
    "After appending x, rotate the queue: pop from the front and append to the back `len − 1` times. Now x is at the front, so `popleft` behaves like a stack pop.",
    "push: q.append(x); repeat len(q) - 1 times: q.append(q.popleft())\npop: return q.popleft()\ntop: return q[0]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["**Two queues.** Push into an empty helper queue, move everything from the main queue behind it, then swap the two."],
      code: `from collections import deque


class MyStack:
    def __init__(self):
        self.q = deque()

    def push(self, x: int) -> None:
        helper = deque([x])
        while self.q:
            helper.append(self.q.popleft())
        self.q = helper

    def pop(self) -> int:
        return self.q.popleft()

    def top(self) -> int:
        return self.q[0]

    def empty(self) -> bool:
        return not self.q
`,
      time: "O(n) push, O(1) pop",
      space: "O(n)",
      why: "Same cost, one extra queue.",
    },
    {
      name: "Optimal",
      idea: ["**One queue with rotation.** Rotating after each push keeps the newest item at the front. Push costs O(n), everything else O(1).", "(You can instead make push O(1) and pop O(n); which is better depends on which call is more common.)"],
      code: `from collections import deque


class MyStack:
    def __init__(self):
        self.q = deque()

    def push(self, x: int) -> None:
        self.q.append(x)
        for _ in range(len(self.q) - 1):  # rotate so x is at the front
            self.q.append(self.q.popleft())

    def pop(self) -> int:
        return self.q.popleft()

    def top(self) -> int:
        return self.q[0]

    def empty(self) -> bool:
        return not self.q
`,
      time: "O(n) push, O(1) others",
      space: "O(n)",
      why: "Only one queue.",
    },
  ],
  vizInput: "[\"MyStack\", \"push\", \"push\", \"push\", \"pop\", \"top\"], [[], [1], [2], [3], [], []]",
};

export default content;
