import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "lists",
  level: 1,
  title: "Lists",
  summary: "Keep many values in order, in one variable.",
  glyph: "[ … ]",
  topic: "Collections",
  minutes: 16,

  visual: VISUALS["lists"],
  talk: TALKS["lists"],

  idea: {
    text: [
      "A **list** holds many values in one variable, in order. You write it with square brackets: `[\"milk\", \"bread\", \"eggs\"]`.",
      "You can add, remove, change and sort the items whenever you like.",
      "Each item has an index, starting at 0, just like the characters in a string.",
    ],
    example: {
      title: "Your shopping list",
      text: [
        "A shopping list keeps items in order. You add things as you remember them, strike off what you've bought, and maybe sort it by aisle.",
        "A Python list does all those jobs: `append` to add, `remove` to strike off, `sort` to tidy up.",
      ],
    },
  },

  example: {
    intro: "Build and change a shopping list, step by step.",
    code: `shopping = ["milk", "bread", "eggs"]
print(shopping)
print("First item:", shopping[0])
print("How many:", len(shopping))

shopping.append("tea")          # add to the end
shopping.insert(0, "sugar")     # add at a position
shopping.remove("bread")        # remove by value
print(shopping)

shopping[1] = "toned milk"      # change an item
shopping.sort()                 # A to Z
print(shopping)

if "eggs" in shopping:
    print("Don't forget the eggs!")

scores = [45, 78, 12, 99]
print("Highest:", max(scores), "Total:", sum(scores))
`,
    tryThis: ["Print `shopping[-1]`. Which item is it?", "Try `shopping.pop()` and print the list again."],
  },

  keyPoints: [
    "Make a list with `[ ]` and commas between items. A list can hold any type.",
    "`list[0]` is the first item and `list[-1]` the last. Slicing works too: `list[1:3]`.",
    "`.append(x)` adds to the end, `.insert(i, x)` adds at position i, `.remove(x)` removes a value, `.pop()` removes the last item and gives it back.",
    "`len()`, `sum()`, `max()`, `min()` and `sorted()` all work on lists. `x in my_list` checks whether x is there.",
    "Lists can be changed after you make them. Strings can't.",
  ],
  mistake: {
    title: "Asking for an index that doesn't exist",
    wrong: `fruits = ["apple", "mango"]
print(fruits[2])     # IndexError`,
    right: `fruits = ["apple", "mango"]
print(fruits[1])     # the last item
print(fruits[-1])    # also the last item`,
    why: "2 items means indexes 0 and 1. The length is 2, but the last index is always length − 1.",
  },

  predict: {
    code: `nums = [3, 1, 2]
nums.append(5)
nums.sort()
print(nums)
print(nums[1:3])
`,
    options: ["[1, 2, 3, 5]\n[2, 3]", "[3, 1, 2, 5]\n[1, 2]", "[1, 2, 3, 5]\n[1, 2, 3]", "[5, 3, 2, 1]\n[3, 2]"],
    answer: 0,
    explanation: "After append and sort the list is [1, 2, 3, 5]. The slice [1:3] takes indexes 1 and 2: [2, 3].",
  },

  exercises: [
    {
      id: "lists-1",
      title: "Update the playlist",
      difficulty: "easy",
      prompt: ["Add `\"Naatu Naatu\"` to the **end** of `songs`, then add `\"Jai Ho\"` at the **start**."],
      starter: `songs = ["Kesariya", "Tum Hi Ho"]

# Add the two songs


print(songs)
`,
      tests: `
assert songs == ["Jai Ho", "Kesariya", "Tum Hi Ho", "Naatu Naatu"], f"songs should be ['Jai Ho', 'Kesariya', 'Tum Hi Ho', 'Naatu Naatu'], but it is {songs!r}."
`,
      hints: ["`.append()` adds to the end. `.insert(0, ...)` adds at the start.", "`songs.append(\"Naatu Naatu\")` then `songs.insert(0, \"Jai Ho\")`."],
      solution: `songs = ["Kesariya", "Tum Hi Ho"]

songs.append("Naatu Naatu")
songs.insert(0, "Jai Ho")

print(songs)
`,
    },
    {
      id: "lists-2",
      title: "Exam toppers",
      difficulty: "medium",
      prompt: ["Make `top3`: a list of the three highest marks, highest first. For these marks it's `[99, 91, 85]`."],
      starter: `marks = [56, 91, 78, 99, 64, 85]

# Make top3


print(top3)
`,
      tests: `
assert top3 == [99, 91, 85], f"top3 should be [99, 91, 85], but it is {top3!r}."
assert marks == [56, 91, 78, 99, 64, 85] or sorted(marks) == sorted([56, 91, 78, 99, 64, 85]), "Don't remove items from marks."
_r = __rerun__({"marks = [56, 91, 78, 99, 64, 85]": "marks = [10, 50, 30, 40]"})
assert _r["top3"] == [50, 40, 30], f"For [10, 50, 30, 40], top3 should be [50, 40, 30], but got {_r['top3']!r}."
`,
      hints: ["`sorted(marks, reverse=True)` gives a new list from highest to lowest.", "Then take the first three with a slice: `[:3]`."],
      solution: `marks = [56, 91, 78, 99, 64, 85]

top3 = sorted(marks, reverse=True)[:3]

print(top3)
`,
    },
    {
      id: "lists-3",
      title: "Remove duplicate contacts",
      difficulty: "tricky",
      prompt: [
        "Your phone saved some contacts twice. Build a new list `unique` that has each name only once, in the order they first appear.",
        "For this list the answer is `[\"Amma\", \"Ravi\", \"Priya\", \"Dad\"]`.",
      ],
      starter: `contacts = ["Amma", "Ravi", "Amma", "Priya", "Ravi", "Dad"]

unique = []
# Fill unique with a loop


print(unique)
`,
      tests: `
assert unique == ["Amma", "Ravi", "Priya", "Dad"], f"unique should be ['Amma', 'Ravi', 'Priya', 'Dad'], but it is {unique!r}."
_r = __rerun__({'contacts = ["Amma", "Ravi", "Amma", "Priya", "Ravi", "Dad"]': 'contacts = ["b", "a", "b", "c", "a"]'})
assert _r["unique"] == ["b", "a", "c"], f"For ['b', 'a', 'b', 'c', 'a'] you should get ['b', 'a', 'c'], but got {_r['unique']!r}."
`,
      hints: ["Loop through `contacts`. Only add a name if it's not already in `unique`.", "`if name not in unique:` then `unique.append(name)`."],
      solution: `contacts = ["Amma", "Ravi", "Amma", "Priya", "Ravi", "Dad"]

unique = []
for name in contacts:
    if name not in unique:
        unique.append(name)

print(unique)
`,
    },
  ],

  quiz: [
    {
      question: "What is `[10, 20, 30][-1]`?",
      options: ["10", "20", "30", "An error"],
      answer: 2,
      explanation: "Negative indexes count from the end. `-1` is the last item: 30.",
    },
    {
      question: "What does `len(a)` give at the end?",
      code: `a = [1, 2]
a.append([3, 4])`,
      options: ["2", "3", "4", "An error"],
      answer: 1,
      explanation: "`append` adds **one** item. Here that one item happens to be the whole list [3, 4], so a has 3 items.",
    },
    {
      question: "Which method adds an item to the end of a list?",
      options: [".add()", ".push()", ".append()", ".insert()"],
      answer: 2,
      explanation: "`.append(x)` adds x to the end. `.insert(i, x)` needs a position too.",
    },
  ],
};

export default lesson;
