import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "lambda-map-filter",
  level: 2,
  title: "Lambda, map, filter & sorted",
  summary: "Tiny one-line functions, and tools that take functions.",
  glyph: "λ",
  topic: "Functions",
  minutes: 12,
  depth: "outline",

  visual: VISUALS["lambda-map-filter"],
  talk: TALKS["lambda-map-filter"],

  idea: {
    text: [
      "A **lambda** is a tiny function with no name, written in one line: `lambda x: x * 2`.",
      "Lambdas are handy when you pass a function to another function: `map` changes every item, `filter` keeps some items, and `sorted(..., key=...)` sorts by whatever you choose.",
    ],
    example: {
      title: "Ranking the batters",
      text: ["To rank batters on a scorecard you don't sort by name, you sort by **runs**. `key=` tells `sorted` *what* to compare."],
    },
  },

  example: {
    intro: "Sort a scorecard by runs, pull out just the runs, and keep the fifties.",
    code: `scores = [("Rohit", 45), ("Virat", 82), ("Gill", 12), ("Rahul", 60)]

by_runs = sorted(scores, key=lambda p: p[1], reverse=True)
print(by_runs)

runs = list(map(lambda p: p[1], scores))
print("Runs:", runs)

fifties = list(filter(lambda p: p[1] >= 50, scores))
print("50+:", fifties)

print(sorted(["banana", "Apple", "cherry"], key=str.lower))
`,
  },

  keyPoints: [
    "`lambda args: expression` gives back the expression's value. No `return`, and only one expression.",
    "`map(f, items)` applies f to every item. `filter(f, items)` keeps items where f gives True. Wrap them in `list()` to see the result.",
    "`sorted(items, key=f)` returns a new sorted list. Add `reverse=True` for biggest first.",
  ],
  mistake: {
    title: "Printing a map directly",
    wrong: `print(map(lambda x: x * 2, [1, 2, 3]))
# <map object at 0x...>`,
    right: `print(list(map(lambda x: x * 2, [1, 2, 3])))
# [2, 4, 6]`,
    why: "`map` and `filter` are lazy: they hand out values one at a time when asked. `list()` asks for all of them.",
  },

  predict: {
    code: `words = ["kiwi", "fig", "banana", "apple"]
print(sorted(words, key=len))
`,
    options: ["['fig', 'kiwi', 'apple', 'banana']", "['apple', 'banana', 'fig', 'kiwi']", "['banana', 'apple', 'kiwi', 'fig']", "[3, 4, 5, 6]"],
    answer: 0,
    explanation: "`key=len` sorts by length: fig (3), kiwi (4), apple (5), banana (6). The words themselves are returned, not the lengths.",
  },

  exercises: [
    {
      id: "lambda-1",
      title: "Cheapest first",
      difficulty: "easy",
      prompt: ["`items` is a list of `(name, price)` tuples. Write `cheapest_first(items)` that returns them sorted from the lowest price to the highest."],
      starter: `def cheapest_first(items):
    # Use sorted() with a key
    pass

print(cheapest_first([("Samosa", 15), ("Dosa", 60), ("Chai", 10)]))
`,
      tests: `
_got = cheapest_first([("Samosa", 15), ("Dosa", 60), ("Chai", 10)])
assert _got == [("Chai", 10), ("Samosa", 15), ("Dosa", 60)], f"Expected [('Chai', 10), ('Samosa', 15), ('Dosa', 60)], but you returned {_got!r}."
_got = cheapest_first([("Vada", 20)])
assert _got == [("Vada", 20)], f"A single item should come back as it is, but you returned {_got!r}."
`,
      hints: ["The price is item `[1]` of each tuple.", "`return sorted(items, key=lambda item: item[1])`"],
      solution: `def cheapest_first(items):
    return sorted(items, key=lambda item: item[1])

print(cheapest_first([("Samosa", 15), ("Dosa", 60), ("Chai", 10)]))
`,
    },
    {
      id: "lambda-2",
      title: "Hot days in Fahrenheit",
      difficulty: "medium",
      prompt: [
        "Write `hot_days_f(temps_c)`. Keep only the temperatures of **35 °C or more**, and convert each one to Fahrenheit with `c * 9 / 5 + 32`.",
        "`hot_days_f([30, 35, 40, 28])` → `[95.0, 104.0]`. Try `filter` and `map`, or a comprehension.",
      ],
      starter: `def hot_days_f(temps_c):
    # Keep temps >= 35, then convert each to Fahrenheit
    pass

print(hot_days_f([30, 35, 40, 28]))
`,
      tests: `
_got = hot_days_f([30, 35, 40, 28])
assert _got == [95.0, 104.0], f"hot_days_f([30, 35, 40, 28]) should be [95.0, 104.0], but you returned {_got!r}."
_got = hot_days_f([20, 25])
assert _got == [], f"No day is 35 or more, so expect [], but you returned {_got!r}."
assert isinstance(hot_days_f([45]), list), "Return a list. If you used map/filter, wrap the result in list()."
`,
      hints: [
        "`hot = filter(lambda c: c >= 35, temps_c)` keeps the hot ones.",
        "`return list(map(lambda c: c * 9 / 5 + 32, hot))`",
      ],
      solution: `def hot_days_f(temps_c):
    hot = filter(lambda c: c >= 35, temps_c)
    return list(map(lambda c: c * 9 / 5 + 32, hot))

print(hot_days_f([30, 35, 40, 28]))
`,
    },
    {
      id: "lambda-3",
      title: "Quiz leaderboard",
      difficulty: "tricky",
      prompt: [
        "`players` is a list of dictionaries like `{\"name\": \"Asha\", \"points\": 40}`. Write `leaderboard(players)` that returns just the **names**, highest points first.",
        "If two players have the same points, put them in A→Z order by name.",
      ],
      starter: `def leaderboard(players):
    # Sort by points (high to low), then by name (A to Z). Return names.
    pass

players = [
    {"name": "Ravi", "points": 30},
    {"name": "Asha", "points": 40},
    {"name": "Kabir", "points": 40},
    {"name": "Meera", "points": 10},
]
print(leaderboard(players))
`,
      tests: `
_p = [{"name": "Ravi", "points": 30}, {"name": "Kabir", "points": 40}, {"name": "Asha", "points": 40}, {"name": "Meera", "points": 10}]
_got = leaderboard(_p)
assert _got == ["Asha", "Kabir", "Ravi", "Meera"], f"Expected ['Asha', 'Kabir', 'Ravi', 'Meera'] (Asha and Kabir tie on 40, so A to Z), but you returned {_got!r}."
_got = leaderboard([{"name": "Zoya", "points": 5}, {"name": "Anu", "points": 5}])
assert _got == ["Anu", "Zoya"], f"A tie should be sorted by name: expected ['Anu', 'Zoya'], got {_got!r}."
`,
      hints: [
        "A key can return a tuple: Python compares the first part, then the second. Use `-p[\"points\"]` so bigger points come first.",
        "`ranked = sorted(players, key=lambda p: (-p[\"points\"], p[\"name\"]))`, then `return [p[\"name\"] for p in ranked]`.",
      ],
      solution: `def leaderboard(players):
    ranked = sorted(players, key=lambda p: (-p["points"], p["name"]))
    return [p["name"] for p in ranked]

players = [
    {"name": "Ravi", "points": 30},
    {"name": "Asha", "points": 40},
    {"name": "Kabir", "points": 40},
    {"name": "Meera", "points": 10},
]
print(leaderboard(players))
`,
    },
  ],

  quiz: [
    {
      question: "What does this give?",
      code: `(lambda x: x + 1)(4)`,
      options: ["4", "5", "lambda", "An error"],
      answer: 1,
      explanation: "The lambda is called straight away with x = 4, and it returns 4 + 1.",
    },
    {
      question: "What does this give?",
      code: `list(filter(lambda n: n > 2, [1, 3, 2, 5]))`,
      options: ["[3, 5]", "[1, 2]", "[False, True, False, True]", "[1, 3, 2, 5]"],
      answer: 0,
      explanation: "`filter` keeps the items where the lambda returns True: 3 and 5.",
    },
    {
      question: "What's the difference between `sorted(x)` and `x.sort()`?",
      options: [
        "There's no difference",
        "`sorted` returns a new list; `.sort()` changes the list itself and returns None",
        "`.sort()` returns a new list",
        "`sorted` only works on numbers",
      ],
      answer: 1,
      explanation: "`sorted()` leaves the original alone and gives you a new list. `.sort()` rearranges the list in place.",
    },
  ],
};

export default lesson;
