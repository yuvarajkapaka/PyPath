import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "comprehensions",
  level: 2,
  title: "Comprehensions",
  summary: "Build lists, sets and dictionaries in one clear line.",
  glyph: "[ for ]",
  topic: "Collections",
  minutes: 15,
  depth: "full",

  visual: VISUALS["comprehensions"],
  talk: TALKS["comprehensions"],

  idea: {
    text: [
      "A **list comprehension** builds a new list in one line: `[what for item in items]`.",
      "You can add a filter at the end: `[what for item in items if condition]`. Only the items that pass the test are kept.",
      "The same idea works for dictionaries, `{key: value for ...}`, and sets, `{value for ...}`.",
    ],
    example: {
      title: "Grace marks",
      text: [
        "A teacher adds 5 grace marks to every student's marks. She doesn't say \"take Asha's mark, add five, write it down, take Ravi's mark...\".",
        "She says \"every mark plus five\". A comprehension says it the same way: `[m + 5 for m in marks]`.",
      ],
    },
  },

  example: {
    intro: "The long way and the comprehension way side by side, then a filter, a dictionary and a set.",
    code: `marks = [72, 45, 88, 30, 91]

# The long way
with_grace = []
for m in marks:
    with_grace.append(m + 5)
print(with_grace)

# The comprehension way: same result, one line
print([m + 5 for m in marks])

# Keep only some items
passed = [m for m in marks if m >= 40]
print("Passed:", passed)

# Dictionary comprehension: name -> length
names = ["Asha", "Ravi", "Meenakshi"]
print({n: len(n) for n in names})

# Set comprehension: unique first letters (sorted to print neatly)
print(sorted({n[0] for n in names}))
`,
    tryThis: ["Make a list of every mark doubled.", "Keep only the names longer than 4 letters."],
  },

  keyPoints: [
    "`[expression for item in iterable]` makes a new list. The original stays the same.",
    "Add `if condition` at the **end** to keep only some items.",
    "Use `{k: v for ...}` for a dictionary and `{x for ...}` for a set.",
    "To *choose* between two values, put `a if cond else b` at the **front**: `[m + 5 if m < 40 else m for m in marks]`.",
    "Keep them short. If it needs several conditions or nested loops, a normal loop is often clearer.",
  ],
  mistake: {
    title: "Putting if/else at the end",
    wrong: `marks = [72, 30, 88]
[m + 5 for m in marks if m < 40 else m]
# SyntaxError`,
    right: `marks = [72, 30, 88]
[m + 5 if m < 40 else m for m in marks]
# [72, 35, 88]`,
    why: "An `if` at the end is a **filter** and has no `else`. To pick a value for every item, put `x if cond else y` before the `for`.",
  },

  predict: {
    code: `nums = [1, 2, 3, 4, 5, 6]
print([n * n for n in nums if n % 2 == 0])
`,
    options: ["[4, 16, 36]", "[1, 9, 25]", "[2, 4, 6]", "[1, 4, 9, 16, 25, 36]"],
    answer: 0,
    explanation: "The filter keeps only the even numbers (2, 4, 6), then each one is squared: 4, 16, 36.",
  },

  exercises: [
    {
      id: "comprehensions-1",
      title: "Rupees to paise",
      difficulty: "easy",
      prompt: [
        "Write `to_paise(rupees)` that returns a **new list** with every amount multiplied by 100.",
        "Use a list comprehension.",
      ],
      starter: `def to_paise(rupees):
    # Return a new list: every amount times 100
    pass

print(to_paise([10, 25, 2]))
`,
      tests: `
assert to_paise([10, 25, 2]) == [1000, 2500, 200], f"to_paise([10, 25, 2]) should be [1000, 2500, 200], but you returned {to_paise([10, 25, 2])!r}."
assert to_paise([]) == [], f"An empty list should give an empty list, but you returned {to_paise([])!r}."
import ast as _ast
assert any(isinstance(_n, _ast.ListComp) for _n in _ast.walk(_ast.parse(__source__))), "It works! Now try writing it as a list comprehension: [... for ... in ...]."
`,
      hints: ["The shape is `[r * 100 for r in rupees]`.", "`return [r * 100 for r in rupees]`"],
      solution: `def to_paise(rupees):
    return [r * 100 for r in rupees]

print(to_paise([10, 25, 2]))
`,
    },
    {
      id: "comprehensions-2",
      title: "Interview shortlist",
      difficulty: "medium",
      prompt: [
        "`candidates` is a list of `(name, score)` tuples. Write `shortlist(candidates)` that returns the names of everyone who scored **60 or more**, in CAPITALS.",
        "`shortlist([(\"Asha\", 72), (\"Ravi\", 55), (\"Meera\", 60)])` should return `[\"ASHA\", \"MEERA\"]`.",
      ],
      starter: `def shortlist(candidates):
    # Return the names (upper-case) of everyone with score >= 60
    pass

print(shortlist([("Asha", 72), ("Ravi", 55), ("Meera", 60)]))
`,
      tests: `
_c = [("Asha", 72), ("Ravi", 55), ("Meera", 60)]
assert shortlist(_c) == ["ASHA", "MEERA"], f"shortlist should return ['ASHA', 'MEERA'], but you returned {shortlist(_c)!r}."
assert shortlist([("Kabir", 59)]) == [], f"Nobody scored 60+, so the result should be [], but you returned {shortlist([('Kabir', 59)])!r}."
assert shortlist([("zoya", 99), ("arjun", 61)]) == ["ZOYA", "ARJUN"], "Keep the original order and make every name upper-case."
`,
      hints: [
        "You can unpack each tuple right in the loop: `for name, score in candidates`.",
        "`return [name.upper() for name, score in candidates if score >= 60]`",
      ],
      solution: `def shortlist(candidates):
    return [name.upper() for name, score in candidates if score >= 60]

print(shortlist([("Asha", 72), ("Ravi", 55), ("Meera", 60)]))
`,
    },
    {
      id: "comprehensions-3",
      title: "Word lengths",
      difficulty: "tricky",
      prompt: [
        "Write `word_lengths(sentence)` that returns a **dictionary** of word → number of letters.",
        "Make every word lower-case, and only include words with **more than 3** letters.",
        "`word_lengths(\"Chai is Better than Coffee\")` → `{\"chai\": 4, \"better\": 6, \"than\": 4, \"coffee\": 6}`",
      ],
      starter: `def word_lengths(sentence):
    # Return {word: length} for lower-case words longer than 3 letters
    pass

print(word_lengths("Chai is Better than Coffee"))
`,
      tests: `
_got = word_lengths("Chai is Better than Coffee")
_want = {"chai": 4, "better": 6, "than": 4, "coffee": 6}
assert _got == _want, f"word_lengths('Chai is Better than Coffee') should be {_want}, but you returned {_got!r}."
_got = word_lengths("I am OK")
assert _got == {}, f"No word in 'I am OK' is longer than 3 letters, so the result should be {{}}, but you returned {_got!r}."
_got = word_lengths("MUMBAI Pune")
assert _got == {"mumbai": 6, "pune": 4}, f"Words should be lower-case: expected {{'mumbai': 6, 'pune': 4}}, got {_got!r}."
`,
      hints: [
        "`sentence.lower().split()` gives you a list of lower-case words.",
        "`return {w: len(w) for w in sentence.lower().split() if len(w) > 3}`",
      ],
      solution: `def word_lengths(sentence):
    return {w: len(w) for w in sentence.lower().split() if len(w) > 3}

print(word_lengths("Chai is Better than Coffee"))
`,
    },
  ],

  quiz: [
    {
      question: "Which one builds the **list** `[2, 4, 6]`?",
      options: ["[x * 2 for x in [1, 2, 3]]", "{x * 2 for x in [1, 2, 3]}", "(x * 2 for x in [1, 2, 3])", "[x for x in [1, 2, 3] * 2]"],
      answer: 0,
      explanation: "Square brackets make a list. Curly braces make a set, and round brackets make a generator (you'll meet those in Level 3).",
    },
    {
      question: "What does this give?",
      code: `{n: n * n for n in range(3)}`,
      options: ["{0: 0, 1: 1, 2: 4}", "[0, 1, 4]", "{0, 1, 4}", "{1: 1, 2: 4, 3: 9}"],
      answer: 0,
      explanation: "`range(3)` is 0, 1, 2. Each number becomes a key, and its square is the value.",
    },
    {
      question: "Where does a **filtering** `if` go in a comprehension?",
      options: ["Before the `for`", "At the end, after the `for` part", "Inside `print()`", "You can't filter in a comprehension"],
      answer: 1,
      explanation: "`[x for x in items if x > 0]`: the filter comes last and decides which items are kept.",
    },
  ],
};

export default lesson;
