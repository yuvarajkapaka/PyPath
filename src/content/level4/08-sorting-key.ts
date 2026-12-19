import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-sorting-key",
  level: 4,
  title: "Sorting with key= and lambda",
  summary: "Sort by anything: length, the second item, score then name.",
  glyph: "key=",
  topic: "Sorting",
  minutes: 13,

  visual: VISUALS["dsa-sorting-key"],
  talk: TALKS["dsa-sorting-key"],

  idea: {
    text: [
      "A teacher sorting exam papers might sort by mark, highest first, and put students with the same mark in alphabetical order. You tell Python **what to sort by** with `key=`: a function that turns each item into the value to compare.",
      "`sorted(items, key=len)` sorts by length. `key=lambda p: p[1]` sorts pairs by their second item. Return a **tuple** to sort by several things: `key=lambda s: (-s[1], s[0])` means highest score first, then name A→Z.",
      "`sorted()` returns a new list; `list.sort()` sorts in place and returns None. Both take O(n log n) and are **stable**: items that compare equal keep their original order.",
    ],
    example: {
      title: "Sorting first often unlocks a simpler solution",
      text: ["Many problems (meeting rooms, merging intervals, pairing items) become a single left-to-right pass once the data is sorted by the right key."],
    },
  },

  example: {
    intro: "Sorting by length, by a field, by two fields, and sorting intervals by start.",
    code: `words = ["kiwi", "fig", "plum", "banana"]
print(sorted(words))                      # alphabetical
print(sorted(words, key=len))             # shortest first; kiwi stays before plum

students = [("zoe", 82), ("ali", 95), ("max", 82), ("bea", 70)]
print(sorted(students, key=lambda s: s[1], reverse=True))
print(sorted(students, key=lambda s: (-s[1], s[0])))   # score high→low, then name

meetings = [[9, 11], [1, 3], [4, 6]]
meetings.sort(key=lambda m: m[0])         # in place, by start time
print(meetings)
`,
    tryThis: ["Sort `words` by their last letter: `key=lambda w: w[-1]`.", "\"kiwi\" and \"plum\" both have 4 letters. Why does \"kiwi\" stay first when sorting by length?"],
  },

  keyPoints: [
    "`key=` is a function applied to each item once; items are compared by what it returns.",
    "Sort by several things with a tuple key. For \"high to low\" on a number inside the tuple, negate it: `(-score, name)`.",
    "`sorted(x)` returns a new list. `x.sort()` changes x and returns **None**.",
    "Python's sort is stable and O(n log n). Equal keys keep their original order.",
  ],
  mistake: {
    title: "Saving the result of .sort()",
    wrong: `nums = [3, 1, 2]
nums = nums.sort()
print(nums)       # None!`,
    right: `nums = [3, 1, 2]
nums.sort()       # sorts in place
print(nums)       # [1, 2, 3]
# or: nums = sorted(nums)`,
    why: "`.sort()` changes the list and returns None. Assigning that None back loses your list.",
  },

  predict: {
    code: `words = ["bb", "a", "ccc", "dd"]
print(sorted(words, key=len))
`,
    options: ["['a', 'bb', 'dd', 'ccc']", "['a', 'dd', 'bb', 'ccc']", "['ccc', 'bb', 'dd', 'a']", "['a', 'bb', 'ccc', 'dd']"],
    answer: 0,
    explanation: "Sorted by length: 1, 2, 2, 3. \"bb\" and \"dd\" both have length 2, and the sort is stable, so \"bb\" stays before \"dd\".",
  },

  exercises: [
    {
      id: "dsapy-sort-1",
      title: "By the last letter",
      difficulty: "easy",
      prompt: [
        "`by_last_letter(words)` returns a new list of the words sorted by their **last** letter. Words with the same last letter keep their original order.",
      ],
      starter: `def by_last_letter(words):
    pass

print(by_last_letter(["cat", "dog", "bee", "ant"]))   # ['bee', 'dog', 'cat', 'ant']
`,
      tests: `
assert by_last_letter(["cat", "dog", "bee", "ant"]) == ["bee", "dog", "cat", "ant"], f"Last letters e, g, t, t: ['bee', 'dog', 'cat', 'ant']. Got {by_last_letter(['cat', 'dog', 'bee', 'ant'])}."
assert by_last_letter([]) == [], "No words: an empty list."
_orig = ["xb", "ya"]
assert by_last_letter(_orig) == ["ya", "xb"] and _orig == ["xb", "ya"], "Return a new sorted list and leave the original alone (use sorted, not .sort)."
`,
      hints: ["`sorted(words, key=...)` returns a new list.", "The key is `lambda w: w[-1]`."],
      solution: `def by_last_letter(words):
    return sorted(words, key=lambda w: w[-1])

print(by_last_letter(["cat", "dog", "bee", "ant"]))   # ['bee', 'dog', 'cat', 'ant']
`,
    },
    {
      id: "dsapy-sort-2",
      title: "Leaderboard",
      difficulty: "medium",
      prompt: [
        "`leaderboard(players)` takes `(name, score)` pairs and returns just the **names**: highest score first, and players with the same score in alphabetical order.",
      ],
      starter: `def leaderboard(players):
    pass

print(leaderboard([("zoe", 82), ("ali", 95), ("max", 82), ("bea", 70)]))
# ['ali', 'max', 'zoe', 'bea']
`,
      tests: `
_p = [("zoe", 82), ("ali", 95), ("max", 82), ("bea", 70)]
assert leaderboard(_p) == ["ali", "max", "zoe", "bea"], f"Expected ['ali', 'max', 'zoe', 'bea'], got {leaderboard(_p)}."
assert leaderboard([]) == [], "No players: an empty leaderboard."
assert leaderboard([("b", 1), ("a", 1), ("c", 1)]) == ["a", "b", "c"], "Everyone tied: alphabetical order."
assert leaderboard([("x", -5), ("y", 0)]) == ["y", "x"], "0 beats -5."
`,
      hints: ["Sort with the key `lambda p: (-p[1], p[0])`.", "Then keep just the names: `[name for name, score in ranked]`."],
      solution: `def leaderboard(players):
    ranked = sorted(players, key=lambda p: (-p[1], p[0]))
    return [name for name, score in ranked]

print(leaderboard([("zoe", 82), ("ali", 95), ("max", 82), ("bea", 70)]))
# ['ali', 'max', 'zoe', 'bea']
`,
    },
    {
      id: "dsapy-sort-3",
      title: "Merge the meetings",
      difficulty: "tricky",
      prompt: [
        "`merge_meetings(meetings)` takes `[start, end]` pairs in any order and merges the ones that overlap or touch: `[[1, 3], [2, 6], [8, 10]]` → `[[1, 6], [8, 10]]`, and `[1, 4]` with `[4, 5]` becomes `[1, 5]`.",
        "Sort by start time first. Then walk through: if a meeting starts before (or when) the last merged one ends, stretch the last one; otherwise start a new one.",
      ],
      starter: `def merge_meetings(meetings):
    pass

print(merge_meetings([[8, 10], [1, 3], [2, 6]]))   # [[1, 6], [8, 10]]
`,
      tests: `
assert merge_meetings([[8, 10], [1, 3], [2, 6]]) == [[1, 6], [8, 10]], f"Expected [[1, 6], [8, 10]], got {merge_meetings([[8, 10], [1, 3], [2, 6]])}."
assert merge_meetings([[1, 4], [4, 5]]) == [[1, 5]], "Touching meetings merge: [[1, 5]]."
assert merge_meetings([]) == [], "No meetings: an empty list."
assert merge_meetings([[1, 10], [2, 3], [4, 5]]) == [[1, 10]], "Meetings inside a long one disappear into it."
assert merge_meetings([[5, 6], [1, 2]]) == [[1, 2], [5, 6]], "Separate meetings stay separate, sorted by start."
`,
      hints: [
        "`for start, end in sorted(meetings, key=lambda m: m[0]):` and keep a `merged` list.",
        "If `merged and start <= merged[-1][1]`, set `merged[-1][1] = max(merged[-1][1], end)`; else append `[start, end]`.",
      ],
      solution: `def merge_meetings(meetings):
    merged = []
    for start, end in sorted(meetings, key=lambda m: m[0]):
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged

print(merge_meetings([[8, 10], [1, 3], [2, 6]]))   # [[1, 6], [8, 10]]
`,
    },
  ],

  quiz: [
    {
      question: "What does `sorted([\"bb\", \"a\", \"ccc\"], key=len, reverse=True)` return?",
      options: ["['ccc', 'bb', 'a']", "['a', 'bb', 'ccc']", "['bb', 'a', 'ccc']", "An error"],
      answer: 0,
      explanation: "Sorted by length, longest first because of reverse=True.",
    },
    {
      question: "Which key sorts pairs by score high→low, then name A→Z?",
      options: ["lambda p: (p[1], p[0])", "lambda p: (-p[1], p[0])", "lambda p: -p[0]", "lambda p: p[1]"],
      answer: 1,
      explanation: "Negating the score puts high scores first; ties then compare by name normally.",
    },
    {
      question: "What does `x.sort()` return?",
      options: ["The sorted list", "A copy of x", "None", "True"],
      answer: 2,
      explanation: "It sorts x in place and returns None. Use sorted(x) when you need a new list.",
    },
  ],
};

export default lesson;
