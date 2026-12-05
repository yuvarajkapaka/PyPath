import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-lru-cache",
  story: "A desk with room for only a few open files. When you need space, the file you haven't touched for the longest goes back to the cabinet.",
  task: [
    "Implement `LRUCache(capacity)`:",
    "`get(key)` returns the value, or `-1` if the key isn't stored. `put(key, value)` stores or updates the value. If that adds a key beyond the capacity, first evict the **least recently used** key.",
    "Both `get` and `put` count as using the key. Both must run in O(1) on average.",
  ],
  examples: [
    { input: "LRUCache(2); put(1, 1); put(2, 2); get(1); put(3, 3); get(2); put(4, 4); get(1); get(3); get(4)", output: "[None, None, None, 1, None, -1, None, -1, 3, 4]", why: "Using key 1 saves it, so 2 is evicted, then 1 when 4 arrives." },
    { input: "LRUCache(1); put(2, 1); get(2); put(3, 2); get(2); get(3)", output: "[None, None, 1, None, -1, 2]", why: "1, -1, 2." },
    { input: "LRUCache(2); put(1, 1); put(1, 5); get(1)", output: "[None, None, None, 5]", why: "5, and no eviction." },
  ],
  constraints: ["1 ≤ capacity ≤ 5 × 10⁴", "0 ≤ key, value ≤ 10⁹", "up to 2 × 10⁵ calls"],
  starter: `class LRUCache:
    # Keep at most \`capacity\` keys; evict the least recently used.
    def __init__(self, capacity: int):
        pass

    def get(self, key: int) -> int:   # -1 if missing
        pass

    def put(self, key: int, value: int) -> None:
        pass
`,
  judge: {
    mode: "ops",
    cls: "LRUCache",
    complexity: "O(1) per call",
    reference: `class LRUCache:
    class _Node:
        __slots__ = ("key", "val", "prev", "next")

        def __init__(self, key=0, val=0):
            self.key, self.val = key, val
            self.prev = self.next = None

    def __init__(self, capacity: int):
        self.cap = capacity
        self.map = {}
        self.head, self.tail = self._Node(), self._Node()  # sentinels: head.next is the most recent
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node) -> None:
        node.prev.next, node.next.prev = node.next, node.prev

    def _add_front(self, node) -> None:
        node.next, node.prev = self.head.next, self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.map.get(key)
        if node is None:
            return -1
        self._remove(node)
        self._add_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        node = self.map.get(key)
        if node is not None:
            node.val = value
            self._remove(node)
            self._add_front(node)
            return
        if len(self.map) == self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.key]
        node = self._Node(key, value)
        self.map[key] = node
        self._add_front(node)
`,
    tests: [
      { args: "[\"LRUCache\", \"put\", \"put\", \"get\", \"put\", \"get\", \"put\", \"get\", \"get\", \"get\"], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]", visible: true, note: "example 1" },
      { args: "[\"LRUCache\", \"put\", \"get\", \"put\", \"get\", \"get\"], [[1], [2, 1], [2], [3, 2], [2], [3]]", visible: true, note: "example 2" },
      { args: "[\"LRUCache\", \"put\", \"put\", \"get\"], [[2], [1, 1], [1, 5], [1]]", visible: true, note: "example 3 – update" },
      { args: "[\"LRUCache\", \"put\", \"put\", \"put\", \"put\", \"get\", \"get\"], [[2], [2, 1], [1, 1], [2, 3], [4, 1], [1], [2]]", note: "an update counts as a use" },
      { args: "[\"LRUCache\", \"get\"], [[3], [7]]", note: "missing key" },
      { gen: "ops, params = ['LRUCache'], [[50000]]\nfor _ in range(2 * 10**5):\n    if random.random() < 0.5:\n        ops.append('get'); params.append([random.randint(0, 10**5)])\n    else:\n        ops.append('put'); params.append([random.randint(0, 10**5), random.randint(0, 10**9)])\nargs = (ops, params)", large: true, note: "200,000 calls, capacity 50,000" },
      { gen: "ops, params = ['LRUCache'], [[3]]\nfor _ in range(60):\n    if random.random() < 0.5:\n        ops.append('get'); params.append([random.randint(0, 8)])\n    else:\n        ops.append('put'); params.append([random.randint(0, 8), random.randint(0, 10**9)])\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['LRUCache'], [[3]]\nfor _ in range(60):\n    if random.random() < 0.5:\n        ops.append('get'); params.append([random.randint(0, 8)])\n    else:\n        ops.append('put'); params.append([random.randint(0, 8), random.randint(0, 10**9)])\nargs = (ops, params)", note: "a short run of random calls (2)" },
    ],
  },
  hints: [
    "You need fast lookup by key (a dict) **and** a fast way to find and move 'least recently used' (an ordering).",
    "Keep a doubly linked list ordered by recency, with sentinel head and tail nodes, plus a dict from key to node. A use moves the node to the front; eviction removes the node before the tail.",
    "get: node = map.get(key); move it to the front; return node.val\nput: if present: update + move to front\n     else: if full: remove tail.prev (and its key from map); add a new node at the front",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["A dict for values plus a Python list of keys in recency order; every use removes the key from the list and appends it."],
      code: `class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.vals = {}
        self.order = []

    def _touch(self, key: int) -> None:
        if key in self.vals:
            self.order.remove(key)
        self.order.append(key)

    def get(self, key: int) -> int:
        if key not in self.vals:
            return -1
        self._touch(key)
        return self.vals[key]

    def put(self, key: int, value: int) -> None:
        if key not in self.vals and len(self.vals) == self.cap:
            old = self.order.pop(0)
            del self.vals[old]
        self._touch(key)
        self.vals[key] = value
`,
      time: "O(capacity) per call",
      space: "O(capacity)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Hash map + doubly linked list.** The dict finds a node in O(1); the list moves or removes it in O(1) because each node knows both neighbours. Sentinels remove the empty-list special cases.", "In everyday Python, `collections.OrderedDict` with `move_to_end` and `popitem(last=False)` does exactly this for you, but interviews usually want the structure itself."],
      code: `class LRUCache:
    class _Node:
        __slots__ = ("key", "val", "prev", "next")

        def __init__(self, key=0, val=0):
            self.key, self.val = key, val
            self.prev = self.next = None

    def __init__(self, capacity: int):
        self.cap = capacity
        self.map = {}
        self.head, self.tail = self._Node(), self._Node()  # sentinels: head.next is the most recent
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node) -> None:
        node.prev.next, node.next.prev = node.next, node.prev

    def _add_front(self, node) -> None:
        node.next, node.prev = self.head.next, self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.map.get(key)
        if node is None:
            return -1
        self._remove(node)
        self._add_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        node = self.map.get(key)
        if node is not None:
            node.val = value
            self._remove(node)
            self._add_front(node)
            return
        if len(self.map) == self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.key]
        node = self._Node(key, value)
        self.map[key] = node
        self._add_front(node)
`,
      time: "O(1) per call",
      space: "O(capacity)",
      why: "The classic design question: two simple structures combined.",
    },
  ],
  vizInput: "[\"LRUCache\", \"put\", \"put\", \"get\", \"put\", \"get\"], [[2], [1, 1], [2, 2], [1], [3, 3], [2]]",
};

export default content;
