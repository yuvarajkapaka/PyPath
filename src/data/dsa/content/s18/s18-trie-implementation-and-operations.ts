import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s18-trie-implementation-and-operations",
  story: "A phone keyboard suggesting words as you type: it must know instantly whether what you've typed so far starts any word in its dictionary.",
  task: [
    "Implement a `Trie` with `insert(word)`, `search(word)` (was exactly this word inserted?) and `starts_with(prefix)` (does any inserted word start with it?). Words are lowercase.",
    "Each operation should take time proportional to the word's length, not the number of stored words.",
  ],
  examples: [
    { input: "Trie(); insert('apple'); search('apple'); search('app'); starts_with('app'); insert('app'); search('app')", output: "[None, None, True, False, True, None, True]", why: "None, True, False, True, None, True." },
    { input: "Trie(); search('a'); starts_with('a')", output: "[None, False, False]", why: "False, False." },
    { input: "Trie(); insert('cat'); starts_with('cat'); search('ca')", output: "[None, None, True, False]", why: "True, False." },
  ],
  constraints: ["1 ≤ word length ≤ 2000", "up to 3 × 10⁴ calls"],
  starter: `class Trie:
    # A prefix tree of lowercase words.
    def __init__(self):
        pass

    def insert(self, word: str) -> None:
        pass

    def search(self, word: str) -> bool:
        # Was this exact word inserted?
        pass

    def starts_with(self, prefix: str) -> bool:
        # Was any word with this prefix inserted?
        pass
`,
  judge: {
    mode: "ops",
    cls: "Trie",
    complexity: "O(length) per call",
    reference: `class Trie:
    def __init__(self):
        self.root = {}  # each node maps a letter to its child node

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True  # marks the end of a word

    def _walk(self, s: str):
        node = self.root
        for ch in s:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and "$" in node

    def starts_with(self, prefix: str) -> bool:
        return self._walk(prefix) is not None
`,
    tests: [
      { args: "[\"Trie\", \"insert\", \"search\", \"search\", \"starts_with\", \"insert\", \"search\"], [[], [\"apple\"], [\"apple\"], [\"app\"], [\"app\"], [\"app\"], [\"app\"]]", visible: true, note: "example 1" },
      { args: "[\"Trie\", \"search\", \"starts_with\"], [[], [\"a\"], [\"a\"]]", visible: true, note: "example 2" },
      { args: "[\"Trie\", \"insert\", \"starts_with\", \"search\"], [[], [\"cat\"], [\"cat\"], [\"ca\"]]", visible: true, note: "example 3" },
      { args: "[\"Trie\", \"insert\", \"insert\", \"search\", \"search\", \"starts_with\"], [[], [\"a\"], [\"a\"], [\"a\"], [\"aa\"], [\"aa\"]]", note: "a word inserted twice" },
      { args: "[\"Trie\", \"insert\", \"insert\", \"starts_with\", \"starts_with\", \"search\"], [[], [\"dog\"], [\"dot\"], [\"do\"], [\"dox\"], [\"do\"]]", note: "a shared prefix" },
      { args: "[\"Trie\", \"insert\", \"search\", \"starts_with\"], [[], [\"abc\"], [\"abcd\"], [\"abcd\"]]", note: "longer than any word" },
      { args: "[\"Trie\", \"insert\", \"insert\", \"search\", \"search\"], [[], [\"ab\"], [\"abcd\"], [\"abc\"], [\"abcd\"]]", note: "a gap in the middle" },
      { gen: "words = set()\nwhile len(words) < 20000:\n    words.add(''.join(random.choice('abc') for _ in range(random.randint(1, 10))))\nwords = sorted(words)\nops, params = ['Trie'], [[]]\nfor w in words[:10000]:\n    ops.append('insert'); params.append([w])\nfor _ in range(30000):\n    w = random.choice(words)\n    if random.random() < 0.5:\n        ops.append('search'); params.append([w])\n    else:\n        ops.append('starts_with'); params.append([w[:random.randint(1, len(w))]])\nargs = (ops, params)", large: true, note: "10,000 words, 30,000 queries" },
      { gen: "ops = ['Trie', 'insert'] + ['starts_with'] * 3000\nparams = [[], ['a' * 2000]] + [['a' * random.randint(1, 2000)] for _ in range(3000)]\nargs = (ops, params)", large: true, note: "a 2000-letter word" },
    ],
  },
  hints: [
    "Store words letter by letter in a tree: words that share a prefix share the path for it.",
    "Each node holds a map from letter to child, plus a flag saying whether a word ends there. `search` walks the word and checks the flag; `starts_with` only needs the walk to succeed.",
    "insert: walk/create children; mark the end\nsearch: walk; return reached and end-marked\nstarts_with: walk; return reached",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep a list of words and scan it for every query."],
      code: `class Trie:
    def __init__(self):
        self.words = []

    def insert(self, word: str) -> None:
        self.words.append(word)

    def search(self, word: str) -> bool:
        return any(w == word for w in self.words)

    def starts_with(self, prefix: str) -> bool:
        return any(w.startswith(prefix) for w in self.words)
`,
      time: "O(words · length) per query",
      space: "O(total letters)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**A trie of nested dictionaries.** The work per call depends only on the word's length."],
      code: `class Trie:
    def __init__(self):
        self.root = {}  # each node maps a letter to its child node

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True  # marks the end of a word

    def _walk(self, s: str):
        node = self.root
        for ch in s:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and "$" in node

    def starts_with(self, prefix: str) -> bool:
        return self._walk(prefix) is not None
`,
      time: "O(length) per call",
      space: "O(total letters)",
      why: "The structure behind autocomplete and spell-checkers.",
    },
  ],
  vizInput: "[\"Trie\", \"insert\", \"search\", \"search\", \"starts_with\", \"insert\", \"search\"], [[], [\"apple\"], [\"apple\"], [\"app\"], [\"app\"], [\"app\"], [\"app\"]]",
};

export default content;
