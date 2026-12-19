import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "inheritance",
  level: 2,
  title: "Inheritance & polymorphism",
  summary: "Build new classes on top of old ones.",
  glyph: "super()",
  topic: "OOP",
  minutes: 15,
  depth: "outline",

  visual: VISUALS["inheritance"],
  talk: TALKS["inheritance"],

  idea: {
    text: [
      "**Inheritance** lets a new class reuse an existing one. `class Bus(Vehicle):` gets everything a Vehicle has, and can add or change things. `super().__init__(...)` runs the parent's setup.",
      "**Polymorphism** means different classes can have methods with the same name. Your code calls `v.toll()` without caring which kind of vehicle `v` is.",
    ],
    example: {
      title: "The toll plaza",
      text: ["Cars, buses and trucks are all vehicles with a number plate. Each pays a different toll. The booth just asks every vehicle \"what's your toll?\" and gets the right answer."],
    },
  },

  example: {
    intro: "One parent class, two children that change `toll`, and one loop that treats them all the same.",
    code: `class Vehicle:
    def __init__(self, number):
        self.number = number

    def toll(self):
        return 100

    def describe(self):
        return f"{self.number} pays Rs {self.toll()}"

class Bus(Vehicle):
    def toll(self):                  # overrides the parent's toll
        return 250

class Truck(Vehicle):
    def __init__(self, number, axles):
        super().__init__(number)     # let Vehicle store the number
        self.axles = axles

    def toll(self):
        return 150 * self.axles

for v in [Vehicle("KA01 1234"), Bus("MH12 9876"), Truck("TN09 5555", 3)]:
    print(v.describe())
`,
  },

  keyPoints: [
    "`class Child(Parent):` inherits every attribute and method of Parent.",
    "Write a method with the same name to **override** it. Call `super().method()` to use the parent's version too.",
    "`isinstance(obj, Parent)` is True for children too: a Bus *is* a Vehicle.",
  ],
  mistake: {
    title: "Forgetting super().__init__()",
    wrong: `class Truck(Vehicle):
    def __init__(self, number, axles):
        self.axles = axles

Truck("TN09", 3).describe()
# AttributeError: no attribute 'number'`,
    right: `class Truck(Vehicle):
    def __init__(self, number, axles):
        super().__init__(number)
        self.axles = axles`,
    why: "Writing your own `__init__` replaces the parent's. Call `super().__init__(...)` so the parent can set up its part.",
  },

  predict: {
    code: `class Animal:
    def sound(self):
        return "..."

    def speak(self):
        return "I say " + self.sound()

class Cat(Animal):
    def sound(self):
        return "meow"

print(Cat().speak())
`,
    options: ["I say meow", "I say ...", "meow", "An error"],
    answer: 0,
    explanation: "`speak` comes from Animal, but `self` is a Cat, so `self.sound()` uses Cat's version.",
  },

  exercises: [
    {
      id: "inheritance-1",
      title: "Manager's salary",
      difficulty: "easy",
      prompt: [
        "`Employee` is done. Write `class Manager(Employee)` whose `salary()` returns the base pay **plus a 20000 bonus**.",
      ],
      starter: `class Employee:
    def __init__(self, name, base):
        self.name = name
        self.base = base

    def salary(self):
        return self.base


# Write the Manager class here


print(Manager("Kavya", 80000).salary())
`,
      tests: `
_m = Manager("Kavya", 80000)
assert isinstance(_m, Employee), "Manager should inherit from Employee: class Manager(Employee):"
assert _m.salary() == 100000, f"80000 + 20000 = 100000, but Manager.salary() returned {_m.salary()!r}."
assert Employee("Ravi", 50000).salary() == 50000, "Don't change Employee: an Employee's salary is still just the base."
assert _m.name == "Kavya", "Manager should still store the name (it gets __init__ from Employee)."
`,
      hints: [
        "`class Manager(Employee):` with one method, `def salary(self):`.",
        "`return self.base + 20000` (or `return super().salary() + 20000`).",
      ],
      solution: `class Employee:
    def __init__(self, name, base):
        self.name = name
        self.base = base

    def salary(self):
        return self.base


class Manager(Employee):
    def salary(self):
        return super().salary() + 20000


print(Manager("Kavya", 80000).salary())
`,
    },
    {
      id: "inheritance-2",
      title: "Shapes with super()",
      difficulty: "medium",
      prompt: [
        "`Shape` stores a `name`. Write two children:",
        "`Rectangle(width, height)`: calls `super().__init__(\"rectangle\")` and has `area()` = width × height.",
        "`Circle(radius)`: calls `super().__init__(\"circle\")` and has `area()` = 3.14 × radius × radius.",
      ],
      starter: `class Shape:
    def __init__(self, name):
        self.name = name

    def area(self):
        return 0


# Write Rectangle and Circle here


for s in [Rectangle(4, 5), Circle(10)]:
    print(s.name, s.area())
`,
      tests: `
_r = Rectangle(4, 5)
_c = Circle(10)
assert isinstance(_r, Shape) and isinstance(_c, Shape), "Both classes should inherit from Shape."
assert getattr(_r, "name", None) == "rectangle", f"Rectangle's name should be 'rectangle' (set via super().__init__), but it is {getattr(_r, 'name', None)!r}."
assert getattr(_c, "name", None) == "circle", f"Circle's name should be 'circle', but it is {getattr(_c, 'name', None)!r}."
assert _r.area() == 20, f"Rectangle(4, 5).area() should be 20, but it returned {_r.area()!r}."
assert abs(_c.area() - 314.0) < 1e-9, f"Circle(10).area() should be 314.0, but it returned {_c.area()!r}."
`,
      hints: [
        "`class Rectangle(Shape):` with `def __init__(self, width, height):` that starts with `super().__init__(\"rectangle\")`.",
        "Then store `self.width` and `self.height`, and add `def area(self): return self.width * self.height`. Circle is the same pattern.",
      ],
      solution: `class Shape:
    def __init__(self, name):
        self.name = name

    def area(self):
        return 0


class Rectangle(Shape):
    def __init__(self, width, height):
        super().__init__("rectangle")
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height


class Circle(Shape):
    def __init__(self, radius):
        super().__init__("circle")
        self.radius = radius

    def area(self):
        return 3.14 * self.radius * self.radius


for s in [Rectangle(4, 5), Circle(10)]:
    print(s.name, s.area())
`,
    },
    {
      id: "inheritance-3",
      title: "Payment fees",
      difficulty: "tricky",
      prompt: [
        "Every payment method has a `fee(amount)`. Write three children of `Payment`:",
        "`UPI`: no fee. `Card`: 2% of the amount. `Wallet`: Rs 5 if the amount is below 500, otherwise free.",
        "Then write `total_with_fees(payments)`, where `payments` is a list of `(method, amount)` tuples. Return the total of every amount **plus** its fee.",
      ],
      starter: `class Payment:
    def fee(self, amount):
        return 0


# Write UPI, Card and Wallet here


def total_with_fees(payments):
    pass


print(total_with_fees([(UPI(), 1000), (Card(), 500), (Wallet(), 200)]))
`,
      tests: `
for _cls in ("UPI", "Card", "Wallet"):
    assert _cls in globals() and issubclass(globals()[_cls], Payment), f"Write a class {_cls}(Payment)."
assert UPI().fee(1000) == 0, f"UPI should have no fee, but fee(1000) returned {UPI().fee(1000)!r}."
assert Card().fee(500) == 10, f"Card's fee on 500 is 2% = 10, but it returned {Card().fee(500)!r}."
assert Wallet().fee(200) == 5 and Wallet().fee(500) == 0, f"Wallet: Rs 5 below 500, free from 500. Got fee(200)={Wallet().fee(200)!r}, fee(500)={Wallet().fee(500)!r}."
_t = total_with_fees([(UPI(), 1000), (Card(), 500), (Wallet(), 200)])
assert _t == 1715, f"1000 + (500 + 10) + (200 + 5) = 1715, but total_with_fees returned {_t!r}."
`,
      hints: [
        "Each child only needs `def fee(self, amount):`. Card returns `amount * 2 / 100`; Wallet returns `5 if amount < 500 else 0`.",
        "In `total_with_fees`: `return sum(amount + method.fee(amount) for method, amount in payments)`.",
      ],
      solution: `class Payment:
    def fee(self, amount):
        return 0


class UPI(Payment):
    def fee(self, amount):
        return 0


class Card(Payment):
    def fee(self, amount):
        return amount * 2 / 100


class Wallet(Payment):
    def fee(self, amount):
        return 5 if amount < 500 else 0


def total_with_fees(payments):
    return sum(amount + method.fee(amount) for method, amount in payments)


print(total_with_fees([(UPI(), 1000), (Card(), 500), (Wallet(), 200)]))
`,
    },
  ],

  quiz: [
    {
      question: "What does `class B(A):` mean?",
      options: ["A inherits from B", "B inherits from A", "A and B are the same class", "B copies A once, then they're unrelated"],
      answer: 1,
      explanation: "The class in brackets is the parent. B gets everything A has.",
    },
    {
      question: "What does `super().__init__(name)` do?",
      options: ["Creates a separate parent object", "Runs the parent class's `__init__` for this object", "Deletes the parent", "Calls __init__ twice"],
      answer: 1,
      explanation: "It lets the parent set up its part (like `self.name`) on the same object.",
    },
    {
      question: "What does this print?",
      code: `class A:
    def hi(self):
        return "A"

class B(A):
    pass

print(B().hi(), isinstance(B(), A))`,
      options: ["A True", "B True", "A False", "An error"],
      answer: 0,
      explanation: "B has no `hi` of its own, so it uses A's. And every B is also an A.",
    },
  ],
};

export default lesson;
