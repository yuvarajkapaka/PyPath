import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-implement-min-stack",
  story: "A pile of receipts where the manager often asks: what's the smallest amount currently in the pile?",
  task: [
    "Implement `MinStack` with `push(x)`, `pop()`, `top()` and `get_min()`, all in **O(1)**. Calls are always valid (the stack isn't empty for pop, top and get_min).",
  ],
  examples: [
    { input: "MinStack(); push(-2); push(0); push(-3); get_min(); pop(); top(); get_min()", output: "[None, None, None, None, -3, None, 0, -2]", why: "-3, then 0 on top and -2 as the minimum." },
    { input: "MinStack(); push(5); top(); get_min()", output: "[None, None, 5, 5]", why: "5, 5." },
    { input: "MinStack(); push(1); push(1); pop(); get_min()", output: "[None, None, None, None, 1]", why: "1: one copy is still there." },
  ],
  constraints: ["up to 10⁵ calls", "-2³¹ ≤ x < 2³¹"],
  starter: `class MinStack:
    # A stack that also reports its minimum in O(1).
    def __init__(self):
        pass

    def push(self, x: int) -> None:
        pass

    def pop(self) -> None:
        pass

    def top(self) -> int:
        pass

    def get_min(self) -> int:
        pass
`,
  judge: {
    mode: "ops",
    cls: "MinStack",
    complexity: "O(1) per call",
    reference: `class MinStack:
    def __init__(self):
        self.stack = []  # (value, minimum of the stack up to here)

    def push(self, x: int) -> None:
        low = min(x, self.stack[-1][1]) if self.stack else x
        self.stack.append((x, low))

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1][0]

    def get_min(self) -> int:
        return self.stack[-1][1]
`,
    tests: [
      { args: "[\"MinStack\", \"push\", \"push\", \"push\", \"get_min\", \"pop\", \"top\", \"get_min\"], [[], [-2], [0], [-3], [], [], [], []]", visible: true, note: "example 1" },
      { args: "[\"MinStack\", \"push\", \"top\", \"get_min\"], [[], [5], [], []]", visible: true, note: "example 2" },
      { args: "[\"MinStack\", \"push\", \"push\", \"pop\", \"get_min\"], [[], [1], [1], [], []]", visible: true, note: "example 3 – duplicates" },
      { args: "[\"MinStack\", \"push\", \"push\", \"push\", \"pop\", \"get_min\", \"pop\", \"get_min\"], [[], [3], [2], [1], [], [], [], []]", note: "minimum rises back" },
      { gen: "ops, params = ['MinStack'], [[]]\nfor i in range(50000):\n    ops += ['push', 'get_min']\n    params += [[random.randint(-2**31, 2**31 - 1)], []]\nargs = (ops, params)", large: true, note: "50,000 pushes, each with get_min" },
      { gen: "ops, params = ['MinStack'], [[]]\nsize = 0\nfor _ in range(10**5):\n    if size and random.random() < 0.45:\n        op = random.choice(['pop', 'top', 'get_min'])\n        ops.append(op); params.append([]); size -= op == 'pop'\n    else:\n        ops.append('push'); params.append([random.randint(-10**9, 10**9)]); size += 1\nargs = (ops, params)", large: true, note: "100,000 random calls" },
      { gen: "ops, params = ['MinStack'], [[]]\nfor i in range(30):\n    ops += ['push', 'get_min']\n    params += [[random.randint(-2**31, 2**31 - 1)], []]\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['MinStack'], [[]]\nsize = 0\nfor _ in range(40):\n    if size and random.random() < 0.45:\n        op = random.choice(['pop', 'top', 'get_min'])\n        ops.append(op); params.append([]); size -= op == 'pop'\n    else:\n        ops.append('push'); params.append([random.randint(-10**9, 10**9)]); size += 1\nargs = (ops, params)", note: "a short run of random calls (2)" },
    ],
  },
  hints: [
    "Scanning the stack for the minimum is O(n). What if every entry remembered the minimum **below and including** itself?",
    "Store pairs `(value, min so far)`. On push, the new min is `min(x, previous min)`. Popping removes the pair, so the previous min is automatically back.",
    "push: low = min(x, stack[-1][1]) if stack else x; stack.append((x, low))\nget_min: return stack[-1][1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["A plain list; `get_min` scans it with `min()`."],
      code: `class MinStack:
    def __init__(self):
        self.stack = []

    def push(self, x: int) -> None:
        self.stack.append(x)

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def get_min(self) -> int:
        return min(self.stack)
`,
      time: "O(n) get_min",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Store the running minimum with each entry.** Each level of the stack knows the minimum of everything at or below it, so all operations stay O(1).", "A space-saving variant stores an encoded value (`2x − min`) instead of pairs; it's clever but easy to get wrong."],
      code: `class MinStack:
    def __init__(self):
        self.stack = []  # (value, minimum of the stack up to here)

    def push(self, x: int) -> None:
        low = min(x, self.stack[-1][1]) if self.stack else x
        self.stack.append((x, low))

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1][0]

    def get_min(self) -> int:
        return self.stack[-1][1]
`,
      time: "O(1) per call",
      space: "O(n)",
      why: "Trade a little memory for constant-time minimums.",
    },
  ],
  vizInput: "[\"MinStack\", \"push\", \"push\", \"push\", \"get_min\", \"pop\", \"get_min\"], [[], [-2], [0], [-3], [], [], []]",
};

export default content;
