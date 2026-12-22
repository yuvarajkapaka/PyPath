import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s18-trie-implementation-and-advanced-operations",
  story: "A search engine's query log: the same search is typed many times, and analysts ask how often a query, or any query with a given prefix, was made.",
  task: [
    "Implement a `Trie` that stores words **with repeats**: `insert(word)`, `count_words_equal_to(word)`, `count_words_starting_with(prefix)` and `erase(word)` (removes one copy; the word is guaranteed to be present).",
  ],
  examples: [
    { input: "Trie(); insert('apple'); insert('apple'); count_words_equal_to('apple'); count_words_starting_with('app'); erase('apple'); count_words_equal_to('apple')", output: "[None, None, None, 2, 2, None, 1]", why: "2, 2, then 1 after an erase." },
    { input: "Trie(); insert('ab'); insert('abc'); count_words_starting_with('ab'); count_words_equal_to('a')", output: "[None, None, None, 2, 0]", why: "2, 0." },
    { input: "Trie(); count_words_starting_with('z')", output: "[None, 0]", why: "0." },
  ],
  constraints: ["1 ≤ word length ≤ 1000", "up to 3 × 10⁴ calls"],
  starter: `class Trie:
    # A prefix tree that counts repeated words.
    def __init__(self):
        pass

    def insert(self, word: str) -> None:
        pass

    def count_words_equal_to(self, word: str) -> int:
        pass

    def count_words_starting_with(self, prefix: str) -> int:
        pass

    def erase(self, word: str) -> None:
        # Remove one copy of word (it is always present).
        pass
`,
  judge: {
    mode: "ops",
    cls: "Trie",
    complexity: "O(length) per call",
    reference: `class Trie:
    def __init__(self):
        self.root = {"#": 0, "$": 0}  # '#': words passing through, '$': words ending here

    def insert(self, word: str) -> None:
        node = self.root
        node["#"] += 1
        for ch in word:
            node = node.setdefault(ch, {"#": 0, "$": 0})
            node["#"] += 1
        node["$"] += 1

    def _walk(self, s: str):
        node = self.root
        for ch in s:
            node = node.get(ch)
            if node is None:
                return None
        return node

    def count_words_equal_to(self, word: str) -> int:
        node = self._walk(word)
        return node["$"] if node else 0

    def count_words_starting_with(self, prefix: str) -> int:
        node = self._walk(prefix)
        return node["#"] if node else 0

    def erase(self, word: str) -> None:
        node = self.root
        node["#"] -= 1
        for ch in word:
            node = node[ch]
            node["#"] -= 1  # counts reach zero rather than deleting nodes
        node["$"] -= 1
`,
    tests: [
      { args: "[\"Trie\", \"insert\", \"insert\", \"count_words_equal_to\", \"count_words_starting_with\", \"erase\", \"count_words_equal_to\"], [[], [\"apple\"], [\"apple\"], [\"apple\"], [\"app\"], [\"apple\"], [\"apple\"]]", visible: true, note: "example 1" },
      { args: "[\"Trie\", \"insert\", \"insert\", \"count_words_starting_with\", \"count_words_equal_to\"], [[], [\"ab\"], [\"abc\"], [\"ab\"], [\"a\"]]", visible: true, note: "example 2" },
      { args: "[\"Trie\", \"count_words_starting_with\"], [[], [\"z\"]]", visible: true, note: "example 3" },
      { args: "[\"Trie\", \"insert\", \"erase\", \"count_words_starting_with\", \"count_words_equal_to\"], [[], [\"x\"], [\"x\"], [\"x\"], [\"x\"]]", note: "insert then erase" },
      { args: "[\"Trie\", \"insert\", \"insert\", \"insert\", \"erase\", \"count_words_starting_with\", \"count_words_equal_to\"], [[], [\"ab\"], [\"ab\"], [\"abc\"], [\"ab\"], [\"a\"], [\"ab\"]]", note: "erase one copy of two" },
      { args: "[\"Trie\", \"insert\", \"count_words_equal_to\", \"count_words_starting_with\"], [[], [\"hello\"], [\"hell\"], [\"hello\"]]", note: "a prefix isn't a word" },
      { args: "[\"Trie\", \"insert\", \"insert\", \"erase\", \"count_words_starting_with\"], [[], [\"abc\"], [\"abd\"], [\"abc\"], [\"ab\"]]", note: "siblings" },
      { gen: "words = set()\nwhile len(words) < 3000:\n    words.add(''.join(random.choice('ab') for _ in range(random.randint(1, 12))))\nwords = sorted(words)\nops, params = ['Trie'], [[]]\nbag = []\nfor _ in range(30000):\n    r = random.random()\n    if r < 0.4 or not bag:\n        w = random.choice(words)\n        bag.append(w)\n        ops.append('insert'); params.append([w])\n    elif r < 0.55:\n        w = bag.pop(random.randrange(len(bag)))\n        ops.append('erase'); params.append([w])\n    elif r < 0.75:\n        ops.append('count_words_equal_to'); params.append([random.choice(words)])\n    else:\n        w = random.choice(words)\n        ops.append('count_words_starting_with'); params.append([w[:random.randint(1, len(w))]])\nargs = (ops, params)", large: true, note: "30,000 mixed calls" },
      { gen: "words = set()\nwhile len(words) < 3000:\n    words.add(''.join(random.choice('ab') for _ in range(random.randint(1, 12))))\nwords = sorted(words)\nops, params = ['Trie'], [[]]\nbag = []\nfor _ in range(18000):\n    w = random.choice(words)\n    bag.append(w)\n    ops.append('insert'); params.append([w])\nfor _ in range(12000):\n    r = random.random()\n    if r < 0.1:\n        w = bag.pop(random.randrange(len(bag)))\n        ops.append('erase'); params.append([w])\n    elif r < 0.55:\n        ops.append('count_words_equal_to'); params.append([random.choice(words)])\n    else:\n        w = random.choice(words)\n        ops.append('count_words_starting_with'); params.append([w[:random.randint(1, len(w))]])\nargs = (ops, params)", large: true, note: "18,000 inserts, then 12,000 mixed calls" },
    ],
  },
  hints: [
    "A plain end-of-word flag can't count repeats or prefixes. What could each node store instead?",
    "Keep two counters per node: how many stored words pass through it (prefix count) and how many end at it (word count). Insert adds 1 along the path; erase subtracts 1.",
    "insert: walk/create; pass += 1 at every node; end += 1 at the last\ncount_equal: end at the last node (0 if missing)\ncount_prefix: pass at the last node\nerase: subtract along the path",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep every inserted word in a list."],
      code: `class Trie:
    def __init__(self):
        self.words = []

    def insert(self, word: str) -> None:
        self.words.append(word)

    def count_words_equal_to(self, word: str) -> int:
        return sum(w == word for w in self.words)

    def count_words_starting_with(self, prefix: str) -> int:
        return sum(w.startswith(prefix) for w in self.words)

    def erase(self, word: str) -> None:
        self.words.remove(word)
`,
      time: "O(words · length) per query",
      space: "O(total letters)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Counters in every node.** Prefix counts make 'how many words start with …' a single walk."],
      code: `class Trie:
    def __init__(self):
        self.root = {"#": 0, "$": 0}  # '#': words passing through, '$': words ending here

    def insert(self, word: str) -> None:
        node = self.root
        node["#"] += 1
        for ch in word:
            node = node.setdefault(ch, {"#": 0, "$": 0})
            node["#"] += 1
        node["$"] += 1

    def _walk(self, s: str):
        node = self.root
        for ch in s:
            node = node.get(ch)
            if node is None:
                return None
        return node

    def count_words_equal_to(self, word: str) -> int:
        node = self._walk(word)
        return node["$"] if node else 0

    def count_words_starting_with(self, prefix: str) -> int:
        node = self._walk(prefix)
        return node["#"] if node else 0

    def erase(self, word: str) -> None:
        node = self.root
        node["#"] -= 1
        for ch in word:
            node = node[ch]
            node["#"] -= 1  # counts reach zero rather than deleting nodes
        node["$"] -= 1
`,
      time: "O(length) per call",
      space: "O(total letters)",
      why: "Storing aggregates in the nodes answers counting queries instantly.",
    },
  ],
  vizInput: "[\"Trie\", \"insert\", \"insert\", \"count_words_equal_to\", \"count_words_starting_with\", \"erase\", \"count_words_equal_to\"], [[], [\"apple\"], [\"apple\"], [\"apple\"], [\"app\"], [\"apple\"], [\"apple\"]]",
};

export default content;
