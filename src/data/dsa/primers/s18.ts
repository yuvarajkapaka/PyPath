import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s18",
  kind: "concept",
  story: { title: "Search suggestions as you type", text: ["Type 'ca' into a search box and it offers 'cat', 'car' and 'cake' instantly, even with millions of words stored. It doesn't compare 'ca' against every word.", "Instead the words are stored as a tree of letters. Every word starting with 'c' hangs off one branch, and every word starting with 'ca' hangs off one smaller branch below it. Finding a prefix is just following the letters down."] },
  idea: [
    "A **trie** (prefix tree) stores words letter by letter. Each node has a dict of **children** (letter → node) and a flag marking whether a word **ends** here. Inserting or searching a word of length L takes O(L) steps, however many words are stored.",
    "Add counters to the nodes and a trie answers more: `prefix_count` (how many words pass through this node) and `end_count` (how many copies of a word end here) give 'how many words start with …' and support erasing one copy.",
    "The same structure works on **bits**. Store each number as its 32 bits, highest bit first. To get the largest XOR with x, walk down from the top bit and at each level go to the child with the **opposite** bit if it exists, since a 1 in a high bit beats everything below it. Sorting the numbers and queries lets you insert only the numbers ≤ m before answering each query offline.",
  ],
  visual: {
    "kind": "scene",
    "title": "Inserting 'car' and 'cat', then searching",
    "frames": [
      {
        "caption": "An empty trie: just the root, with no children.",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "•",
                "x": 50,
                "y": 0,
                "label": "root",
                "side": "right"
              }
            ],
            "edges": [],
            "title": "trie"
          }
        ]
      },
      {
        "caption": "Insert 'car': create c → a → r, and mark r as a word end (*).",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "•",
                "x": 50,
                "y": 0,
                "label": "root",
                "side": "right"
              },
              {
                "id": "c",
                "x": 50,
                "y": 33,
                "tone": "hi"
              },
              {
                "id": "a",
                "x": 50,
                "y": 66,
                "tone": "hi"
              },
              {
                "id": "r",
                "x": 22,
                "y": 100,
                "tone": "ok",
                "label": "end *",
                "side": "left"
              }
            ],
            "edges": [
              {
                "a": "•",
                "b": "c"
              },
              {
                "a": "c",
                "b": "a"
              },
              {
                "a": "a",
                "b": "r"
              }
            ],
            "title": "trie",
            "directed": true
          }
        ]
      },
      {
        "caption": "Insert 'cat': c and a already exist; only t is new, and it's marked as an end.",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "•",
                "x": 50,
                "y": 0,
                "label": "root",
                "side": "right"
              },
              {
                "id": "c",
                "x": 50,
                "y": 33
              },
              {
                "id": "a",
                "x": 50,
                "y": 66
              },
              {
                "id": "r",
                "x": 22,
                "y": 100,
                "label": "end *",
                "side": "left"
              },
              {
                "id": "t",
                "x": 78,
                "y": 100,
                "tone": "ok",
                "label": "end *",
                "side": "right"
              }
            ],
            "edges": [
              {
                "a": "•",
                "b": "c"
              },
              {
                "a": "c",
                "b": "a"
              },
              {
                "a": "a",
                "b": "r"
              },
              {
                "a": "a",
                "b": "t",
                "tone": "hi"
              }
            ],
            "title": "trie",
            "directed": true
          }
        ]
      },
      {
        "caption": "Search 'cat': follow c → a → t. The last node is marked, so 'cat' is stored. 3 steps, however big the trie is.",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "•",
                "x": 50,
                "y": 0,
                "label": "root",
                "side": "right"
              },
              {
                "id": "c",
                "x": 50,
                "y": 33,
                "tone": "hi"
              },
              {
                "id": "a",
                "x": 50,
                "y": 66,
                "tone": "hi"
              },
              {
                "id": "r",
                "x": 22,
                "y": 100,
                "label": "end *",
                "side": "left"
              },
              {
                "id": "t",
                "x": 78,
                "y": 100,
                "tone": "ok",
                "label": "end *",
                "side": "right"
              }
            ],
            "edges": [
              {
                "a": "•",
                "b": "c",
                "tone": "hi"
              },
              {
                "a": "c",
                "b": "a",
                "tone": "hi"
              },
              {
                "a": "a",
                "b": "r"
              },
              {
                "a": "a",
                "b": "t",
                "tone": "hi"
              }
            ],
            "title": "trie",
            "directed": true
          }
        ]
      },
      {
        "caption": "`starts_with('ca')`: following c → a succeeds, so yes. `search('ca')` is False, because a isn't marked as an end.",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "•",
                "x": 50,
                "y": 0,
                "label": "root",
                "side": "right"
              },
              {
                "id": "c",
                "x": 50,
                "y": 33,
                "tone": "hi"
              },
              {
                "id": "a",
                "x": 50,
                "y": 66,
                "tone": "bad",
                "label": "not an end",
                "side": "right"
              },
              {
                "id": "r",
                "x": 22,
                "y": 100,
                "label": "end *",
                "side": "left"
              },
              {
                "id": "t",
                "x": 78,
                "y": 100,
                "label": "end *",
                "side": "right"
              }
            ],
            "edges": [
              {
                "a": "•",
                "b": "c",
                "tone": "hi"
              },
              {
                "a": "c",
                "b": "a",
                "tone": "hi"
              },
              {
                "a": "a",
                "b": "r"
              },
              {
                "a": "a",
                "b": "t"
              }
            ],
            "title": "trie",
            "directed": true
          },
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "starts_with('ca')",
                "v": "True",
                "tone": "ok"
              },
              {
                "k": "search('ca')",
                "v": "False",
                "tone": "bad"
              }
            ],
            "title": "answers"
          }
        ]
      }
    ]
  },
  keyPoints: [
    "A node = `children` dict + an `end` flag (or counts). Insert and search are O(word length).",
    "`search(w)` needs the path to exist **and** the last node to be a word end; `starts_with(p)` needs only the path.",
    "Counters on nodes (`passing`, `ending`) answer 'how many words have this prefix' and allow erase.",
    "Bit tries: insert numbers bit by bit from the top; for max XOR, prefer the opposite bit at each level.",
    "Offline queries: sort queries by their limit and insert numbers in sorted order as the limit grows.",
  ],
  mistakes: [
    { title: "search() returning True for a prefix", text: "'ca' is on the path to 'car', but it's only a word if its node is marked as an end." },
    { title: "Bits in the wrong order", text: "Insert from the **highest** bit down. Only then does choosing the better bit early guarantee the biggest XOR." },
    { title: "Erase without counts", text: "With repeated words, decrement the `passing` counts along the path and the `ending` count at the end. Don't delete nodes other words still use." },
    { title: "Answering offline queries in the wrong order", text: "After sorting the queries, store each answer at its **original** index." },
  ],
  template: {
    title: "a trie with prefix counts",
    code: `class Node:
    __slots__ = ("kids", "passing", "ending")
    def __init__(self):
        self.kids = {}
        self.passing = 0   # words that go through this node
        self.ending = 0    # words that end exactly here

class Trie:
    def __init__(self):
        self.root = Node()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.kids.setdefault(ch, Node())
            node.passing += 1
        node.ending += 1

    def _walk(self, s):
        node = self.root
        for ch in s:
            node = node.kids.get(ch)
            if node is None:
                return None
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.ending > 0

    def count_prefix(self, prefix):
        node = self._walk(prefix)
        return node.passing if node else 0
`,
    note: "`__slots__` keeps each node small, which matters when a trie holds hundreds of thousands of nodes.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `root = {}
for w in ['to', 'tea', 'ten']:
    node = root
    for ch in w:
        node = node.setdefault(ch, {})
    node['$'] = True
print(len(root), len(root['t']))
`,
      options: ["1 2", "3 3", "1 3", "2 2"],
      answer: 0,
      explanation: "All three words start with 't', so the root has one child. Under 't' there are two: 'o' and 'e'.",
    },
    {
      question: "The trie holds 'apple'. What do `search('app')` and `starts_with('app')` return?",
      options: ["True, True", "False, True", "False, False", "True, False"],
      answer: 1,
      explanation: "The path a → p → p exists, but no word ends there.",
    },
    {
      question: "Finding the max XOR of 5 (101 in binary) with numbers in a bit trie, which bit do you try to follow at the top level?",
      options: ["1, the same as 5's top bit", "0, the opposite of 5's top bit", "Whichever child has more numbers", "It doesn't matter"],
      answer: 1,
      explanation: "Opposite bits give 1 in the XOR, and a 1 in the highest position outweighs all the lower bits together.",
    },
  ],
  guide: {
    intro: "Build the trie class once (the template); then each problem is a different walk through it.",
    groups: [
      { technique: "Word tries", problems: [
        { id: "s18-trie-implementation-and-operations", tip: "Nodes with a children dict and an end flag: insert, search (path + end flag) and starts_with (path only)." },
        { id: "s18-trie-implementation-and-advanced-operations", tip: "Add `passing` and `ending` counts (the template). Erase decrements them along the path." },
        { id: "s18-longest-word-with-all-prefixes", tip: "Insert every word. A word qualifies if **every** node on its path is marked as an end. Keep the longest, breaking ties alphabetically." },
        { id: "s18-number-of-distinct-substrings-in-a-string", tip: "Insert every suffix of s; each newly created node is a new distinct substring, so count node creations. O(n²)." },
      ] },
      { technique: "Bit tries for XOR", problems: [
        { id: "s18-maximum-xor-of-two-numbers-in-an-array", tip: "Insert every number bit by bit (top bit first). For each number, walk down preferring the opposite bit; the best XOR found is the answer." },
        { id: "s18-maximum-xor-with-an-element-from-an-array", tip: "Offline: sort nums and the queries by m. For each query, insert all nums ≤ m, then do the max-XOR walk (−1 if nothing has been inserted yet)." },
      ] },
    ],
  },
};

export default content;
