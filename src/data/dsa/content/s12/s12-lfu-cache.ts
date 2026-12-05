import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-lfu-cache",
  story: "A small shop shelf: when it's full, the product sold least often makes way. Ties go to the one that's been untouched longest.",
  task: [
    "Implement `LFUCache(capacity)`:",
    "`get(key)` returns the value or `-1`. `put(key, value)` stores or updates. When a new key doesn't fit, evict the key with the **lowest use count**; among ties, the **least recently used** one.",
    "A key's use count starts at 1 when inserted and goes up by one on every `get` or `put` of it. Aim for O(1) per call.",
  ],
  examples: [
    { input: "LFUCache(2); put(1, 1); put(2, 2); get(1); put(3, 3); get(2); get(3); put(4, 4); get(1); get(3); get(4)", output: "[None, None, None, 1, None, -1, 3, None, -1, 3, 4]", why: "Key 2 (used once) goes for 3; then 1 and 3 tie at two uses, and 1 is older, so it goes for 4." },
    { input: "LFUCache(1); put(1, 10); put(2, 20); get(1); get(2)", output: "[None, None, None, -1, 20]", why: "-1, 20." },
    { input: "LFUCache(2); put(1, 1); put(1, 7); get(1)", output: "[None, None, None, 7]", why: "7." },
  ],
  constraints: ["1 ≤ capacity ≤ 2 × 10⁴", "0 ≤ key, value ≤ 10⁹", "up to 10⁵ calls"],
  starter: `class LFUCache:
    # Evict the least frequently used key (ties: least recently used).
    def __init__(self, capacity: int):
        pass

    def get(self, key: int) -> int:   # -1 if missing
        pass

    def put(self, key: int, value: int) -> None:
        pass
`,
  judge: {
    mode: "ops",
    cls: "LFUCache",
    complexity: "O(1) per call",
    reference: `class LFUCache:
    def __init__(self, capacity: int):
        from collections import OrderedDict, defaultdict

        self.cap = capacity
        self.entry = {}  # key -> [value, count]
        self.buckets = defaultdict(OrderedDict)  # count -> keys in recency order (oldest first)
        self.min_count = 0

    def _bump(self, key: int) -> None:
        value, count = self.entry[key]
        del self.buckets[count][key]
        if not self.buckets[count]:
            del self.buckets[count]
            if self.min_count == count:
                self.min_count += 1
        self.entry[key] = [value, count + 1]
        self.buckets[count + 1][key] = None

    def get(self, key: int) -> int:
        if key not in self.entry:
            return -1
        self._bump(key)
        return self.entry[key][0]

    def put(self, key: int, value: int) -> None:
        if self.cap == 0:
            return
        if key in self.entry:
            self.entry[key][0] = value
            self._bump(key)
            return
        if len(self.entry) == self.cap:
            old, _ = self.buckets[self.min_count].popitem(last=False)
            if not self.buckets[self.min_count]:
                del self.buckets[self.min_count]
            del self.entry[old]
        self.entry[key] = [value, 1]
        self.buckets[1][key] = None
        self.min_count = 1
`,
    tests: [
      { args: "[\"LFUCache\", \"put\", \"put\", \"get\", \"put\", \"get\", \"get\", \"put\", \"get\", \"get\", \"get\"], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [3], [4, 4], [1], [3], [4]]", visible: true, note: "example 1" },
      { args: "[\"LFUCache\", \"put\", \"put\", \"get\", \"get\"], [[1], [1, 10], [2, 20], [1], [2]]", visible: true, note: "example 2" },
      { args: "[\"LFUCache\", \"put\", \"put\", \"get\"], [[2], [1, 1], [1, 7], [1]]", visible: true, note: "example 3 – update" },
      { args: "[\"LFUCache\", \"put\", \"put\", \"put\", \"put\", \"get\", \"get\", \"get\"], [[2], [3, 1], [2, 1], [2, 2], [4, 4], [2], [3], [4]]", note: "the update raised key 2's count" },
      { args: "[\"LFUCache\", \"put\", \"put\", \"put\", \"get\", \"get\", \"get\", \"put\", \"get\", \"get\"], [[3], [1, 1], [2, 2], [3, 3], [1], [2], [3], [4, 4], [1], [4]]", note: "all tie: the oldest goes" },
      { gen: "ops, params = ['LFUCache'], [[20000]]\nfor _ in range(10**5):\n    if random.random() < 0.4:\n        ops.append('get'); params.append([random.randint(0, 40000)])\n    else:\n        ops.append('put'); params.append([random.randint(0, 40000), random.randint(0, 10**9)])\nargs = (ops, params)", large: true, note: "100,000 calls, capacity 20,000" },
      { gen: "ops, params = ['LFUCache'], [[3]]\nfor _ in range(40):\n    if random.random() < 0.4:\n        ops.append('get'); params.append([random.randint(0, 8)])\n    else:\n        ops.append('put'); params.append([random.randint(0, 8), random.randint(0, 10**9)])\nargs = (ops, params)", note: "a short run of random calls (1)" },
      { gen: "ops, params = ['LFUCache'], [[3]]\nfor _ in range(40):\n    if random.random() < 0.4:\n        ops.append('get'); params.append([random.randint(0, 8)])\n    else:\n        ops.append('put'); params.append([random.randint(0, 8), random.randint(0, 10**9)])\nargs = (ops, params)", note: "a short run of random calls (2)" },
    ],
  },
  hints: [
    "Track, for every key, its value and use count. The hard part is finding 'lowest count, then oldest' quickly.",
    "Group keys by count: `count → keys in recency order` (an OrderedDict per count). Keep `min_count`. A use moves a key from bucket c to bucket c + 1 (and bumps `min_count` if bucket c emptied and was the minimum).",
    "get/put existing: bump(key)\nput new when full: evict buckets[min_count].popitem(last=False)\nnew key: count 1, buckets[1][key] = None, min_count = 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Store value, count and last-use time per key; to evict, scan every key for the smallest (count, time)."],
      code: `class LFUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.data = {}  # key -> [value, count, last_used]
        self.clock = 0

    def get(self, key: int) -> int:
        if key not in self.data:
            return -1
        self.clock += 1
        e = self.data[key]
        e[1] += 1
        e[2] = self.clock
        return e[0]

    def put(self, key: int, value: int) -> None:
        if self.cap == 0:
            return
        self.clock += 1
        if key in self.data:
            e = self.data[key]
            e[0] = value
            e[1] += 1
            e[2] = self.clock
            return
        if len(self.data) == self.cap:
            victim = min(self.data, key=lambda k: (self.data[k][1], self.data[k][2]))
            del self.data[victim]
        self.data[key] = [value, 1, self.clock]
`,
      time: "O(capacity) per eviction",
      space: "O(capacity)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Buckets of keys by count, each in recency order, plus `min_count`.** A new key always has count 1, so `min_count` resets to 1 on insertion; a use only ever moves `min_count` up by one.", "Each bucket is an OrderedDict (a hash map with a doubly linked list inside), so removal, insertion and 'oldest' are all O(1)."],
      code: `class LFUCache:
    def __init__(self, capacity: int):
        from collections import OrderedDict, defaultdict

        self.cap = capacity
        self.entry = {}  # key -> [value, count]
        self.buckets = defaultdict(OrderedDict)  # count -> keys in recency order (oldest first)
        self.min_count = 0

    def _bump(self, key: int) -> None:
        value, count = self.entry[key]
        del self.buckets[count][key]
        if not self.buckets[count]:
            del self.buckets[count]
            if self.min_count == count:
                self.min_count += 1
        self.entry[key] = [value, count + 1]
        self.buckets[count + 1][key] = None

    def get(self, key: int) -> int:
        if key not in self.entry:
            return -1
        self._bump(key)
        return self.entry[key][0]

    def put(self, key: int, value: int) -> None:
        if self.cap == 0:
            return
        if key in self.entry:
            self.entry[key][0] = value
            self._bump(key)
            return
        if len(self.entry) == self.cap:
            old, _ = self.buckets[self.min_count].popitem(last=False)
            if not self.buckets[self.min_count]:
                del self.buckets[self.min_count]
            del self.entry[old]
        self.entry[key] = [value, 1]
        self.buckets[1][key] = None
        self.min_count = 1
`,
      time: "O(1) per call",
      space: "O(capacity)",
      why: "LRU's idea applied once per frequency level.",
    },
  ],
  vizInput: "[\"LFUCache\", \"put\", \"put\", \"get\", \"put\", \"get\"], [[2], [1, 1], [2, 2], [1], [3, 3], [2]]",
};

export default content;
