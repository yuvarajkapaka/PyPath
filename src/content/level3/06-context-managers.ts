import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "context-managers",
  level: 3,
  title: "Context managers",
  summary: "Set up, run, and always clean up, with the with statement.",
  glyph: "with",
  topic: "Resources",
  minutes: 14,
  depth: "outline",

  visual: VISUALS["context-managers"],
  talk: TALKS["context-managers"],

  idea: {
    text: [
      "A **context manager** sets something up before a block of code and cleans it up afterwards, even if an error happens. You use one with `with`, like `with open(...) as f:`.",
      "You can write your own: a class with `__enter__` and `__exit__`, or a function with `@contextmanager` and one `yield`. Code before the `yield` is the setup; code after it is the clean-up.",
    ],
    example: {
      title: "Borrowing a library book",
      text: ["You check the book out (setup), read it (your block), and must return it (clean-up), even if you didn't finish. A context manager makes sure the returning always happens."],
    },
  },

  example: {
    intro: "A Timer class and a @contextmanager function, both used with `with`.",
    code: `from contextlib import contextmanager
import time

class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self                      # this becomes the "as" value

    def __exit__(self, exc_type, exc, tb):
        self.seconds = time.perf_counter() - self.start
        print(f"Took {self.seconds:.4f} seconds")
        return False                     # don't hide errors

with Timer() as t:
    total = sum(range(100_000))
print("Total:", total)

@contextmanager
def borrowed(book):
    print(f"Checked out: {book}")
    try:
        yield book
    finally:
        print(f"Returned: {book}")

with borrowed("Wings of Fire") as b:
    print("Reading", b)
`,
  },

  keyPoints: [
    "`with x as y:` calls `x.__enter__()` (its return value becomes `y`), runs the block, then always calls `x.__exit__(...)`.",
    "With `@contextmanager`, put the clean-up after `yield` inside `try` / `finally` so it runs even after an error.",
    "Use them for anything that must be undone: closing files, restoring settings, stopping timers, releasing locks.",
  ],
  mistake: {
    title: "Clean-up that an error can skip",
    wrong: `@contextmanager
def borrowed(book):
    print("Checked out")
    yield book
    print("Returned")   # skipped if the block raises!`,
    right: `@contextmanager
def borrowed(book):
    print("Checked out")
    try:
        yield book
    finally:
        print("Returned")`,
    why: "An error inside the `with` block comes out at the `yield`. Without `finally`, the clean-up line never runs.",
  },

  predict: {
    code: `class Door:
    def __enter__(self):
        print("open")
        return self

    def __exit__(self, *args):
        print("close")

with Door():
    print("walk through")
print("done")
`,
    options: ["open\nwalk through\nclose\ndone", "walk through\nopen\nclose\ndone", "open\nclose\nwalk through\ndone", "open\nwalk through\ndone\nclose"],
    answer: 0,
    explanation: "`__enter__` runs first, then the block, then `__exit__` as soon as the block ends, before the next line.",
  },

  exercises: [
    {
      id: "context-1",
      title: "Visitor log",
      difficulty: "easy",
      prompt: [
        "Write a class `Visit(log, name)`. When used with `with`, it should add `f\"{name} in\"` to the `log` list on the way in, and `f\"{name} out\"` on the way out.",
      ],
      starter: `class Visit:
    def __init__(self, log, name):
        self.log = log
        self.name = name

    # Add __enter__ and __exit__


log = []
with Visit(log, "Asha"):
    log.append("reading")
print(log)
`,
      tests: `
_log = []
with Visit(_log, "Asha"):
    _log.append("reading")
assert _log == ["Asha in", "reading", "Asha out"], f"The log should be ['Asha in', 'reading', 'Asha out'], but it is {_log!r}."
_log2 = []
try:
    with Visit(_log2, "Ravi"):
        raise KeyError("oops")
except KeyError:
    pass
assert _log2 == ["Ravi in", "Ravi out"], f"'Ravi out' should be added even after an error. The log is {_log2!r}. (Don't return True from __exit__.)"
`,
      hints: [
        "`def __enter__(self):` appends `f\"{self.name} in\"` and `return self`.",
        "`def __exit__(self, exc_type, exc, tb):` appends `f\"{self.name} out\"`.",
      ],
      solution: `class Visit:
    def __init__(self, log, name):
        self.log = log
        self.name = name

    def __enter__(self):
        self.log.append(f"{self.name} in")
        return self

    def __exit__(self, exc_type, exc, tb):
        self.log.append(f"{self.name} out")


log = []
with Visit(log, "Asha"):
    log.append("reading")
print(log)
`,
    },
    {
      id: "context-2",
      title: "A stopwatch",
      difficulty: "medium",
      prompt: [
        "Write a class `Stopwatch` for use as `with Stopwatch() as sw:`.",
        "`__enter__` notes the start time with `time.perf_counter()` and returns the stopwatch itself. `__exit__` saves the time taken in `self.seconds`.",
      ],
      starter: `import time

class Stopwatch:
    pass


with Stopwatch() as sw:
    sum(range(50_000))
print(f"{sw.seconds:.4f} seconds")
`,
      tests: `
with Stopwatch() as _sw:
    _x = sum(range(10_000))
assert isinstance(_sw, Stopwatch), "__enter__ should return self, so 'as sw' gives you the stopwatch."
assert isinstance(getattr(_sw, "seconds", None), float), "After the block, sw.seconds should be a float (time.perf_counter() - start)."
assert 0 <= _sw.seconds < 2, f"sw.seconds looks wrong: {_sw.seconds!r}."
`,
      hints: [
        "`def __enter__(self): self.start = time.perf_counter(); return self`",
        "`def __exit__(self, *args): self.seconds = time.perf_counter() - self.start`",
      ],
      solution: `import time

class Stopwatch:
    def __enter__(self):
        self.start = time.perf_counter()
        return self

    def __exit__(self, *args):
        self.seconds = time.perf_counter() - self.start


with Stopwatch() as sw:
    sum(range(50_000))
print(f"{sw.seconds:.4f} seconds")
`,
    },
    {
      id: "context-3",
      title: "Temporary setting",
      difficulty: "tricky",
      prompt: [
        "Write `temp_setting(settings, key, value)` with `@contextmanager`. Inside the `with` block, `settings[key]` is `value`. Afterwards, the old value comes back, **even if an error happened**.",
        "If the key wasn't in `settings` before, remove it afterwards.",
      ],
      starter: `from contextlib import contextmanager

@contextmanager
def temp_setting(settings, key, value):
    # Save the old value, set the new one, yield, then restore
    yield


settings = {"theme": "dark"}
with temp_setting(settings, "theme", "light"):
    print("inside:", settings["theme"])
print("after:", settings["theme"])
`,
      tests: `
_s = {"theme": "dark"}
with temp_setting(_s, "theme", "light"):
    _inside = _s["theme"]
assert _inside == "light", f"Inside the block, theme should be 'light', but it was {_inside!r}."
assert _s == {"theme": "dark"}, f"After the block, settings should be back to {{'theme': 'dark'}}, but it is {_s!r}."
try:
    with temp_setting(_s, "theme", "blue"):
        raise RuntimeError("crash")
except RuntimeError:
    pass
assert _s["theme"] == "dark", f"The old value must come back even after an error (use try/finally). theme is {_s['theme']!r}."
with temp_setting(_s, "font", "large"):
    _f = _s.get("font")
assert _f == "large" and "font" not in _s, f"A key that wasn't there before should exist inside and be removed afterwards. settings is {_s!r}."
`,
      hints: [
        "Before `yield`: `had = key in settings`, `old = settings.get(key)`, then `settings[key] = value`.",
        "Wrap `yield` in `try:` and in `finally:` restore: `if had: settings[key] = old` else `del settings[key]`.",
      ],
      solution: `from contextlib import contextmanager

@contextmanager
def temp_setting(settings, key, value):
    had = key in settings
    old = settings.get(key)
    settings[key] = value
    try:
        yield
    finally:
        if had:
            settings[key] = old
        else:
            del settings[key]


settings = {"theme": "dark"}
with temp_setting(settings, "theme", "light"):
    print("inside:", settings["theme"])
print("after:", settings["theme"])
`,
    },
  ],

  quiz: [
    {
      question: "Which method runs when a `with` block ends?",
      options: ["__enter__", "__exit__", "__end__", "__close__"],
      answer: 1,
      explanation: "`__exit__` runs when the block finishes, whether it ended normally or with an error.",
    },
    {
      question: "With `@contextmanager`, where does the clean-up code go?",
      options: ["Before the yield", "After the yield, ideally inside finally", "In a separate function", "Nowhere, Python does it"],
      answer: 1,
      explanation: "The `with` block runs at the `yield`. Code after it, in `finally`, is the clean-up.",
    },
    {
      question: "Does `__exit__` run if the block raises an error?",
      options: ["No", "Yes, always", "Only for ValueError", "Only if you catch the error"],
      answer: 1,
      explanation: "That's the whole point: the clean-up happens no matter how the block ends.",
    },
  ],
};

export default lesson;
