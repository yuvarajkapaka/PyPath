import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-implement-max-heap",
  story: "A leaderboard that always shows the top score first, built by hand.",
  task: [
    "Implement `MaxHeap` on a Python list **without** `heapq`: `push(x)`, `pop()` (remove and return the largest value, or `-1` if empty), `peek()` (the largest value, or `-1`) and `size()`.",
    "Push and pop must be O(log n).",
  ],
  examples: [
    { input: "MaxHeap(); push(5); push(1); push(8); peek(); pop(); pop(); size()", output: "[None, None, None, None, 8, 8, 5, 1]", why: "The largest value comes out first each time." },
    { input: "MaxHeap(); pop(); peek(); size()", output: "[None, -1, -1, 0]", why: "-1, -1, 0." },
    { input: "MaxHeap(); push(3); push(3); pop(); pop()", output: "[None, None, None, 3, 3]", why: "3 and 3." },
  ],
  constraints: ["up to 10⁵ calls", "-10⁹ ≤ x ≤ 10⁹"],
  starter: `class MaxHeap:
    # A max-heap stored in a list (children of i at 2i + 1 and 2i + 2).
    def __init__(self):
        pass

    def push(self, x: int) -> None:
        pass

    def pop(self) -> int:     # -1 if empty
        pass

    def peek(self) -> int:    # -1 if empty
        pass

    def size(self) -> int:
        pass
`,
  judge: {
    mode: "ops",
    cls: "MaxHeap",
    complexity: "O(log n) per push/pop",
    reference: `class MaxHeap:
    def __init__(self):
        self.a = []

    def push(self, x: int) -> None:
        a = self.a
        a.append(x)
        i = len(a) - 1
        while i > 0 and a[i] > a[(i - 1) // 2]:  # sift up
            p = (i - 1) // 2
            a[i], a[p] = a[p], a[i]
            i = p

    def pop(self) -> int:
        a = self.a
        if not a:
            return -1
        top = a[0]
        last = a.pop()
        if a:
            a[0] = last
            i, n = 0, len(a)
            while True:  # sift down towards the largest child
                best = i
                for c in (2 * i + 1, 2 * i + 2):
                    if c < n and a[c] > a[best]:
                        best = c
                if best == i:
                    break
                a[i], a[best] = a[best], a[i]
                i = best
        return top

    def peek(self) -> int:
        return self.a[0] if self.a else -1

    def size(self) -> int:
        return len(self.a)
`,
    tests: [
      { args: "[\"MaxHeap\", \"push\", \"push\", \"push\", \"peek\", \"pop\", \"pop\", \"size\"], [[], [5], [1], [8], [], [], [], []]", visible: true, note: "example 1" },
      { args: "[\"MaxHeap\", \"pop\", \"peek\", \"size\"], [[], [], [], []]", visible: true, note: "example 2 – empty" },
      { args: "[\"MaxHeap\", \"push\", \"push\", \"pop\", \"pop\"], [[], [3], [3], [], []]", visible: true, note: "example 3 – duplicates" },
      { args: "[\"MaxHeap\"] + [\"push\"] * 7 + [\"pop\"] * 8, [[]] + [[v] for v in [4, -2, 9, 0, 7, -2, 3]] + [[]] * 8", note: "push seven, pop eight" },
      { args: "[\"MaxHeap\", \"push\", \"pop\", \"push\", \"push\", \"peek\", \"size\"], [[], [10], [], [20], [15], [], []]", note: "reuse after emptying" },
      { gen: "ops, params = ['MaxHeap'], [[]]\nfor _ in range(30):\n    r = random.random()\n    if r < 0.5:\n        ops.append('push'); params.append([random.randint(0, 9)])\n    elif r < 0.8:\n        ops.append('pop'); params.append([])\n    else:\n        ops.append(random.choice(['peek', 'size'])); params.append([])\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['MaxHeap'], [[]]\nfor _ in range(30):\n    r = random.random()\n    if r < 0.5:\n        ops.append('push'); params.append([random.randint(0, 9)])\n    elif r < 0.8:\n        ops.append('pop'); params.append([])\n    else:\n        ops.append(random.choice(['peek', 'size'])); params.append([])\nargs = (ops, params)", note: "a short run of random calls (2)" },
      { gen: "ops, params = ['MaxHeap'], [[]]\nfor _ in range(10**5):\n    r = random.random()\n    if r < 0.5:\n        ops.append('push'); params.append([random.randint(-10**9, 10**9)])\n    elif r < 0.8:\n        ops.append('pop'); params.append([])\n    else:\n        ops.append(random.choice(['peek', 'size'])); params.append([])\nargs = (ops, params)", large: true, note: "100,000 random calls" },
    ],
  },
  hints: [
    "Store the heap in a list: the root at index 0, children of i at 2i + 1 and 2i + 2.",
    "push: append, then sift up while the item is larger than its parent. pop: save the root, move the last item to the root, sift it down towards the largest child.",
    "push: append; sift up\npop: top = a[0]; a[0] = a.pop() (if items remain); sift down; return top",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep an unsorted list and scan it with `max()` for peek and pop."],
      code: `class MaxHeap:
    def __init__(self):
        self.a = []

    def push(self, x: int) -> None:
        self.a.append(x)

    def pop(self) -> int:
        if not self.a:
            return -1
        v = max(self.a)
        self.a.remove(v)
        return v

    def peek(self) -> int:
        return max(self.a) if self.a else -1

    def size(self) -> int:
        return len(self.a)
`,
      time: "O(n) per pop",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Array heap with sift up and sift down.** The tree is complete, so its height is log n and each operation walks one path."],
      code: `class MaxHeap:
    def __init__(self):
        self.a = []

    def push(self, x: int) -> None:
        a = self.a
        a.append(x)
        i = len(a) - 1
        while i > 0 and a[i] > a[(i - 1) // 2]:  # sift up
            p = (i - 1) // 2
            a[i], a[p] = a[p], a[i]
            i = p

    def pop(self) -> int:
        a = self.a
        if not a:
            return -1
        top = a[0]
        last = a.pop()
        if a:
            a[0] = last
            i, n = 0, len(a)
            while True:  # sift down towards the largest child
                best = i
                for c in (2 * i + 1, 2 * i + 2):
                    if c < n and a[c] > a[best]:
                        best = c
                if best == i:
                    break
                a[i], a[best] = a[best], a[i]
                i = best
        return top

    def peek(self) -> int:
        return self.a[0] if self.a else -1

    def size(self) -> int:
        return len(self.a)
`,
      time: "O(log n)",
      space: "O(n)",
      why: "The data structure behind every priority queue.",
    },
  ],
  vizInput: "[\"MaxHeap\", \"push\", \"push\", \"push\", \"peek\", \"pop\", \"pop\", \"size\"], [[], [5], [1], [8], [], [], [], []]",
};

export default content;
