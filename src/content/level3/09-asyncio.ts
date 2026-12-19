import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "asyncio",
  level: 3,
  title: "asyncio",
  summary: "Juggle many waiting tasks at once with async and await.",
  glyph: "async",
  topic: "Concurrency",
  minutes: 16,
  depth: "outline",

  visual: VISUALS["asyncio"],
  talk: TALKS["asyncio"],

  idea: {
    text: [
      "**async** code lets one program juggle many waiting tasks. While one task waits (for a download, a reply, a timer), another can run.",
      "`async def` makes a **coroutine**, `await` waits for something without blocking the others, `asyncio.gather(...)` runs several together, and `asyncio.run(main())` starts everything.",
    ],
    example: {
      title: "The chai stall at rush hour",
      text: ["The chaiwala doesn't stand watching one pot boil. He puts the milk on, toasts bun maska while it heats, and takes the next order. Waiting time is used for other work. That's async."],
    },
  },

  example: {
    intro: "Three items made at the same time. Watch the order they finish in, and the total time.",
    code: `import asyncio
import time

async def make(item, seconds):
    print(f"Start {item}")
    await asyncio.sleep(seconds)        # wait without blocking the others
    print(f"Done {item}")
    return item

async def main():
    start = time.perf_counter()
    results = await asyncio.gather(
        make("chai", 0.3),
        make("bun maska", 0.2),
        make("samosa", 0.1),
    )
    took = time.perf_counter() - start
    print(results)
    print(f"All ready in about {took:.1f}s, not 0.6s")

asyncio.run(main())
`,
  },

  keyPoints: [
    "`async def` makes a coroutine. Calling it doesn't run it: you `await` it or hand it to asyncio.",
    "`await asyncio.sleep(x)` pauses this task and lets others run. `time.sleep(x)` would freeze everything.",
    "`asyncio.gather(a(), b())` runs coroutines together and returns their results in the order you passed them.",
  ],
  mistake: {
    title: "Forgetting await",
    wrong: `async def main():
    asyncio.sleep(1)      # does nothing!
    print("done")`,
    right: `async def main():
    await asyncio.sleep(1)
    print("done")`,
    why: "Calling a coroutine without `await` only creates it, and it never runs. Python may warn \"coroutine was never awaited\".",
  },

  predict: {
    code: `import asyncio

async def say(word, delay):
    await asyncio.sleep(delay)
    print(word)

async def main():
    await asyncio.gather(say("world", 0.2), say("hello", 0.1))

asyncio.run(main())
`,
    options: ["hello\nworld", "world\nhello", "hello world", "world"],
    answer: 0,
    explanation: "Both start together. \"hello\" only waits 0.1 s, so it prints first, even though it was passed second.",
  },

  exercises: [
    {
      id: "asyncio-1",
      title: "Your first coroutine",
      difficulty: "easy",
      prompt: [
        "Write a coroutine `double_later(n)` that waits 0.01 seconds with `await asyncio.sleep(0.01)` and then returns `n * 2`.",
      ],
      starter: `import asyncio

def double_later(n):
    # Make this an async def, wait a little, then return n * 2
    return n * 2

print(asyncio.run(double_later(21)))
`,
      tests: `
import inspect as _inspect
assert _inspect.iscoroutinefunction(double_later), "Use async def double_later(n): to make it a coroutine."
assert asyncio.run(double_later(21)) == 42, "asyncio.run(double_later(21)) should give 42."
assert asyncio.run(double_later(0)) == 0, "asyncio.run(double_later(0)) should give 0."
`,
      hints: ["Change `def` to `async def`.", "Add `await asyncio.sleep(0.01)` before the return."],
      solution: `import asyncio

async def double_later(n):
    await asyncio.sleep(0.01)
    return n * 2

print(asyncio.run(double_later(21)))
`,
    },
    {
      id: "asyncio-2",
      title: "Fetch all prices together",
      difficulty: "medium",
      prompt: [
        "`fetch_price(item)` pretends to ask a server for a price, which takes 0.1 s. Write `async def total(items)` that fetches **all** the prices at the same time with `asyncio.gather` and returns their sum.",
        "Fetching one by one would take 0.1 s per item. Together, it takes about 0.1 s in all.",
      ],
      starter: `import asyncio

PRICES = {"chai": 15, "samosa": 20, "vada pav": 25, "lassi": 40, "dosa": 60}

async def fetch_price(item):
    await asyncio.sleep(0.1)
    return PRICES[item]

async def total(items):
    result = 0
    for item in items:
        result += await fetch_price(item)    # one at a time: slow!
    return result

print(asyncio.run(total(["chai", "samosa"])))
`,
      tests: `
import time as _time
assert asyncio.run(total(["chai", "samosa"])) == 35, "chai (15) + samosa (20) should be 35."
_start = _time.perf_counter()
_sum = asyncio.run(total(list(PRICES)))
_took = _time.perf_counter() - _start
assert _sum == 160, f"All five items add up to 160, but you returned {_sum!r}."
assert _took < 0.35, f"Fetching 5 prices took {_took:.2f} s. With asyncio.gather they should all wait together (about 0.1 s)."
`,
      hints: [
        "Make a list of coroutines: `[fetch_price(item) for item in items]`.",
        "`prices = await asyncio.gather(*coros)` (note the star), then `return sum(prices)`.",
      ],
      solution: `import asyncio

PRICES = {"chai": 15, "samosa": 20, "vada pav": 25, "lassi": 40, "dosa": 60}

async def fetch_price(item):
    await asyncio.sleep(0.1)
    return PRICES[item]

async def total(items):
    prices = await asyncio.gather(*[fetch_price(item) for item in items])
    return sum(prices)

print(asyncio.run(total(["chai", "samosa"])))
`,
    },
    {
      id: "asyncio-3",
      title: "Don't wait forever",
      difficulty: "tricky",
      prompt: [
        "Write `async def with_timeout(coro, seconds)` that waits for `coro`, but gives up after `seconds`.",
        "Return the coroutine's result if it finishes in time; otherwise return `\"Too slow\"`. Use `asyncio.wait_for` and catch `TimeoutError`.",
      ],
      starter: `import asyncio

async def with_timeout(coro, seconds):
    pass

async def slow_reply():
    await asyncio.sleep(1)
    return "finally!"

print(asyncio.run(with_timeout(slow_reply(), 0.1)))
`,
      tests: `
_r = asyncio.run(with_timeout(asyncio.sleep(0.01, result="ok"), 0.5))
assert _r == "ok", f"A quick task should return its result 'ok', but you returned {_r!r}."
_r = asyncio.run(with_timeout(asyncio.sleep(1, result="late"), 0.05))
assert _r == "Too slow", f"A task slower than the timeout should give 'Too slow', but you returned {_r!r}."
`,
      hints: [
        "`return await asyncio.wait_for(coro, seconds)` inside `try:`.",
        "`except TimeoutError: return \"Too slow\"`",
      ],
      solution: `import asyncio

async def with_timeout(coro, seconds):
    try:
        return await asyncio.wait_for(coro, seconds)
    except TimeoutError:
        return "Too slow"

async def slow_reply():
    await asyncio.sleep(1)
    return "finally!"

print(asyncio.run(with_timeout(slow_reply(), 0.1)))
`,
    },
  ],

  quiz: [
    {
      question: "What does `await` do?",
      options: ["Stops the whole program", "Pauses this coroutine until the result is ready, letting others run", "Starts a new thread", "Runs the code twice"],
      answer: 1,
      explanation: "Only the current coroutine waits. The event loop uses that time to run others.",
    },
    {
      question: "Which line is right inside an `async def`?",
      options: ["time.sleep(1)", "await asyncio.sleep(1)", "asyncio.sleep(1)", "sleep(1)"],
      answer: 1,
      explanation: "`time.sleep` blocks everything, and `asyncio.sleep(1)` without `await` does nothing at all.",
    },
    {
      question: "In what order does `gather(a(), b())` return results?",
      options: ["The order they finish", "The order you passed them", "Random order", "Alphabetical order"],
      answer: 1,
      explanation: "Whatever order they finish in, `gather` lines the results up with the coroutines you gave it.",
    },
  ],
};

export default lesson;
