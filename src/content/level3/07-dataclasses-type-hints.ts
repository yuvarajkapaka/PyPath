import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dataclasses-type-hints",
  level: 3,
  title: "Dataclasses & type hints",
  summary: "Label your data, and let Python write the boring class code.",
  glyph: "-> int",
  topic: "OOP",
  minutes: 14,
  depth: "outline",

  visual: VISUALS["dataclasses-type-hints"],
  talk: TALKS["dataclasses-type-hints"],

  idea: {
    text: [
      "**Type hints** say what kind of value you expect: `def area(w: float, h: float) -> float:`. Python doesn't enforce them, but editors and checking tools use them to catch mistakes early.",
      "A **dataclass** writes the boring parts of a class for you. Put `@dataclass` on a class with typed fields and you get `__init__`, a readable `__repr__` and `__eq__` for free.",
    ],
    example: {
      title: "A printed form",
      text: ["A form with labelled boxes (Name, Age, Phone) tells everyone what goes where. Type hints and dataclasses are labelled boxes for your data."],
    },
  },

  example: {
    intro: "A typed function, a Student dataclass with a method, and a read-only Point.",
    code: `from dataclasses import dataclass, field

def total_price(price: float, qty: int = 1) -> float:
    return price * qty

print(total_price(49.5, 2))

@dataclass
class Student:
    name: str
    marks: int
    subjects: list[str] = field(default_factory=list)

    def passed(self) -> bool:
        return self.marks >= 35

a = Student("Asha", 82, ["Maths", "Physics"])
b = Student("Asha", 82, ["Maths", "Physics"])
print(a)
print(a == b, a.passed())

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(2, 3)
print(p, p.x + p.y)
`,
  },

  keyPoints: [
    "Hints look like `name: str` and `-> int`. They document your code; Python itself doesn't check them.",
    "`@dataclass` builds `__init__`, `__repr__` and `__eq__` from the fields you list. You can still add your own methods.",
    "For a list or dict default, use `field(default_factory=list)`. `frozen=True` makes objects read-only.",
  ],
  mistake: {
    title: "A plain list as a default",
    wrong: `@dataclass
class Cart:
    items: list = []
# ValueError: mutable default ... use default_factory`,
    right: `@dataclass
class Cart:
    items: list = field(default_factory=list)`,
    why: "A plain `[]` default would be shared by every Cart. `default_factory=list` makes a new empty list for each object.",
  },

  predict: {
    code: `from dataclasses import dataclass

@dataclass
class Item:
    name: str
    price: int = 10

print(Item("pen"))
`,
    options: ["Item(name='pen', price=10)", "<__main__.Item object>", "Item('pen', 10)", "pen 10"],
    answer: 0,
    explanation: "The dataclass wrote a `__repr__` that shows every field by name, including the default price.",
  },

  exercises: [
    {
      id: "dataclasses-1",
      title: "A typed BMI function",
      difficulty: "easy",
      prompt: [
        "Write `bmi(weight, height)` that returns `weight / height ** 2` rounded to 1 decimal.",
        "Add type hints: both inputs are `float`, and it returns a `float`.",
      ],
      starter: `def bmi(weight, height):
    pass

print(bmi(68, 1.75))
`,
      tests: `
assert bmi(68, 1.75) == 22.2, f"bmi(68, 1.75) should be 22.2, but you returned {bmi(68, 1.75)!r}."
assert bmi(90, 1.8) == 27.8, f"bmi(90, 1.8) should be 27.8, but you returned {bmi(90, 1.8)!r}."
_h = bmi.__annotations__
assert _h.get("weight") is float and _h.get("height") is float, "Add hints for the inputs: def bmi(weight: float, height: float)"
assert _h.get("return") is float, "Add a return hint: -> float"
`,
      hints: ["`def bmi(weight: float, height: float) -> float:`", "`return round(weight / height ** 2, 1)`"],
      solution: `def bmi(weight: float, height: float) -> float:
    return round(weight / height ** 2, 1)

print(bmi(68, 1.75))
`,
    },
    {
      id: "dataclasses-2",
      title: "A Movie dataclass",
      difficulty: "medium",
      prompt: [
        "Make a dataclass `Movie` with `title: str`, `year: int` and `rating: float` that defaults to `0.0`.",
        "Add a method `is_classic()` that returns True for movies made **before 2000**.",
      ],
      starter: `from dataclasses import dataclass

# Write the Movie dataclass here


m = Movie("Sholay", 1975, 8.1)
print(m, m.is_classic())
`,
      tests: `
import dataclasses as _dc
assert _dc.is_dataclass(Movie), "Put @dataclass above class Movie."
_m = Movie("Sholay", 1975, 8.1)
assert repr(_m) == "Movie(title='Sholay', year=1975, rating=8.1)", f"The fields should be title, year, rating in that order. repr is {_m!r}."
assert Movie("RRR", 2022).rating == 0.0, "rating should default to 0.0."
assert _m.is_classic() is True and Movie("RRR", 2022).is_classic() is False, "is_classic() should be True only for years before 2000."
assert Movie("Lagaan", 2001) == Movie("Lagaan", 2001), "Two movies with the same fields should be equal (dataclasses do this for you)."
`,
      hints: [
        "`@dataclass` then `class Movie:` with three lines: `title: str`, `year: int`, `rating: float = 0.0`.",
        "`def is_classic(self) -> bool: return self.year < 2000`",
      ],
      solution: `from dataclasses import dataclass

@dataclass
class Movie:
    title: str
    year: int
    rating: float = 0.0

    def is_classic(self) -> bool:
        return self.year < 2000


m = Movie("Sholay", 1975, 8.1)
print(m, m.is_classic())
`,
    },
    {
      id: "dataclasses-3",
      title: "Sortable contacts",
      difficulty: "tricky",
      prompt: [
        "Make a dataclass `Contact` with `name: str` and `phone: str`, so that:",
        "`sorted(contacts)` sorts by **name** (use `@dataclass(order=True)`), and two contacts with the same name count as **equal** even if their phones differ. Use `field(compare=False)` on phone.",
      ],
      starter: `from dataclasses import dataclass, field

# Write the Contact dataclass here


people = [Contact("Ravi", "98450 11111"), Contact("Asha", "99000 22222")]
print(sorted(people))
`,
      tests: `
import dataclasses as _dc
assert _dc.is_dataclass(Contact), "Contact should be a dataclass."
_got = [c.name for c in sorted([Contact("Ravi", "1"), Contact("Asha", "2"), Contact("Meera", "3")])]
assert _got == ["Asha", "Meera", "Ravi"], f"Sorting should go by name: expected ['Asha', 'Meera', 'Ravi'], got {_got!r}. Did you use order=True?"
assert Contact("Asha", "111") == Contact("Asha", "222"), "Contacts with the same name should be equal: add field(compare=False) to phone."
assert Contact("Asha", "111") != Contact("Ravi", "111"), "Different names should not be equal."
`,
      hints: [
        "`@dataclass(order=True)` above the class makes `<` work, comparing fields in order.",
        "`phone: str = field(compare=False)` leaves phone out of both `==` and sorting.",
      ],
      solution: `from dataclasses import dataclass, field

@dataclass(order=True)
class Contact:
    name: str
    phone: str = field(compare=False)


people = [Contact("Ravi", "98450 11111"), Contact("Asha", "99000 22222")]
print(sorted(people))
`,
    },
  ],

  quiz: [
    {
      question: "What does `-> int` after a function's brackets mean?",
      options: ["It must return an int or Python crashes", "A hint that the function returns an int", "Convert the result to an int", "The function takes an int"],
      answer: 1,
      explanation: "It's a label for readers and tools. Python itself won't stop a different type.",
    },
    {
      question: "What does `@dataclass` give you for free?",
      options: ["A database", "`__init__`, `__repr__` and `__eq__`", "Faster code", "Type checking while running"],
      answer: 1,
      explanation: "It reads your typed fields and writes those three methods for you.",
    },
    {
      question: "How do you give a dataclass field an empty list as its default?",
      options: ["items: list = []", "items: list = field(default_factory=list)", "items = list", "items: list = None()"],
      answer: 1,
      explanation: "`default_factory=list` makes a fresh list for each object. A plain `[]` isn't allowed.",
    },
  ],
};

export default lesson;
