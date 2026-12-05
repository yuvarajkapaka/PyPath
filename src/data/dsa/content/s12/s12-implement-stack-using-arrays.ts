import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-implement-stack-using-arrays",
  story: "A spring-loaded plate dispenser with room for exactly `capacity` plates.",
  task: [
    "Implement `ArrayStack(capacity)` on a **fixed-size list** with an index for the top (no `append` or `pop` on the list):",
    "`push(x)` adds x and returns `True`, or returns `False` if the stack is full. `pop()` removes and returns the top, `top()` returns it without removing; both return `-1` when empty. `size()` and `is_empty()` do what they say.",
    "Values are non-negative. Each test is a list of calls; the judge compares every return value.",
  ],
  examples: [
    { input: "ArrayStack(2); push(5); push(8); push(1); top(); pop(); pop(); pop(); is_empty()", output: "[None, True, True, False, 8, 8, 5, -1, True]", why: "The third push fails (full). Pops give 8, 5 and then -1." },
    { input: "ArrayStack(3); size(); push(4); size()", output: "[None, 0, True, 1]", why: "0, then 1." },
    { input: "ArrayStack(1); pop(); top()", output: "[None, -1, -1]", why: "Both -1." },
  ],
  constraints: ["1 ≤ capacity ≤ 10⁵", "up to 10⁵ calls", "0 ≤ x ≤ 10⁹"],
  starter: `class ArrayStack:
    # A stack in a fixed-size list of \`capacity\` slots (don't use append/pop).
    def __init__(self, capacity: int):
        pass

    def push(self, x: int) -> bool:   # False if full
        pass

    def pop(self) -> int:             # -1 if empty
        pass

    def top(self) -> int:             # -1 if empty
        pass

    def size(self) -> int:
        pass

    def is_empty(self) -> bool:
        pass
`,
  judge: {
    mode: "ops",
    cls: "ArrayStack",
    complexity: "O(1) per call",
    reference: `class ArrayStack:
    def __init__(self, capacity: int):
        self.data = [0] * capacity
        self.top_index = -1

    def push(self, x: int) -> bool:
        if self.top_index + 1 == len(self.data):
            return False
        self.top_index += 1
        self.data[self.top_index] = x
        return True

    def pop(self) -> int:
        if self.top_index < 0:
            return -1
        x = self.data[self.top_index]
        self.top_index -= 1
        return x

    def top(self) -> int:
        return self.data[self.top_index] if self.top_index >= 0 else -1

    def size(self) -> int:
        return self.top_index + 1

    def is_empty(self) -> bool:
        return self.top_index < 0
`,
    tests: [
      { args: "[\"ArrayStack\", \"push\", \"push\", \"push\", \"top\", \"pop\", \"pop\", \"pop\", \"is_empty\"], [[2], [5], [8], [1], [], [], [], [], []]", visible: true, note: "example 1" },
      { args: "[\"ArrayStack\", \"size\", \"push\", \"size\"], [[3], [], [4], []]", visible: true, note: "example 2" },
      { args: "[\"ArrayStack\", \"pop\", \"top\"], [[1], [], []]", visible: true, note: "example 3 – empty" },
      { args: "[\"ArrayStack\", \"push\", \"pop\", \"push\", \"push\", \"top\", \"size\"], [[3], [1], [], [2], [3], [], []]", note: "reuse the slots" },
      { args: "[\"ArrayStack\", \"push\", \"push\", \"top\", \"is_empty\"], [[1], [0], [9], [], []]", note: "capacity 1 and a zero" },
      { gen: "ops, params = ['ArrayStack'], [[1000]]\nfor _ in range(100000):\n    op, p = random.choices([('push', '[random.randint(0, 10**9)]'), ('push', '[random.randint(0, 10**9)]'), ('pop', '[]'), ('top', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", large: true, note: "100,000 random calls" },
      { gen: "ops, params = ['ArrayStack'], [[4]]\nfor _ in range(40):\n    op, p = random.choices([('push', '[random.randint(0, 10**9)]'), ('push', '[random.randint(0, 10**9)]'), ('pop', '[]'), ('top', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['ArrayStack'], [[4]]\nfor _ in range(40):\n    op, p = random.choices([('push', '[random.randint(0, 10**9)]'), ('push', '[random.randint(0, 10**9)]'), ('pop', '[]'), ('top', '[]'), ('size', '[]')], k=1)[0]\n    ops.append(op)\n    params.append(eval(p))\nargs = (ops, params)", note: "a short run of random calls (2)" },
    ],
  },
  hints: [
    "Keep `top_index`, the index of the top item (−1 when empty).",
    "push: check for room, move `top_index` up, write the value. pop: read the value, move `top_index` down. The slot's old value can stay; it's beyond the top.",
    "push: if top_index + 1 == capacity: return False; top_index += 1; data[top_index] = x\npop: if top_index < 0: return -1; x = data[top_index]; top_index -= 1; return x",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Array plus a top index.** Every operation touches one slot."],
      code: `class ArrayStack:
    def __init__(self, capacity: int):
        self.data = [0] * capacity
        self.top_index = -1

    def push(self, x: int) -> bool:
        if self.top_index + 1 == len(self.data):
            return False
        self.top_index += 1
        self.data[self.top_index] = x
        return True

    def pop(self) -> int:
        if self.top_index < 0:
            return -1
        x = self.data[self.top_index]
        self.top_index -= 1
        return x

    def top(self) -> int:
        return self.data[self.top_index] if self.top_index >= 0 else -1

    def size(self) -> int:
        return self.top_index + 1

    def is_empty(self) -> bool:
        return self.top_index < 0
`,
      time: "O(1) per call",
      space: "O(capacity)",
      why: "This is how stacks are built in languages with fixed arrays.",
    },
  ],
  vizInput: "[\"ArrayStack\", \"push\", \"push\", \"push\", \"pop\", \"top\"], [[2], [5], [8], [1], [], []]",
};

export default content;
