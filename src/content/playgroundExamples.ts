/** Ready-made programs for the Playground. Each one runs cleanly (checked by `npm run verify`), except the one marked `error`. */
export interface PlaygroundExample {
  id: string;
  title: string;
  blurb: string;
  code: string;
  stdin?: string;
  /** This example fails on purpose, to show a friendly error. */
  error?: boolean;
}

export const BLANK_CODE = `# Write any Python here, then press Run (Ctrl + Enter)
print("Hello, PyPath!")
`;

export const EXAMPLES: PlaygroundExample[] = [
  {
    id: "hello",
    title: "Say hello",
    blurb: "input() and f-strings",
    code: `name = input("What's your name? ")
city = input("Which city are you from? ")
print(f"Namaste {name}! {city} is a lovely place.")
`,
    stdin: "Priya\nJaipur",
  },
  {
    id: "times-table",
    title: "Times table",
    blurb: "A for loop with neat columns",
    code: `n = 7
for i in range(1, 11):
    print(f"{n} x {i:>2} = {n * i:>3}")
`,
  },
  {
    id: "bill-split",
    title: "Split the bill",
    blurb: "Maths with variables",
    code: `bill = 1840          # dinner at the dhaba
tip_percent = 10
friends = 4

tip = bill * tip_percent / 100
total = bill + tip
each = total / friends

print(f"Bill:  Rs {bill}")
print(f"Tip:   Rs {tip:.0f}")
print(f"Total: Rs {total:.0f}")
print(f"Each of {friends} pays Rs {each:.2f}")
`,
  },
  {
    id: "guess",
    title: "Guess the number",
    blurb: "while loop + input",
    code: `secret = 42
tries = 0

while True:
    guess = int(input("Guess (1-100): "))
    tries += 1
    if guess < secret:
        print("Too low!")
    elif guess > secret:
        print("Too high!")
    else:
        print(f"Got it in {tries} tries!")
        break
`,
    stdin: "50\n25\n37\n42",
  },
  {
    id: "scorecard",
    title: "Cricket scorecard",
    blurb: "Dictionaries and sorting",
    code: `runs = {"Rohit": 57, "Virat": 82, "Shubman": 9, "Rahul": 41, "Hardik": 33}

print("Top scorers")
best = sorted(runs.items(), key=lambda pair: pair[1], reverse=True)
for name, score in best[:3]:
    print(f"  {name:<8} {score:>3} {'*' * (score // 10)}")

print("Team total:", sum(runs.values()))
`,
  },
  {
    id: "piggy-bank",
    title: "Piggy bank",
    blurb: "A small class",
    code: `class PiggyBank:
    def __init__(self, owner):
        self.owner = owner
        self.coins = []

    def drop(self, coin):
        self.coins.append(coin)
        print(f"Clink! Rs {coin} into {self.owner}'s piggy bank")

    def total(self):
        return sum(self.coins)


bank = PiggyBank("Anu")
for coin in [5, 10, 2, 10]:
    bank.drop(coin)
print("Saved so far: Rs", bank.total())
`,
  },
  {
    id: "fibonacci",
    title: "Fibonacci generator",
    blurb: "yield, one number at a time",
    code: `def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b


for i, n in enumerate(fibonacci()):
    if n > 200:
        break
    print(f"#{i}: {n}")
`,
  },
  {
    id: "timer",
    title: "Timing decorator",
    blurb: "Wrap a function with @",
    code: `import time
from functools import wraps


def timed(func):
    @wraps(func)
    def wrapper(*args):
        start = time.perf_counter()
        result = func(*args)
        ms = (time.perf_counter() - start) * 1000
        print(f"{func.__name__} took {ms:.1f} ms")
        return result
    return wrapper


@timed
def count_primes(limit):
    return sum(1 for n in range(2, limit) if all(n % d for d in range(2, int(n ** 0.5) + 1)))


print(count_primes(20000), "primes below 20,000")
`,
  },
  {
    id: "chai-stall",
    title: "Async chai stall",
    blurb: "asyncio: cook orders together",
    code: `import asyncio


async def make(item, minutes):
    await asyncio.sleep(minutes / 10)   # 1 "minute" = 0.1 s here
    print(f"{item} is ready ({minutes} min)")
    return item


async def main():
    orders = await asyncio.gather(
        make("Masala chai", 3),
        make("Vada pav", 2),
        make("Filter coffee", 4),
    )
    print("All served:", ", ".join(orders))


asyncio.run(main())
`,
  },
  {
    id: "oops",
    title: "Oops! A KeyError",
    blurb: "See a friendly error message",
    code: `prices = {"chai": 15, "samosa": 20}

print("Samosa costs", prices["samosa"])
print("Coffee costs", prices["coffee"])   # coffee isn't on the menu
`,
    error: true,
  },
];
