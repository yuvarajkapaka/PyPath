import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dunder-methods",
  level: 2,
  title: "Dunder methods",
  summary: "Make your objects work with print, len, + and ==.",
  glyph: "__x__",
  topic: "OOP",
  minutes: 14,
  depth: "outline",

  visual: VISUALS["dunder-methods"],
  talk: TALKS["dunder-methods"],

  idea: {
    text: [
      "**Dunder** (double-underscore) methods like `__str__`, `__len__` and `__eq__` let your objects work with Python's built-in tools: `print()`, `len()`, `==`, `+` and more.",
      "You don't call them yourself. When you write `len(cart)`, Python calls `cart.__len__()` for you.",
    ],
    example: {
      title: "A universal remote",
      text: ["Any TV that understands the standard \"volume up\" signal works with the same remote. Dunder methods are the standard signals that let `print`, `len` and `+` work with *your* objects."],
    },
  },

  example: {
    intro: "A Money class that prints nicely, adds up, compares and sorts.",
    code: `class Money:
    def __init__(self, rupees):
        self.rupees = rupees

    def __str__(self):                # used by print() and str()
        return f"Rs {self.rupees:,}"

    def __add__(self, other):         # used by +
        return Money(self.rupees + other.rupees)

    def __eq__(self, other):          # used by ==
        return self.rupees == other.rupees

    def __lt__(self, other):          # used by < and sorted()
        return self.rupees < other.rupees

salary = Money(45000)
bonus = Money(5000)
print(salary + bonus)
print(Money(10) == Money(10))
print([str(m) for m in sorted([Money(300), Money(20), Money(1000)])])
`,
  },

  keyPoints: [
    "`__str__` decides what `print(obj)` shows. `__repr__` is the developer's view, used inside lists and in the console.",
    "`__len__`, `__eq__`, `__lt__`, `__add__` and `__contains__` hook into `len()`, `==`, `<`, `+` and `in`.",
    "They must **return** their answer. `__str__` has to return a string, so don't print inside it.",
  ],
  mistake: {
    title: "Printing inside __str__",
    wrong: `def __str__(self):
    print(f"Rs {self.rupees}")
# TypeError: __str__ returned non-string`,
    right: `def __str__(self):
    return f"Rs {self.rupees}"`,
    why: "`print()` asks `__str__` for a string and prints it itself. If `__str__` returns None, Python raises a TypeError.",
  },

  predict: {
    code: `class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

    def __str__(self):
        return f"Playlist of {len(self)}"

p = Playlist(["Kesariya", "Naatu Naatu", "Jai Ho"])
print(p)
`,
    options: ["Playlist of 3", "<__main__.Playlist object>", "3", "Playlist of 0"],
    answer: 0,
    explanation: "`print(p)` calls `__str__`, which calls `len(self)`, which calls `__len__`: 3 songs.",
  },

  exercises: [
    {
      id: "dunder-1",
      title: "A printable menu item",
      difficulty: "easy",
      prompt: [
        "Add `__str__` to `Product` so that `print(Product(\"Masala Dosa\", 80))` shows exactly `Masala Dosa - Rs 80`.",
      ],
      starter: `class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    # Add __str__ here


print(Product("Masala Dosa", 80))
`,
      tests: `
_p = Product("Masala Dosa", 80)
assert str(_p) == "Masala Dosa - Rs 80", f"str(Product('Masala Dosa', 80)) should be 'Masala Dosa - Rs 80', but it is {str(_p)!r}."
assert str(Product("Filter Coffee", 25)) == "Filter Coffee - Rs 25", f"Expected 'Filter Coffee - Rs 25', got {str(Product('Filter Coffee', 25))!r}."
`,
      hints: ["`def __str__(self):` inside the class.", "`return f\"{self.name} - Rs {self.price}\"`"],
      solution: `class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def __str__(self):
        return f"{self.name} - Rs {self.price}"


print(Product("Masala Dosa", 80))
`,
    },
    {
      id: "dunder-2",
      title: "A smarter playlist",
      difficulty: "medium",
      prompt: [
        "Give `Playlist` two dunder methods:",
        "`__len__` so `len(p)` gives the number of songs, and `__contains__` so `\"jai ho\" in p` works, **ignoring upper/lower case**.",
      ],
      starter: `class Playlist:
    def __init__(self, songs):
        self.songs = songs

    # Add __len__ and __contains__ here


p = Playlist(["Kesariya", "Naatu Naatu", "Jai Ho"])
print(len(p), "jai ho" in p, "Chaiyya" in p)
`,
      tests: `
_p = Playlist(["Kesariya", "Naatu Naatu", "Jai Ho"])
assert len(_p) == 3, f"len(p) should be 3, but it is {len(_p)!r}."
assert ("jai ho" in _p) is True, "'jai ho' in p should be True: compare in lower case."
assert ("KESARIYA" in _p) is True, "'KESARIYA' in p should be True too."
assert ("Chaiyya" in _p) is False, "'Chaiyya' isn't in the playlist, so it should be False."
assert len(Playlist([])) == 0, "An empty playlist should have length 0."
`,
      hints: [
        "`def __len__(self): return len(self.songs)`",
        "`def __contains__(self, song): return song.lower() in [s.lower() for s in self.songs]`",
      ],
      solution: `class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

    def __contains__(self, song):
        return song.lower() in [s.lower() for s in self.songs]


p = Playlist(["Kesariya", "Naatu Naatu", "Jai Ho"])
print(len(p), "jai ho" in p, "Chaiyya" in p)
`,
    },
    {
      id: "dunder-3",
      title: "Vector maths",
      difficulty: "tricky",
      prompt: [
        "Make a `Vector` class with `x` and `y` that supports:",
        "`v1 + v2` (add x's and y's), `v * 3` (multiply both by a number), `v1 == v2` (same x and y), and `repr(v)` → `\"Vector(3, 4)\"`.",
      ],
      starter: `class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    # __add__, __mul__, __eq__ and __repr__ go here


print(Vector(1, 2) + Vector(3, 4))
print(Vector(1, 2) * 3)
`,
      tests: `
assert repr(Vector(3, 4)) == "Vector(3, 4)", f"repr(Vector(3, 4)) should be 'Vector(3, 4)', but it is {repr(Vector(3, 4))!r}."
assert Vector(1, 2) == Vector(1, 2), "Vector(1, 2) == Vector(1, 2) should be True. Add __eq__."
assert not (Vector(1, 2) == Vector(2, 1)), "Vector(1, 2) == Vector(2, 1) should be False."
_s = Vector(1, 2) + Vector(3, 4)
assert _s == Vector(4, 6), f"Vector(1, 2) + Vector(3, 4) should be Vector(4, 6), but it is {_s!r}."
_m = Vector(1, 2) * 3
assert _m == Vector(3, 6), f"Vector(1, 2) * 3 should be Vector(3, 6), but it is {_m!r}."
`,
      hints: [
        "`__add__(self, other)` returns `Vector(self.x + other.x, self.y + other.y)`. `__mul__(self, n)` returns `Vector(self.x * n, self.y * n)`.",
        "`__eq__` returns `self.x == other.x and self.y == other.y`, and `__repr__` returns `f\"Vector({self.x}, {self.y})\"`.",
      ],
      solution: `class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __mul__(self, n):
        return Vector(self.x * n, self.y * n)

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"


print(Vector(1, 2) + Vector(3, 4))
print(Vector(1, 2) * 3)
`,
    },
  ],

  quiz: [
    {
      question: "Which method does `print(obj)` use?",
      options: ["__print__", "__str__", "__init__", "__show__"],
      answer: 1,
      explanation: "`print` calls `str(obj)`, which uses `__str__` (falling back to `__repr__` if there's no `__str__`).",
    },
    {
      question: "`len(box)` really calls…",
      options: ["box.len()", "box.__len__()", "len.box()", "box.size"],
      answer: 1,
      explanation: "The built-in `len()` asks the object for its `__len__`.",
    },
    {
      question: "What should `__eq__` return?",
      options: ["A string", "True or False", "None", "The other object"],
      answer: 1,
      explanation: "`==` is a question, so `__eq__` answers it with True or False.",
    },
  ],
};

export default lesson;
