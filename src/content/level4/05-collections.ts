import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-collections",
  level: 4,
  title: "deque, Counter and defaultdict",
  summary: "Three ready-made tools from collections that DSA code uses constantly.",
  glyph: "deque",
  topic: "Collections",
  minutes: 14,

  visual: VISUALS["dsa-collections"],
  talk: TALKS["dsa-collections"],

  idea: {
    text: [
      "A ticket queue lets people join at the back and leave from the front. With a list, leaving from the front (`pop(0)`) shifts everyone: O(n). A **deque** (\"deck\") is built for both ends: `append`, `appendleft`, `pop` and `popleft` are all O(1). Use it for every queue, and for BFS.",
      "A **Counter** is a tally sheet: `Counter(\"banana\")` counts every letter in one go, a missing key counts as 0, and `most_common(k)` gives the top k.",
      "A **defaultdict** is a filing cabinet that makes a new folder when you ask for one that doesn't exist: `groups = defaultdict(list)` lets you write `groups[key].append(x)` without checking first.",
    ],
    example: {
      title: "Import them once",
      text: ["`from collections import deque, Counter, defaultdict`. In PyPath's DSA problems these are already imported for you."],
    },
  },

  example: {
    intro: "A queue at a counter, a tally of letters, and words filed by length.",
    code: `from collections import deque, Counter, defaultdict

line = deque(["ana", "ben"])
line.append("cy")             # joins at the back
first = line.popleft()        # leaves from the front: O(1)
print(first, list(line))

tally = Counter("mississippi")
print(tally["s"], tally["z"])          # missing letters count as 0
print(tally.most_common(2))

by_length = defaultdict(list)
for word in ["hi", "sky", "go", "tree", "sun"]:
    by_length[len(word)].append(word)  # no "if key not in" needed
print(dict(by_length))

window = deque(maxlen=3)               # keeps only the last 3 items
for x in [1, 2, 3, 4, 5]:
    window.append(x)
print(list(window))
`,
    tryThis: ["Use `line.appendleft(\"vip\")` to let someone jump to the front.", "Try `Counter(\"listen\") == Counter(\"silent\")`."],
  },

  keyPoints: [
    "`deque`: O(1) `append`, `appendleft`, `pop`, `popleft`. Use it for queues and BFS instead of `list.pop(0)`.",
    "`Counter(iterable)` counts everything at once. Missing keys are 0, and `most_common(k)` returns the top k as (item, count) pairs.",
    "`defaultdict(list)` or `defaultdict(int)` creates a default value the first time you touch a key.",
    "Two Counters compare equal when every count matches: a quick anagram test.",
  ],
  mistake: {
    title: "Using a list as a queue",
    wrong: `queue = [start]
while queue:
    node = queue.pop(0)     # shifts the whole list every time: O(n)`,
    right: `from collections import deque
queue = deque([start])
while queue:
    node = queue.popleft()  # O(1)`,
    why: "With thousands of items, `pop(0)` turns a fast O(n) search into O(n²). `popleft()` doesn't shift anything.",
  },

  predict: {
    code: `from collections import Counter
c = Counter("mississippi")
print(c["s"], c.most_common(1)[0][0])
`,
    options: ["4 i", "4 s", "2 s", "4 m"],
    answer: 0,
    explanation: "Both 'i' and 's' appear 4 times. `most_common` keeps ties in the order they were first seen, and 'i' comes before 's' in \"mississippi\".",
  },

  exercises: [
    {
      id: "dsapy-coll-1",
      title: "Enough letters?",
      difficulty: "easy",
      prompt: [
        "You're cutting letters out of a magazine to make a note. `can_build(note, magazine)` returns True if every letter of `note` can be cut out (each magazine letter can be used once).",
        "Use `Counter` for both strings and compare the counts.",
      ],
      starter: `from collections import Counter

def can_build(note, magazine):
    pass

print(can_build("aab", "baa"))   # True
print(can_build("aa", "ab"))     # False
`,
      tests: `
assert can_build("aab", "baa") is True, "The magazine has two a's and a b: True."
assert can_build("aa", "ab") is False, "The note needs two a's but the magazine has only one: False."
assert can_build("", "abc") is True, "An empty note can always be built: True."
assert can_build("hello", "") is False, "An empty magazine can't build 'hello': False."
`,
      hints: ["`need = Counter(note)` and `have = Counter(magazine)`.", "Return `all(have[ch] >= n for ch, n in need.items())`."],
      solution: `from collections import Counter

def can_build(note, magazine):
    need = Counter(note)
    have = Counter(magazine)
    return all(have[ch] >= n for ch, n in need.items())

print(can_build("aab", "baa"))   # True
print(can_build("aa", "ab"))     # False
`,
    },
    {
      id: "dsapy-coll-2",
      title: "File by length",
      difficulty: "medium",
      prompt: [
        "`group_by_length(words)` returns a dict from word length to the list of words with that length, in their original order.",
        "Use `defaultdict(list)`, and return a plain dict at the end with `dict(...)`.",
      ],
      starter: `from collections import defaultdict

def group_by_length(words):
    pass

print(group_by_length(["hi", "sky", "go", "tree", "sun"]))
# {2: ['hi', 'go'], 3: ['sky', 'sun'], 4: ['tree']}
`,
      tests: `
_g = group_by_length(["hi", "sky", "go", "tree", "sun"])
assert _g == {2: ["hi", "go"], 3: ["sky", "sun"], 4: ["tree"]}, f"Expected {{2: ['hi', 'go'], 3: ['sky', 'sun'], 4: ['tree']}}, got {_g}."
assert type(_g) is dict, "Return a plain dict: wrap the defaultdict with dict(...)."
assert group_by_length([]) == {}, "No words: an empty dict."
assert group_by_length(["", "a"]) == {0: [""], 1: ["a"]}, "An empty word has length 0."
`,
      hints: ["`groups = defaultdict(list)`, then `groups[len(word)].append(word)` for each word.", "`return dict(groups)`."],
      solution: `from collections import defaultdict

def group_by_length(words):
    groups = defaultdict(list)
    for word in words:
        groups[len(word)].append(word)
    return dict(groups)

print(group_by_length(["hi", "sky", "go", "tree", "sun"]))
# {2: ['hi', 'go'], 3: ['sky', 'sun'], 4: ['tree']}
`,
    },
    {
      id: "dsapy-coll-3",
      title: "Pass the parcel",
      difficulty: "tricky",
      prompt: [
        "Players stand in a circle. The parcel moves along `k − 1` players, and whoever then holds it leaves the circle. The next round starts from the player after them. `last_player(names, k)` returns the last one left.",
        "Use a deque: `rotate(-(k - 1))` moves the parcel along, and `popleft()` removes the holder. With 5 players and k = 2 the order of leaving is B, D, A, E, so C wins.",
      ],
      starter: `from collections import deque

def last_player(names, k):
    pass

print(last_player(["A", "B", "C", "D", "E"], 2))   # C
`,
      tests: `
assert last_player(["A", "B", "C", "D", "E"], 2) == "C", f"With k = 2 the players leave in order B, D, A, E, so C is last. Got {last_player(['A', 'B', 'C', 'D', 'E'], 2)!r}."
assert last_player(["solo"], 3) == "solo", "With one player, they win."
assert last_player(["A", "B", "C"], 1) == "C", "With k = 1 each holder leaves straight away: A, then B, so C is last."
assert last_player([str(i) for i in range(1, 8)], 3) == "4", "7 players, k = 3: player '4' is last."
`,
      hints: [
        "`circle = deque(names)`. While more than one player remains: rotate, then popleft.",
        "`circle.rotate(-(k - 1))` brings the k-th player to the front; `circle.popleft()` removes them. Return `circle[0]`.",
      ],
      solution: `from collections import deque

def last_player(names, k):
    circle = deque(names)
    while len(circle) > 1:
        circle.rotate(-(k - 1))
        circle.popleft()
    return circle[0]

print(last_player(["A", "B", "C", "D", "E"], 2))   # C
`,
    },
  ],

  quiz: [
    {
      question: "Which is the right tool for a queue in BFS?",
      options: ["A list with pop(0)", "A deque with popleft()", "A set", "A string"],
      answer: 1,
      explanation: "`popleft()` removes from the front in O(1); `list.pop(0)` shifts every item.",
    },
    {
      question: "What does `Counter(\"aab\")[\"z\"]` give?",
      options: ["A KeyError", "None", "0", "\"z\""],
      answer: 2,
      explanation: "A Counter treats missing items as having a count of 0.",
    },
    {
      question: "What does `d = defaultdict(int); d[\"x\"] += 1` leave in d?",
      options: ["{\"x\": 1}", "A KeyError", "{\"x\": 0}", "{}"],
      answer: 0,
      explanation: "The missing key starts at int() = 0, then += 1 makes it 1.",
    },
  ],
};

export default lesson;
