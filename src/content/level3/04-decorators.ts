import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "decorators",
  level: 3,
  title: "Decorators",
  summary: "Wrap a function to add extra behaviour.",
  glyph: "@",
  topic: "Functions",
  minutes: 15,
  depth: "outline",

  visual: VISUALS["decorators"],
  talk: TALKS["decorators"],

  idea: {
    text: [
      "A **decorator** wraps a function to add something extra (logging, timing, checking) without changing the function's own code.",
      "`@my_decorator` above `def f` is shorthand for `f = my_decorator(f)`. The decorator takes a function and returns a new one, usually called `wrapper`, that calls the original.",
    ],
    example: {
      title: "Gift wrapping",
      text: ["The gift inside doesn't change. The wrapping adds paper and a card around it. A decorator adds behaviour *around* your function in the same way."],
    },
  },

  example: {
    intro: "A decorator that announces every call, and one that takes an option.",
    code: `import functools

def announce(func):
    @functools.wraps(func)              # keeps the original name
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}{args}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@announce
def add_gst(price):
    return round(price * 1.18, 2)

add_gst(100)

def times(n):                           # a decorator with an option
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(n):
                func(*args, **kwargs)
        return wrapper
    return decorator

@times(3)
def cheer(team):
    print(f"Go {team}!")

cheer("India")
`,
  },

  keyPoints: [
    "A decorator is a function that takes a function and returns a new one.",
    "The inner `wrapper(*args, **kwargs)` must call the original and **return its result**.",
    "Put `@functools.wraps(func)` on the wrapper so the decorated function keeps its name.",
  ],
  mistake: {
    title: "Losing the return value",
    wrong: `def log(func):
    def wrapper(*args):
        print("calling")
        func(*args)          # the result is thrown away
    return wrapper`,
    right: `def log(func):
    def wrapper(*args):
        print("calling")
        return func(*args)
    return wrapper`,
    why: "If the wrapper doesn't return what the original returned, every decorated function suddenly gives back None.",
  },

  predict: {
    code: `def shout(func):
    def wrapper():
        return func().upper() + "!"
    return wrapper

@shout
def greet():
    return "namaste"

print(greet())
`,
    options: ["NAMASTE!", "namaste", "namaste!", "None"],
    answer: 0,
    explanation: "`greet` is now the wrapper. It calls the original (\"namaste\"), makes it upper-case and adds \"!\".",
  },

  exercises: [
    {
      id: "decorators-1",
      title: "Make it loud",
      difficulty: "easy",
      prompt: [
        "Write a decorator `loud(func)` that makes whatever the function returns **upper-case**.",
        "It should work for functions with any arguments, so use `*args, **kwargs` in the wrapper.",
      ],
      starter: `def loud(func):
    def wrapper(*args, **kwargs):
        # Call func and return its result in upper-case
        pass
    return wrapper

@loud
def order(item):
    return "one " + item + " please"

print(order("chai"))
`,
      tests: `
@loud
def _menu():
    return "chai"
assert _menu() == "CHAI", f"A function returning 'chai' should return 'CHAI' when decorated, but it returned {_menu()!r}."
@loud
def _hi(name, greeting="hi"):
    return f"{greeting} {name}"
assert _hi("asha", greeting="namaste") == "NAMASTE ASHA", f"Arguments must be passed through: expected 'NAMASTE ASHA', got {_hi('asha', greeting='namaste')!r}."
`,
      hints: ["`result = func(*args, **kwargs)`", "`return result.upper()`"],
      solution: `def loud(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs).upper()
    return wrapper

@loud
def order(item):
    return "one " + item + " please"

print(order("chai"))
`,
    },
    {
      id: "decorators-2",
      title: "Count the calls",
      difficulty: "medium",
      prompt: [
        "Write a decorator `count_calls(func)`. The wrapper should keep a `calls` attribute (starting at 0) that goes up by one every time the function is called.",
        "After `f(1)` and `f(2)`, `f.calls` should be `2`. The function must still return its normal result.",
      ],
      starter: `def count_calls(func):
    def wrapper(*args, **kwargs):
        pass
    return wrapper

@count_calls
def double(x):
    return x * 2

double(1)
double(2)
print(double.calls)
`,
      tests: `
@count_calls
def _f(x):
    return x * 2
assert getattr(_f, "calls", None) == 0, "Before any call, f.calls should be 0. Set wrapper.calls = 0 before returning the wrapper."
_f(1)
_f(2)
assert _f.calls == 2, f"After two calls, f.calls should be 2, but it is {_f.calls!r}."
assert _f(3) == 6, f"The decorated function should still return its result: f(3) should be 6, got {_f(3)!r}."
`,
      hints: [
        "Inside the wrapper: `wrapper.calls += 1` then `return func(*args, **kwargs)`.",
        "After defining the wrapper (before `return wrapper`): `wrapper.calls = 0`.",
      ],
      solution: `def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

@count_calls
def double(x):
    return x * 2

double(1)
double(2)
print(double.calls)
`,
    },
    {
      id: "decorators-3",
      title: "Positive numbers only",
      difficulty: "tricky",
      prompt: [
        "Write a decorator `positive_only(func)`. Before calling the function, check every positional argument: if any is 0 or less, raise `ValueError(\"All arguments must be positive\")`.",
        "Use `functools.wraps` so the decorated function keeps its `__name__`.",
      ],
      starter: `import functools

def positive_only(func):
    pass

@positive_only
def area(width, height):
    return width * height

print(area(4, 5))
`,
      tests: `
@positive_only
def area(width, height):
    return width * height
assert area(4, 5) == 20, f"area(4, 5) should still be 20, but it returned {area(4, 5)!r}."
try:
    area(0, 5)
except ValueError as _e:
    assert "positive" in str(_e), f"The error message should be 'All arguments must be positive', but it was {str(_e)!r}."
else:
    assert False, "area(0, 5) should raise ValueError."
try:
    area(3, -2)
except ValueError:
    pass
else:
    assert False, "area(3, -2) should raise ValueError."
assert area.__name__ == "area", f"Use @functools.wraps(func): the name should stay 'area', but it is {area.__name__!r}."
`,
      hints: [
        "Inside: `@functools.wraps(func)` then `def wrapper(*args, **kwargs):`.",
        "`if any(a <= 0 for a in args): raise ValueError(\"All arguments must be positive\")`, then `return func(*args, **kwargs)`. Return `wrapper` at the end.",
      ],
      solution: `import functools

def positive_only(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        if any(a <= 0 for a in args):
            raise ValueError("All arguments must be positive")
        return func(*args, **kwargs)
    return wrapper

@positive_only
def area(width, height):
    return width * height

print(area(4, 5))
`,
    },
  ],

  quiz: [
    {
      question: "`@timer` above `def f():` is the same as…",
      options: ["f = timer(f)", "timer = f(timer)", "f(timer)", "timer.f()"],
      answer: 0,
      explanation: "Python passes the function to the decorator and stores whatever comes back under the same name.",
    },
    {
      question: "Why does a wrapper usually take `*args, **kwargs`?",
      options: ["To run faster", "So it can pass along whatever arguments the original needs", "Python requires it", "To print them"],
      answer: 1,
      explanation: "The wrapper doesn't know the original's parameters, so it accepts anything and passes it all through.",
    },
    {
      question: "What does `functools.wraps(func)` keep?",
      options: ["The function's speed", "The original function's name and docstring", "The arguments", "The return value"],
      answer: 1,
      explanation: "Without it, every decorated function would be called \"wrapper\".",
    },
  ],
};

export default lesson;
