import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-hash-maps",
  level: 4,
  title: "dict and set as hash maps",
  summary: "Instant lookups: count, remember and group in one pass.",
  glyph: "{k: v}",
  topic: "Hashing",
  minutes: 15,

  visual: VISUALS["dsa-hash-maps"],
  talk: TALKS["dsa-hash-maps"],

  idea: {
    text: [
      "At a coat check you hand over your ticket and get your coat back straight away: nobody searches every hanger. The ticket number tells them exactly where to look. That's **hashing**.",
      "Python's `dict` and `set` work the same way. Looking up, adding or removing a key takes about O(1) on average, however many keys there are. That turns many O(n²) \"search for it again\" solutions into one O(n) pass.",
      "Three patterns cover most problems: **count** things (`counts[x] = counts.get(x, 0) + 1`), **remember** what you've seen and where (`seen[value] = index`), and **group** things by a key.",
    ],
    example: {
      title: "Keys must be hashable",
      text: ["Keys must be values that can't change: numbers, strings and tuples work. A list can't be a key (it could change after it's filed), so use `tuple(my_list)` instead."],
    },
  },

  example: {
    intro: "Counting, remembering positions, and grouping, each in one pass.",
    code: `votes = ["ana", "ben", "ana", "cy", "ana", "ben"]
counts = {}
for name in votes:
    counts[name] = counts.get(name, 0) + 1
print(counts)

nums = [3, 9, 4, 6]
target = 10
seen = {}                      # value -> index
for i, x in enumerate(nums):
    if target - x in seen:
        print("pair at", seen[target - x], i)
    seen[x] = i

by_first = {}
for word in ["apple", "avocado", "banana", "blueberry", "cherry"]:
    by_first.setdefault(word[0], []).append(word)
print(by_first)

print("ana" in counts, "zoe" in counts)   # checks keys, O(1)
`,
    tryThis: ["Change the target to 13. Which pair prints?", "Make `seen` a set of values instead of a dict. What can't you print any more?"],
  },

  keyPoints: [
    "Lookups, inserts and deletes in a dict or set take about O(1) on average.",
    "Counting: `counts[x] = counts.get(x, 0) + 1`. `get` returns the default when the key is missing.",
    "Remembering: store `seen[value] = index` as you go, so later items can ask \"have I met my partner already?\" in O(1).",
    "Keys must be hashable: numbers, strings and tuples yes, lists no. `x in d` checks keys, not values.",
  ],
  mistake: {
    title: "A list as a key",
    wrong: `seen = set()
seen.add([1, 2])        # TypeError: unhashable type: 'list'`,
    right: `seen = set()
seen.add((1, 2))        # a tuple can't change, so it can be hashed`,
    why: "A key has to stay the same forever, or the dict couldn't find it again. Lists can change, tuples can't.",
  },

  predict: {
    code: `counts = {}
for ch in "banana":
    counts[ch] = counts.get(ch, 0) + 1
print(counts["a"], len(counts))
`,
    options: ["3 3", "3 6", "2 3", "1 3"],
    answer: 0,
    explanation: "\"banana\" has three a's, and three different letters (b, a, n), so the dict has 3 keys.",
  },

  exercises: [
    {
      id: "dsapy-hash-1",
      title: "Most common letter",
      difficulty: "easy",
      prompt: [
        "`most_common(s)` returns the character that appears most often in `s` (s is never empty).",
        "If two characters tie, return the one that appears **first** in `s`.",
      ],
      starter: `def most_common(s):
    pass

print(most_common("banana"))   # a
`,
      tests: `
assert most_common("banana") == "a", f"'a' appears 3 times in 'banana', got {most_common('banana')!r}."
assert most_common("x") == "x", "One character: 'x'."
assert most_common("abab") == "a", "'a' and 'b' tie with 2 each; 'a' comes first."
assert most_common("mississippi") == "i", "'i' and 's' tie with 4 each; 'i' comes first."
`,
      hints: [
        "Count with a dict first. Then loop over `s` again and track the best character.",
        "Only replace the best when the count is **strictly** bigger, so the earliest one wins ties.",
      ],
      solution: `def most_common(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    best = s[0]
    for ch in s:
        if counts[ch] > counts[best]:
            best = ch
    return best

print(most_common("banana"))   # a
`,
    },
    {
      id: "dsapy-hash-2",
      title: "Two numbers, one pass",
      difficulty: "medium",
      prompt: [
        "`pair_indexes(nums, target)` returns `[i, j]` with `i < j` and `nums[i] + nums[j] == target`. Use the **first j** (scanning left to right) that completes a pair. Return `[-1, -1]` if there's none.",
        "Do it in one pass with a dict `seen` from value to index: for each `x`, check whether `target - x` is already in `seen`.",
      ],
      starter: `def pair_indexes(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return [-1, -1]

print(pair_indexes([3, 9, 4, 6], 10))   # [2, 3]
`,
      tests: `
assert pair_indexes([3, 9, 4, 6], 10) == [2, 3], f"4 + 6 = 10 at indexes [2, 3], got {pair_indexes([3, 9, 4, 6], 10)}."
assert pair_indexes([5, 5], 10) == [0, 1], "Two different positions holding 5: [0, 1]."
assert pair_indexes([1, 2, 3], 100) == [-1, -1], "No pair adds to 100: [-1, -1]."
assert pair_indexes([], 0) == [-1, -1], "An empty list has no pair."
class _Num(int):
    ops = 0
    def __add__(self, o): _Num.ops += 1; return int(self) + int(o)
    def __radd__(self, o): _Num.ops += 1; return int(o) + int(self)
    def __sub__(self, o): _Num.ops += 1; return int(self) - int(o)
    def __rsub__(self, o): _Num.ops += 1; return int(o) - int(self)
    def __hash__(self): return int.__hash__(self)
_big = [_Num(x) for x in range(1, 1601, 2)]
_Num.ops = 0
_r = pair_indexes(_big, 4)
assert _r == [0, 1], f"1 + 3 = 4 at indexes [0, 1] in the big test, got {_r}."
_Num.ops = 0
_r = pair_indexes(_big, 1)
assert _r == [-1, -1], "Two positive odd numbers can never add up to 1: [-1, -1]."
assert _Num.ops <= 4000, f"Your function did {_Num.ops:,} additions and subtractions for 800 numbers. Use one pass with a dict of the values seen so far."
`,
      hints: ["Start with `seen = {}`. In `for j, x in enumerate(nums):` compute `need = target - x`.", "If `need in seen`, return `[seen[need], j]`. Otherwise store `seen[x] = j`."],
      solution: `def pair_indexes(nums, target):
    seen = {}
    for j, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], j]
        seen[x] = j
    return [-1, -1]

print(pair_indexes([3, 9, 4, 6], 10))   # [2, 3]
`,
    },
    {
      id: "dsapy-hash-3",
      title: "Group the anagrams",
      difficulty: "tricky",
      prompt: [
        "Anagrams use the same letters: \"listen\" and \"silent\". `group_anagrams(words)` returns a list of groups, one per set of anagrams.",
        "Groups appear in the order their **first word** appears, and words keep their input order inside each group. Use a dict whose key is the word's sorted letters.",
      ],
      starter: `def group_anagrams(words):
    pass

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
# [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
`,
      tests: `
_g = group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
assert _g == [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]], f"Expected [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']], got {_g}."
assert group_anagrams([]) == [], "No words: no groups."
assert group_anagrams(["a"]) == [["a"]], "One word makes one group."
assert group_anagrams(["ab", "ba", "abc"]) == [["ab", "ba"], ["abc"]], "'abc' isn't an anagram of 'ab' (different length)."
`,
      hints: [
        "The key for a word: `\"\".join(sorted(word))`, so \"tea\" and \"eat\" both become \"aet\".",
        "`groups.setdefault(key, []).append(word)`, then `return list(groups.values())`. Dicts keep insertion order.",
      ],
      solution: `def group_anagrams(words):
    groups = {}
    for word in words:
        key = "".join(sorted(word))
        groups.setdefault(key, []).append(word)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
# [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
`,
    },
  ],

  quiz: [
    {
      question: "About how long does `x in my_set` take when the set has a million items?",
      options: ["A million steps", "About 20 steps", "About the same as for 10 items (O(1))", "It depends on x's length only"],
      answer: 2,
      explanation: "A set jumps straight to where x would be stored, so the size barely matters.",
    },
    {
      question: "Which of these can be a dict key?",
      options: ["[1, 2]", "(1, 2)", "{1, 2}", "{\"a\": 1}"],
      answer: 1,
      explanation: "Tuples can't change, so they can be hashed. Lists, sets and dicts can change, so they can't be keys.",
    },
    {
      question: "What does `d.get(\"k\", 0)` return when \"k\" isn't in d?",
      options: ["None", "0", "A KeyError", "\"k\""],
      answer: 1,
      explanation: "`get` returns the default you pass in when the key is missing, without raising an error.",
    },
  ],
};

export default lesson;
