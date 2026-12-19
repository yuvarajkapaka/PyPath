import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "sets",
  level: 1,
  title: "Sets",
  summary: "Unique items, and comparing groups.",
  glyph: "{ ∪ }",
  topic: "Collections",
  minutes: 10,

  visual: VISUALS["sets"],
  talk: TALKS["sets"],

  idea: {
    text: [
      "A **set** is a bag of unique items. It throws away duplicates automatically and doesn't keep any order.",
      "Sets are very fast at answering \"is this in here?\".",
      "They're also great for comparing groups: what's common to both, and what's different.",
    ],
    example: {
      title: "A sticker album",
      text: [
        "When you collect cricket stickers, you only need one of each player. A second Dhoni sticker is a duplicate.",
        "A set is your album: it keeps one of each, no matter how many times you add the same one.",
      ],
    },
  },

  example: {
    intro: "Count different drinks, then compare two classes.",
    code: `votes = ["tea", "coffee", "tea", "juice", "tea", "coffee"]
choices = set(votes)
print(len(choices), "different drinks")
print(sorted(choices))       # sets have no order, so sort to print neatly

class_a = {"Asha", "Ravi", "Meena", "John"}
class_b = {"Ravi", "John", "Farah"}

print("In both classes:", sorted(class_a & class_b))
print("Only in A:", sorted(class_a - class_b))
print("Everyone:", sorted(class_a | class_b))

class_b.add("Kiran")
print("Kiran" in class_b)
`,
    tryThis: ["Print `choices` without `sorted()`. Run it a few times.", "Add \"Asha\" to `class_b`. What changes?"],
  },

  keyPoints: [
    "Make a set with `{ }` or with `set(some_list)`. An empty set is `set()`, because `{}` makes an empty dictionary.",
    "Sets keep only unique items and have no order, so there are no indexes: `s[0]` doesn't work.",
    "`.add(x)` adds an item. `.remove(x)` removes it (and `.discard(x)` won't complain if it's missing).",
    "`a & b` gives items in both, `a | b` all items, and `a - b` items in a but not in b.",
    "`x in my_set` is very fast, even for huge sets.",
  ],
  mistake: {
    title: "Making an empty set with {}",
    wrong: `seen = {}
seen.add("Asha")     # AttributeError`,
    right: `seen = set()
seen.add("Asha")`,
    why: "`{}` makes an empty **dictionary**, not a set. Use `set()` for an empty set.",
  },

  predict: {
    code: `codes = {"UPI", "CARD", "UPI", "CASH", "CARD"}
print(len(codes))
print("UPI" in codes)
`,
    options: ["5\nTrue", "3\nTrue", "3\nFalse", "2\nTrue"],
    answer: 1,
    explanation: "Duplicates are dropped, leaving UPI, CARD and CASH: 3 items. UPI is in the set, so the second line is True.",
  },

  exercises: [
    {
      id: "sets-1",
      title: "Unique visitors",
      difficulty: "easy",
      prompt: [
        "A shop logged everyone who walked in. Make `unique_visitors` as a **set** of the names, and `count` as how many different people came.",
      ],
      starter: `visitors = ["Asha", "Ravi", "Asha", "Meena", "Ravi", "Asha"]

# Make unique_visitors and count


print(count, "different visitors")
`,
      tests: `
assert isinstance(unique_visitors, set), f"unique_visitors should be a set, but it is a {type(unique_visitors).__name__}."
assert unique_visitors == {"Asha", "Ravi", "Meena"}, f"unique_visitors should hold Asha, Ravi and Meena, but it is {unique_visitors!r}."
assert count == 3, f"count should be 3, but it is {count!r}."
`,
      hints: ["`set(visitors)` removes the duplicates.", "`count = len(unique_visitors)`"],
      solution: `visitors = ["Asha", "Ravi", "Asha", "Meena", "Ravi", "Asha"]

unique_visitors = set(visitors)
count = len(unique_visitors)

print(count, "different visitors")
`,
    },
    {
      id: "sets-2",
      title: "Common friends",
      difficulty: "medium",
      prompt: [
        "Make `common`: the friends you **both** have. Make `only_mine`: your friends that aren't in `your_friends`.",
        "Both should be sets.",
      ],
      starter: `my_friends = {"Asha", "Ravi", "Meena", "John", "Farah"}
your_friends = {"Ravi", "Kiran", "Farah", "Dev"}

# Make common and only_mine


print(sorted(common))
print(sorted(only_mine))
`,
      tests: `
assert common == {"Ravi", "Farah"}, f"common should be {{'Ravi', 'Farah'}}, but it is {common!r}."
assert only_mine == {"Asha", "Meena", "John"}, f"only_mine should be {{'Asha', 'Meena', 'John'}}, but it is {only_mine!r}."
`,
      hints: ["`&` gives what's in both sets. `-` takes away the items of one set from another.", "`common = my_friends & your_friends` and `only_mine = my_friends - your_friends`."],
      solution: `my_friends = {"Asha", "Ravi", "Meena", "John", "Farah"}
your_friends = {"Ravi", "Kiran", "Farah", "Dev"}

common = my_friends & your_friends
only_mine = my_friends - your_friends

print(sorted(common))
print(sorted(only_mine))
`,
    },
    {
      id: "sets-3",
      title: "Who's absent?",
      difficulty: "tricky",
      prompt: [
        "The class has roll numbers 1 to `class_size`. `present` lists who came today.",
        "Make `absent`: a **sorted list** of the missing roll numbers. Today that's `[3, 6, 9]`.",
      ],
      starter: `class_size = 10
present = [1, 2, 4, 5, 7, 8, 10]

# Make absent (a sorted list)


print("Absent:", absent)
`,
      tests: `
assert absent == [3, 6, 9], f"absent should be [3, 6, 9], but it is {absent!r}."
_r = __rerun__({"class_size = 10": "class_size = 6", "present = [1, 2, 4, 5, 7, 8, 10]": "present = [2, 3, 6]"})
assert _r["absent"] == [1, 4, 5], f"With class_size 6 and present [2, 3, 6], absent should be [1, 4, 5], but got {_r['absent']!r}."
`,
      hints: ["`set(range(1, class_size + 1))` is everyone in the class.", "`absent = sorted(everyone - set(present))`"],
      solution: `class_size = 10
present = [1, 2, 4, 5, 7, 8, 10]

everyone = set(range(1, class_size + 1))
absent = sorted(everyone - set(present))

print("Absent:", absent)
`,
    },
  ],

  quiz: [
    {
      question: "What is `len({1, 2, 2, 3, 3, 3})`?",
      options: ["6", "3", "2", "1"],
      answer: 1,
      explanation: "A set keeps only unique items: 1, 2 and 3. That's 3.",
    },
    {
      question: "What does `{}` create?",
      options: ["An empty set", "An empty dictionary", "An empty list", "An error"],
      answer: 1,
      explanation: "Curly brackets with nothing inside make an empty dictionary. For an empty set, write `set()`.",
    },
    {
      question: "What is `{1, 2, 3} & {2, 3, 4}`?",
      options: ["{1, 2, 3, 4}", "{2, 3}", "{1, 4}", "{1}"],
      answer: 1,
      explanation: "`&` keeps only the items that are in both sets: 2 and 3.",
    },
  ],
};

export default lesson;
