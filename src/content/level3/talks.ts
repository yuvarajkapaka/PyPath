/** Audio guides for Level 3. See src/content/talk.ts for the format. */
import type { Talk } from "../talk.ts";

const T: Record<string, Talk> = {
  "args-kwargs": [
    "At a dhaba, one person orders a single roti. The next table orders nine dishes. The waiter doesn't need a different notepad for each. The same page takes whatever comes.",
    { say: "Your functions can do that too. Put one star before a parameter, and it collects everything extra into a tuple.", code: "def total(*prices):\n    return sum(prices)\n\nprint(total(40))\nprint(total(40, 120, 60))" },
    "And the special requests? Less spicy, no onion, extra lemon. Those have names. Two stars collect the named extras into a dictionary.",
    {
      ask: "One star, three values. What does this print?",
      code: "def order(*items):\n    print(len(items))\n\norder('roti', 'dal', 'lassi')",
      options: ["1", "3"],
      answer: 1,
      right: "Yes. All three were packed into one tuple, and its length is 3.",
      wrong: "It's 3. The star packs every value into one tuple, and that tuple has three items in it.",
    },
    { say: "The star also works in reverse. When you **call** a function, it unpacks a list, and hands over the items one by one.", code: "def add(a, b, c):\n    return a + b + c\n\nnums = [1, 2, 3]\nprint(add(*nums))" },
    {
      ask: "So what does the star do in this call: `add(*nums)`?",
      options: ["Packs the values into a tuple", "Spreads the list into separate arguments"],
      answer: 1,
      right: "Right. In a definition it gathers, and in a call it spreads.",
      wrong: "In a call, it spreads the list out. It's only in the definition that the star gathers things up.",
    },
    "Gather in the definition, spread in the call. One star for plain values, two stars for named ones. That's the whole secret.",
  ],

  recursion: [
    "You're standing in a very long ticket queue, and you wonder: what number am I? You can't see the front. So you tap the person ahead, and ask: what's your number?",
    "They don't know either. So they tap the next person. And so on, all the way to the front, where someone says: easy, I'm number one.",
    "Now the answers travel back. One. Two. Three. Each person just adds one. That's **recursion**: a function that asks a smaller version of itself.",
    { say: "The person at the front is the **base case**. It's the one who can answer without asking anyone.", code: "def place(people_ahead):\n    if people_ahead == 0:\n        return 1\n    return 1 + place(people_ahead - 1)\n\nprint(place(4))" },
    {
      ask: "What if nobody at the front ever answers? I mean, you forget the base case.",
      options: ["It keeps calling until Python stops it", "It returns 0"],
      answer: 0,
      right: "Right. Around a thousand calls deep, Python says enough, and raises a RecursionError.",
      wrong: "Everyone keeps asking the next person, forever. Around a thousand calls deep, Python steps in with a RecursionError.",
    },
    {
      ask: "Let's trace a small one. What does it print?",
      code: "def total(n):\n    if n == 0:\n        return 0\n    return n + total(n - 1)\n\nprint(total(3))",
      options: ["3", "6", "0"],
      answer: 1,
      right: "Yes! 3, plus 2, plus 1, plus 0.",
      wrong: "It's 6. 3 asks for the total of 2, which asks for 1, which asks for 0. Then they add up: 1, 3, 6.",
    },
    "So when you write one, ask two questions. Who can answer straight away? And does every call get closer to that person?",
  ],

  "iterators-generators": [
    "Walk into a bank and press the button on the token machine. Out comes A 0 0 1. It didn't print five hundred tokens this morning, just in case. It makes the next one only when somebody asks.",
    { say: "That's a **generator**. It looks like a normal function, but it says `yield` instead of `return`.", code: "def tokens():\n    number = 1\n    while True:\n        yield number\n        number += 1\n\nmachine = tokens()\nprint(next(machine))\nprint(next(machine))" },
    "`return` ends a function. `yield` only **pauses** it. It hands you a value, falls asleep right there, and wakes up at the same spot when you ask again.",
    {
      ask: "We ask three times. What's the last number printed?",
      code: "def countdown():\n    yield 3\n    yield 2\n    yield 1\n\nc = countdown()\nnext(c)\nnext(c)\nprint(next(c))",
      options: ["3", "1"],
      answer: 1,
      right: "Yes. Each `next` carries on from where it stopped, so the third one gives 1.",
      wrong: "It's 1. The generator remembers its place. First 3, then 2, and the third time, 1.",
    },
    "Did you see that the token machine has an endless loop inside? With a list, that would fill up your memory. With a generator, it's perfectly safe, because it only ever makes one value at a time.",
    {
      ask: "You need to go through a file with ten million lines. What's kinder to your computer?",
      options: ["Load all the lines into a list", "Use a generator, one line at a time"],
      answer: 1,
      right: "Right. One line in memory instead of ten million.",
      wrong: "A generator. It holds one line at a time, while the list has to hold all ten million.",
    },
    "Make it only when it's needed. That's all a generator is: a patient machine with a good memory.",
  ],

  decorators: [
    "You buy a gift. Before you give it, you wrap it. Nice paper, a ribbon, a little card. The gift inside hasn't changed at all, but now there's something around it.",
    "A **decorator** does that to a function. It adds something before or after, without touching the code inside.",
    {
      say: "The wrapper is a function that does a bit extra, and calls the original in the middle. The at sign is the sticky tape.",
      code: 'def polite(func):\n    def wrapper():\n        print("Good morning!")\n        func()\n    return wrapper\n\n@polite\ndef order():\n    print("One chai please")\n\norder()',
    },
    {
      ask: "What is the line `@polite` really short for?",
      options: ["`order = polite(order)`", "`polite = order()`"],
      answer: 0,
      right: "Exactly. Hand the function in, get the wrapped one back, and keep the same name.",
      wrong: "It means: take order, pass it to polite, and store the wrapped version under the same name.",
    },
    "You'll see this everywhere in real projects. Check that the user is logged in. Measure how long something takes. Remember old answers. One line on top, and it's done.",
    {
      ask: "In our wrapper, what happens if you forget the line that calls the original function?",
      options: ["Only the greeting is printed", "Python calls it anyway"],
      answer: 0,
      right: "Right. Beautiful wrapping paper, and an empty box.",
      wrong: "Only the greeting. If the wrapper never calls the original, it never runs. An empty box in lovely paper.",
    },
    "So whenever you want the same extra thing around many functions, don't copy it. Wrap it.",
  ],

  closures: [
    "A café has a coffee machine with one special button. Someone set it up as: strong, two sugars. They've gone home. But every time you press it, out comes strong coffee with two sugars.",
    "The button **remembers** its setting, even though the person who set it is gone. In Python, that's called a **closure**.",
    {
      say: "Here, `make_multiplier` sets up the button, and hands you the function inside. That inner function keeps its number in a little backpack.",
      code: "def make_multiplier(factor):\n    def multiply(n):\n        return n * factor\n    return multiply\n\ndouble = make_multiplier(2)\nprint(double(10))",
    },
    {
      ask: "Two buttons now, each with its own setting. What does this print?",
      code: "def make_multiplier(factor):\n    def multiply(n):\n        return n * factor\n    return multiply\n\ndouble = make_multiplier(2)\ntriple = make_multiplier(3)\nprint(double(5))",
      options: ["15", "10"],
      answer: 1,
      right: "Yes. Making the second button didn't change the first one. Each has its own backpack.",
      wrong: "It's 10. Each function carries its own backpack. Making triple didn't change the 2 inside double.",
    },
    "Looking into the backpack is easy. If you want to **change** what's in it, you have to say so, with the word `nonlocal`.",
    {
      ask: "You want a function that counts how often it was called, using a remembered `count`. What do you need?",
      options: ["`nonlocal count`", "`return count` and nothing else"],
      answer: 0,
      right: "Right. Without it, Python thinks count is a brand new local name.",
      wrong: "You need `nonlocal count`. Without it, Python treats count as a new local name, and you get an error.",
    },
    "A closure is a function with a backpack. Small idea, and it's what makes decorators work.",
  ],

  "context-managers": [
    "You borrow a library book. You check it out, you read it, and you return it. Even if it's boring. Even if you stop at page ten. The returning must happen.",
    "Programs borrow things too: files, network connections, locks. And they're terrible at returning them, especially when something crashes halfway.",
    {
      say: "The word `with` fixes that. It borrows at the start, and returns at the end, whatever happens in between. You can even write your own.",
      code: 'from contextlib import contextmanager\n\n@contextmanager\ndef borrowed(book):\n    print("Checked out", book)\n    try:\n        yield\n    finally:\n        print("Returned", book)\n\nwith borrowed("Malgudi Days"):\n    print("Reading...")',
    },
    {
      ask: "An error happens while you're reading, inside the `with` block. Does the book still get returned?",
      options: ["Yes, always", "No, the program has crashed"],
      answer: 0,
      right: "Yes. The clean-up runs first, and only then does the error move on.",
      wrong: "It does. The clean-up always runs first, and only then does the error carry on upwards. That's the whole point.",
    },
    "Look at that `yield` in the middle. Everything before it is the checking out. Everything after it is the returning. Your own code runs in the gap.",
    {
      ask: "If you write it as a class instead, which method does the returning?",
      options: ["`__enter__`", "`__exit__`"],
      answer: 1,
      right: "Right. Enter borrows, exit returns. Nicely named, for once.",
      wrong: "It's the exit one. Enter runs at the start of the block, and exit runs when you leave it.",
    },
    "If something must be closed, returned or switched off, don't trust your memory. Use `with`.",
  ],

  "dataclasses-type-hints": [
    "Which is easier to fill in: a blank sheet of paper, or a form with boxes marked name, age and phone? The form, of course. Nobody writes their phone number in the age box.",
    { say: "**Type hints** put labels on your boxes. This one says: give me two decimal numbers, and I'll give you one back.", code: "def area(width: float, height: float) -> float:\n    return width * height\n\nprint(area(3, 4))" },
    "They're labels, not guards. Python won't stop you from putting the wrong thing in. But your editor will notice, and underline it before you even run the code.",
    {
      say: "Now the fun part. Put `@dataclass` on top, list your fields, and Python writes the boring parts of the class for you.",
      code: 'from dataclasses import dataclass\n\n@dataclass\nclass Student:\n    name: str\n    marks: int\n\nprint(Student("Asha", 91))',
    },
    {
      ask: "Two students with exactly the same details. Are they equal?",
      code: 'from dataclasses import dataclass\n\n@dataclass\nclass Student:\n    name: str\n    marks: int\n\nprint(Student("Asha", 91) == Student("Asha", 91))',
      options: ["True", "False"],
      answer: 0,
      right: "Yes. A dataclass compares the contents for you. A plain class would have said False.",
      wrong: "They are. A dataclass compares what's inside. It's a plain class that would say False here.",
    },
    {
      ask: "You say a field is an `int`, but someone passes text. What does Python do when it runs?",
      options: ["It raises an error", "Nothing, it accepts it"],
      answer: 1,
      right: "Right. Hints help people and editors. Python itself doesn't check them.",
      wrong: "Nothing at all. Type hints are for people and tools. Python itself doesn't check them.",
    },
    "Label your boxes, and let Python do the paperwork. Future you will be grateful.",
  ],

  "itertools-functools": [
    "Four batters, and you need an opening pair. How many different pairs are there? You could scribble them on a napkin, and probably miss one.",
    { say: "Or ask `combinations`. It's one of many small helpers in a module called `itertools`.", code: 'from itertools import combinations\n\nbatters = ["Rohit", "Gill", "Virat", "Rahul"]\npairs = list(combinations(batters, 2))\nprint(len(pairs))' },
    "It has a running total, called `accumulate`. Like a scoreboard that shows the score after every ball, and not just at the end.",
    {
      ask: "Keep score. What does it print?",
      code: "from itertools import accumulate\n\nprint(list(accumulate([4, 6, 1])))",
      options: ["[4, 10, 11]", "[11]", "[4, 6, 1]"],
      answer: 0,
      right: "Yes: 4, then 10, then 11. The score after each ball.",
      wrong: "It's 4, 10, 11. Each number is the total so far, like a scoreboard after every ball.",
    },
    {
      say: "Its neighbour `functools` has a gem: `lru_cache`. Put it on top of a slow function, and it remembers every answer it has already worked out.",
      code: "from functools import lru_cache\n\n@lru_cache\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(50))",
    },
    {
      ask: "You call that function twice with 50. What happens the second time?",
      options: ["It calculates everything again", "It just looks up the answer"],
      answer: 1,
      right: "Right. Like a shopkeeper who knows the price by heart, and no longer checks the book.",
      wrong: "It looks it up. The first answer was remembered, so the second call is instant.",
    },
    "Before you write a clever loop, look in these two boxes. Someone clever may have already written it.",
  ],

  asyncio: [
    "Rush hour at the chai stall. The milk is on the stove. Does the chaiwala stand there and stare at it? No. While it heats, the buns go on the grill, and the next order gets taken.",
    "One person, three jobs, and no time wasted on waiting. That's **async** programming. Notice that it's not working faster. It's just not standing around.",
    {
      say: "`async def` makes a job that can be paused. And `await` says: I'm waiting here, so somebody else can have a turn.",
      code: 'import asyncio\n\nasync def make(item, seconds):\n    await asyncio.sleep(seconds)\n    return item + " ready"\n\nasync def main():\n    print(await asyncio.gather(make("chai", 0.2), make("bun", 0.1)))\n\nasyncio.run(main())',
    },
    {
      ask: "Three jobs wait 1, 2 and 3 seconds. With `gather`, they wait together. How long does it all take?",
      options: ["About 6 seconds", "About 3 seconds"],
      answer: 1,
      right: "Yes. The waits overlap, so the longest one decides.",
      wrong: "About 3 seconds. They all wait at the same time, so you only wait as long as the slowest one.",
    },
    "But it only helps with **waiting**: for a download, a database, a reply. If your program is busy calculating, there's no free moment to share. Grinding masala by hand needs both hands.",
    {
      ask: "Which job gets faster with async?",
      options: ["Downloading 50 web pages", "Adding up ten million numbers"],
      answer: 0,
      right: "Right. Nearly all of that time is spent waiting for the internet.",
      wrong: "The downloads, because that's mostly waiting. Adding numbers is pure work, so there's no gap to use.",
    },
    "Start the slow things together, and use the waiting time. That's a good rule for code, and for kitchens.",
  ],

  "big-o": [
    "You're looking for Ravi in a class register. You start at the top, and read every name. With forty students, no problem. With forty thousand, you'll be there till evening.",
    "**Big O** asks one simple question. When the data grows, how much does the work grow?",
    "If the work doesn't change at all, that's `O(1)`. If it grows along with the data, that's `O(n)`. And a loop inside a loop is `O(n²)`, which gets ugly fast.",
    {
      ask: "A loop inside a loop. The data doubles. What happens to the work?",
      options: ["It doubles", "It becomes four times as much"],
      answer: 1,
      right: "Yes. Twice as many rows, and each is twice as long. Two times two.",
      wrong: "Four times. Twice as many rounds outside, and each one does twice as much inside.",
    },
    { say: "Now the best trick of all. Asking a **list** whether something is in there means checking one by one. A **set** jumps straight to the spot, like a numbered locker.", code: 'names = ["Asha", "Ravi", "John"]\nfast = set(names)\nprint("Ravi" in fast)' },
    {
      ask: "You have a million phone numbers, and you must check thousands of calls against them. Where do you keep them?",
      options: ["In a list", "In a set"],
      answer: 1,
      right: "Right. One small change, and minutes become milliseconds.",
      wrong: "In a set. In a list, every single check could walk past a million numbers. The set goes straight there.",
    },
    "You don't need a faster computer. You usually need a better question, and the right place to keep your data.",
  ],

  "project-library": [
    "At the college library, the person at the counter knows everything. Who has which book. Since when. And if you ask for one that's already out, you get a polite, but very firm, no.",
    "You're going to write that person's brain. And everything from this level has a job to do in it.",
    {
      say: "A dataclass describes one book. A dictionary finds any book by its ID in an instant. And your own error says no, politely and firmly.",
      code: 'from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    borrower: str | None = None\n\nbooks = {"B1": Book("Malgudi Days")}\nbooks["B1"].borrower = "Asha"\nprint(books["B1"])',
    },
    {
      ask: "Why keep the books in a dictionary, and not a list?",
      options: ["To find a book by its ID straight away", "Because a list can't hold objects"],
      answer: 0,
      right: "Yes. No searching the shelf. The ID takes you right there.",
      wrong: "For speed. A list can hold books too, but you'd have to search it. A dictionary goes straight to the ID.",
    },
    "Now the rules. You can't borrow what's already out. You can't return what nobody took. For each of these, raise your own error, with a message a human can understand.",
    {
      ask: "Which message would you like to see at the counter?",
      options: ["Error 17", "Malgudi Days is already borrowed by Asha"],
      answer: 1,
      right: "Of course. A good error tells you what happened, and what to do about it.",
      wrong: "Admit it, you'd hate that. A good error tells people what happened: the book is out, and Asha has it.",
    },
    "Take it in three steps: the book, the rules, the overdue list. When it works, take a moment. You've built something with a real design.",
  ],
};

export default T;
