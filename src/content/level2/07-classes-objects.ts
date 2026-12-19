import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "classes-objects",
  level: 2,
  title: "Classes & objects",
  summary: "Bundle data and actions together into your own types.",
  glyph: "class",
  topic: "OOP",
  minutes: 18,
  depth: "outline",

  visual: VISUALS["classes-objects"],
  talk: TALKS["classes-objects"],

  idea: {
    text: [
      "A **class** is a blueprint and an **object** is one thing made from it. `class Student:` describes what every student has and can do; `asha = Student(\"Asha\")` makes one student.",
      "`__init__` runs when an object is made and stores its data on `self`. Functions inside a class are called **methods**, and they always take `self` first.",
    ],
    example: {
      title: "The railway reservation form",
      text: ["The blank reservation form is the class. Every filled-in form, with its own name, train and fare, is an object."],
    },
  },

  example: {
    intro: "A TrainTicket class, two ticket objects, and methods that read and change their data.",
    code: `class TrainTicket:
    def __init__(self, passenger, train, fare):
        self.passenger = passenger
        self.train = train
        self.fare = fare
        self.confirmed = False

    def confirm(self):
        self.confirmed = True
        print(f"Confirmed: {self.passenger} on the {self.train}")

    def senior_fare(self):
        return self.fare * 0.6

t1 = TrainTicket("Asha", "Rajdhani", 1450)
t2 = TrainTicket("Ravi", "Shatabdi", 980)

t1.confirm()
print(t1.confirmed, t2.confirmed)
print("Senior fare for Ravi:", t2.senior_fare())
`,
  },

  keyPoints: [
    "`class Name:` defines a class. `Name(...)` creates an object and runs `__init__`.",
    "Store data with `self.something = value`. Each object keeps its own copy.",
    "Methods are functions inside the class. Call them with `obj.method()`, and Python passes `obj` in as `self`.",
  ],
  mistake: {
    title: "Forgetting self",
    wrong: `class Counter:
    def __init__(self):
        self.count = 0

    def add(self):
        count += 1      # UnboundLocalError`,
    right: `class Counter:
    def __init__(self):
        self.count = 0

    def add(self):
        self.count += 1`,
    why: "Inside a method, the object's data lives on `self`. Plain `count` would be a brand-new local variable.",
  },

  predict: {
    code: `class Cup:
    def __init__(self, drink):
        self.drink = drink

a = Cup("chai")
b = Cup("coffee")
a.drink = "lassi"
print(a.drink, b.drink)
`,
    options: ["lassi coffee", "lassi lassi", "chai coffee", "coffee lassi"],
    answer: 0,
    explanation: "Each object has its own `drink`. Changing `a.drink` doesn't touch `b`.",
  },

  exercises: [
    {
      id: "classes-1",
      title: "A Book class",
      difficulty: "easy",
      prompt: [
        "Finish the `Book` class. `__init__` should store `title`, `author` and `pages` on `self`.",
        "Add a method `is_long()` that returns `True` if the book has **more than 300** pages.",
      ],
      starter: `class Book:
    def __init__(self, title, author, pages):
        # Store the three values on self
        pass

    # Add is_long() here


b = Book("Malgudi Days", "R. K. Narayan", 256)
print(b.title, b.pages)
`,
      tests: `
_b = Book("Malgudi Days", "R. K. Narayan", 256)
assert getattr(_b, "title", None) == "Malgudi Days", "Store the title with self.title = title."
assert getattr(_b, "author", None) == "R. K. Narayan" and getattr(_b, "pages", None) == 256, "Store author and pages on self too."
assert hasattr(_b, "is_long"), "Add a method called is_long(self)."
assert _b.is_long() is False, f"256 pages isn't more than 300, so is_long() should be False, but it returned {_b.is_long()!r}."
assert Book("Godaan", "Premchand", 312).is_long() is True, "312 pages is more than 300, so is_long() should be True."
assert Book("Tiny", "X", 300).is_long() is False, "Exactly 300 pages is not *more* than 300, so is_long() should be False."
`,
      hints: [
        "Replace `pass` with three lines like `self.title = title`.",
        "`def is_long(self):` then `return self.pages > 300`.",
      ],
      solution: `class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages

    def is_long(self):
        return self.pages > 300


b = Book("Malgudi Days", "R. K. Narayan", 256)
print(b.title, b.pages)
`,
    },
    {
      id: "classes-2",
      title: "Bank account",
      difficulty: "medium",
      prompt: [
        "Write a `BankAccount` class. `BankAccount(\"Asha\", 1000)` stores `owner` and `balance` (balance defaults to 0).",
        "`deposit(amount)` adds to the balance. `withdraw(amount)` takes money out and returns `True`, but if there isn't enough money it changes nothing and returns `False`.",
      ],
      starter: `class BankAccount:
    def __init__(self, owner, balance=0):
        pass

    # deposit(amount) and withdraw(amount) go here


acc = BankAccount("Asha", 1000)
acc.deposit(500)
print(acc.withdraw(2000), acc.balance)
`,
      tests: `
_a = BankAccount("Asha", 1000)
assert getattr(_a, "owner", None) == "Asha" and getattr(_a, "balance", None) == 1000, "Store owner and balance on self."
assert BankAccount("Ravi").balance == 0, "balance should default to 0 when it's not given."
_a.deposit(500)
assert _a.balance == 1500, f"After depositing 500 into 1000, balance should be 1500, but it is {_a.balance!r}."
_ok = _a.withdraw(2000)
assert _ok is False and _a.balance == 1500, f"Withdrawing 2000 from 1500 should return False and leave 1500. Got {_ok!r} and balance {_a.balance!r}."
_ok = _a.withdraw(500)
assert _ok is True and _a.balance == 1000, f"Withdrawing 500 should return True and leave 1000. Got {_ok!r} and balance {_a.balance!r}."
`,
      hints: [
        "In `withdraw`, check `if amount > self.balance: return False` first.",
        "Otherwise `self.balance -= amount` and `return True`. `deposit` is just `self.balance += amount`.",
      ],
      solution: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            return False
        self.balance -= amount
        return True


acc = BankAccount("Asha", 1000)
acc.deposit(500)
print(acc.withdraw(2000), acc.balance)
`,
    },
    {
      id: "classes-3",
      title: "Shopping cart",
      difficulty: "tricky",
      prompt: [
        "Write a `Cart` class that starts empty.",
        "`add(item, price, qty=1)` adds an item (adding the same item again increases its quantity). `total()` returns the total price. `count()` returns how many things are in the cart (counting quantity). `remove(item)` takes that item out completely.",
      ],
      starter: `class Cart:
    def __init__(self):
        # Hint: a dictionary of item -> [price, qty] works well
        pass


cart = Cart()
cart.add("Milk", 30, 2)
cart.add("Bread", 45)
print(cart.total(), cart.count())
`,
      tests: `
_c = Cart()
assert _c.total() == 0 and _c.count() == 0, "A new cart should have total() 0 and count() 0."
_c.add("Milk", 30, 2)
_c.add("Bread", 45)
assert _c.total() == 105, f"2 x 30 + 45 = 105, but total() returned {_c.total()!r}."
assert _c.count() == 3, f"2 milk + 1 bread = 3 things, but count() returned {_c.count()!r}."
_c.add("Milk", 30)
assert _c.count() == 4 and _c.total() == 135, f"Adding another Milk should make 3 milk: count 4, total 135. Got count {_c.count()!r}, total {_c.total()!r}."
_c.remove("Milk")
assert _c.count() == 1 and _c.total() == 45, f"After remove('Milk') only the bread is left: count 1, total 45. Got count {_c.count()!r}, total {_c.total()!r}."
`,
      hints: [
        "In `__init__`: `self.items = {}`. In `add`: if the item is already there, increase its qty; otherwise store `[price, qty]`.",
        "`total()`: `sum(p * q for p, q in self.items.values())`. `count()`: `sum(q for p, q in self.items.values())`. `remove`: `self.items.pop(item, None)`.",
      ],
      solution: `class Cart:
    def __init__(self):
        self.items = {}

    def add(self, item, price, qty=1):
        if item in self.items:
            self.items[item][1] += qty
        else:
            self.items[item] = [price, qty]

    def total(self):
        return sum(p * q for p, q in self.items.values())

    def count(self):
        return sum(q for p, q in self.items.values())

    def remove(self, item):
        self.items.pop(item, None)


cart = Cart()
cart.add("Milk", 30, 2)
cart.add("Bread", 45)
print(cart.total(), cart.count())
`,
    },
  ],

  quiz: [
    {
      question: "Inside a method, what is `self`?",
      options: ["The class itself", "The object the method was called on", "A keyword you can leave out", "The parent class"],
      answer: 1,
      explanation: "When you call `t1.confirm()`, Python passes `t1` in as `self`.",
    },
    {
      question: "When does `__init__` run?",
      options: ["When the class is defined", "When you create an object, like `Student()`", "When the program ends", "Only if you call it by name"],
      answer: 1,
      explanation: "Creating an object calls `__init__` automatically to set it up.",
    },
    {
      question: "What does this print?",
      code: `class Dog:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return self.name + " says woof"

print(Dog("Moti").speak())`,
      options: ["Moti says woof", "Dog says woof", "self says woof", "An error"],
      answer: 0,
      explanation: "The object's `name` is \"Moti\", and `speak` builds the sentence from it.",
    },
  ],
};

export default lesson;
