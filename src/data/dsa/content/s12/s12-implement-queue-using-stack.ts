import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-implement-queue-using-stack",
  story: "Two stacks of letters on a desk: new letters go on the in-tray; when you need the oldest one, you flip the in-tray onto the out-tray.",
  task: [
    "Implement `MyQueue` using only stack operations on Python lists (`append`, `pop()`, `[-1]`, `len`).",
    "Methods: `push(x)` (to the back), `pop()` (remove and return the front), `peek()` and `empty()`. Calls are always valid.",
  ],
  examples: [
    { input: "MyQueue(); push(1); push(2); peek(); pop(); empty()", output: "[None, None, None, 1, 1, False]", why: "1, 1, False." },
    { input: "MyQueue(); push(5); pop(); empty()", output: "[None, None, 5, True]", why: "5, True." },
    { input: "MyQueue(); push(1); push(2); pop(); push(3); pop(); pop()", output: "[None, None, None, 1, None, 2, 3]", why: "1, 2, 3: always the oldest." },
  ],
  constraints: ["up to 10⁵ calls"],
  starter: `class MyQueue:
    # A queue built from stacks (append / pop() only).
    def __init__(self):
        pass

    def push(self, x: int) -> None:
        pass

    def pop(self) -> int:
        pass

    def peek(self) -> int:
        pass

    def empty(self) -> bool:
        pass
`,
  judge: {
    mode: "ops",
    cls: "MyQueue",
    complexity: "amortised O(1) per call",
    reference: `class MyQueue:
    def __init__(self):
        self.inbox = []
        self.outbox = []

    def _shift(self) -> None:
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())

    def push(self, x: int) -> None:
        self.inbox.append(x)

    def pop(self) -> int:
        self._shift()
        return self.outbox.pop()

    def peek(self) -> int:
        self._shift()
        return self.outbox[-1]

    def empty(self) -> bool:
        return not self.inbox and not self.outbox
`,
    tests: [
      { args: "[\"MyQueue\", \"push\", \"push\", \"peek\", \"pop\", \"empty\"], [[], [1], [2], [], [], []]", visible: true, note: "example 1" },
      { args: "[\"MyQueue\", \"push\", \"pop\", \"empty\"], [[], [5], [], []]", visible: true, note: "example 2" },
      { args: "[\"MyQueue\", \"push\", \"push\", \"pop\", \"push\", \"pop\", \"pop\"], [[], [1], [2], [], [3], [], []]", visible: true, note: "example 3 – interleaved" },
      { args: "[\"MyQueue\", \"empty\", \"push\", \"peek\"], [[], [], [0], []]", note: "starts empty" },
      { gen: "n = 50000\nops = ['MyQueue'] + ['push'] * n + ['pop'] * n\nparams = [[]] + [[i] for i in range(n)] + [[] for _ in range(n)]\nargs = (ops, params)", large: true, note: "50,000 pushes then 50,000 pops" },
      { gen: "ops, params = ['MyQueue'], [[]]\nsize = 0\nfor _ in range(10**5):\n    if size and random.random() < 0.45:\n        op = random.choice(['pop', 'peek'])\n        ops.append(op); params.append([]); size -= op == 'pop'\n    else:\n        ops.append('push'); params.append([random.randint(0, 10**9)]); size += 1\nargs = (ops, params)", large: true, note: "100,000 random calls" },
      { gen: "n = 20\nops = ['MyQueue'] + ['push'] * n + ['pop'] * n\nparams = [[]] + [[i] for i in range(n)] + [[] for _ in range(n)]\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['MyQueue'], [[]]\nsize = 0\nfor _ in range(40):\n    if size and random.random() < 0.45:\n        op = random.choice(['pop', 'peek'])\n        ops.append(op); params.append([]); size -= op == 'pop'\n    else:\n        ops.append('push'); params.append([random.randint(0, 10**9)]); size += 1\nargs = (ops, params)", note: "a short run of random calls (2)" },
    ],
  },
  hints: [
    "One stack reverses the order. Two reversals give the original order back.",
    "Push onto `inbox`. To pop or peek, use `outbox`; only when it's empty, move everything from inbox to outbox (which reverses it, putting the oldest on top).",
    "push: inbox.append(x)\npop/peek: if not outbox: move all of inbox to outbox\n          then outbox.pop() / outbox[-1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep the queue in one stack with the oldest on top: every push moves everything to a helper stack, pushes, and moves it back."],
      code: `class MyQueue:
    def __init__(self):
        self.s = []

    def push(self, x: int) -> None:
        helper = []
        while self.s:
            helper.append(self.s.pop())
        self.s.append(x)
        while helper:
            self.s.append(helper.pop())

    def pop(self) -> int:
        return self.s.pop()

    def peek(self) -> int:
        return self.s[-1]

    def empty(self) -> bool:
        return not self.s
`,
      time: "O(n) per push",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Two stacks, lazy transfer.** Each item moves from inbox to outbox at most once in its life, so a run of n calls costs O(n) in total: amortised O(1) per call."],
      code: `class MyQueue:
    def __init__(self):
        self.inbox = []
        self.outbox = []

    def _shift(self) -> None:
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())

    def push(self, x: int) -> None:
        self.inbox.append(x)

    def pop(self) -> int:
        self._shift()
        return self.outbox.pop()

    def peek(self) -> int:
        self._shift()
        return self.outbox[-1]

    def empty(self) -> bool:
        return not self.inbox and not self.outbox
`,
      time: "amortised O(1)",
      space: "O(n)",
      why: "Each item is moved at most once.",
    },
  ],
  vizInput: "[\"MyQueue\", \"push\", \"push\", \"pop\", \"push\", \"peek\"], [[], [1], [2], [], [3], []]",
};

export default content;
