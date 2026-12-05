import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s18-longest-word-with-all-prefixes",
  story: "Building a word one letter at a time where every intermediate stage must also be a real word: 'a', 'ap', 'app', 'appl', 'apple'.",
  task: [
    "Return the longest word in `words` such that **every prefix** of it is also in `words`. On a tie, return the lexicographically smallest. Return `\"\"` if there is none.",
  ],
  examples: [
    { input: "words = ['n', 'ni', 'nin', 'ninj', 'ninja', 'ninga']", output: "'ninja'", why: "\"ninga\" is missing \"ning\": \"ninja\"." },
    { input: "words = ['ab', 'bc']", output: "''", why: "No single letters: \"\"." },
    { input: "words = ['a', 'banana', 'app', 'appl', 'ap', 'apply', 'apple']", output: "'apple'", why: "\"apple\" and \"apply\": \"apple\"." },
  ],
  constraints: ["1 ≤ words ≤ 10⁵", "total letters ≤ 10⁵"],
  starter: `def longest_complete_word(words: list[str]) -> str:
    # Return the longest word whose every prefix is present.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_complete_word",
    complexity: "O(total letters)",
    reference: `def longest_complete_word(words: list[str]) -> str:
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
        node["$"] = True
    best = ""
    for w in words:
        if len(w) < len(best) or (len(w) == len(best) and w >= best):
            continue
        node = root
        for ch in w:  # every prefix must end a word
            node = node[ch]
            if "$" not in node:
                break
        else:
            best = w
    return best
`,
    tests: [
      { args: "[\"n\", \"ni\", \"nin\", \"ninj\", \"ninja\", \"ninga\"]", visible: true, note: "example 1" },
      { args: "[\"ab\", \"bc\"]", visible: true, note: "example 2" },
      { args: "[\"a\", \"banana\", \"app\", \"appl\", \"ap\", \"apply\", \"apple\"]", visible: true, note: "example 3" },
      { args: "[\"z\"]", note: "one letter" },
      { args: "[\"b\", \"a\"]", note: "a tie of single letters" },
      { args: "[\"w\", \"wo\", \"wor\", \"worl\", \"world\"]", note: "a full chain" },
      { args: "[\"k\", \"ki\", \"kir\", \"kira\", \"kiran\"]", note: "five letters" },
      { gen: "w = ''.join(random.choice('abc') for _ in range(300))\nwords = [w[:i] for i in range(1, 301)]\nwhile sum(map(len, words)) < 10**5 - 10:\n    words.append(''.join(random.choice('abc') for _ in range(random.randint(1, 10))))\nrandom.shuffle(words)\nargs = (words,)", large: true, note: "about 10,000 words with a 300-letter chain" },
      { gen: "words = [''.join(random.choice('ab') for _ in range(random.randint(1, 8))) for _ in range(15000)]\nargs = (words,)", large: true, note: "15,000 short words" },
    ],
  },
  hints: [
    "You need to check, for each word, whether all of its prefixes are words. A set works, but checking every prefix by slicing is O(L²) per word.",
    "Put all words into a trie with end-of-word flags. Then for each word, walk its path: every node on the way must be marked as a word end. Keep the best word (longest, then smallest).",
    "build trie with end flags\nfor w: walk; all nodes end-marked → candidate\nkeep longest, smallest on ties",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["A set of words, checking every prefix by slicing."],
      code: `def longest_complete_word(words: list[str]) -> str:
    present = set(words)
    best = ""
    for w in words:
        if all(w[:i] in present for i in range(1, len(w))):
            if len(w) > len(best) or (len(w) == len(best) and w < best):
                best = w
    return best
`,
      time: "O(Σ L²)",
      space: "O(total letters)",
      why: "Simple; slower for long words.",
    },
    {
      name: "Optimal",
      idea: ["**Trie with end flags; walk each word once.**"],
      code: `def longest_complete_word(words: list[str]) -> str:
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
        node["$"] = True
    best = ""
    for w in words:
        if len(w) < len(best) or (len(w) == len(best) and w >= best):
            continue
        node = root
        for ch in w:  # every prefix must end a word
            node = node[ch]
            if "$" not in node:
                break
        else:
            best = w
    return best
`,
      time: "O(total letters)",
      space: "O(total letters)",
      why: "The trie checks all prefixes in one walk.",
    },
  ],
  vizInput: "[\"n\", \"ni\", \"nin\", \"ninj\", \"ninja\", \"ninga\"]",
};

export default content;
