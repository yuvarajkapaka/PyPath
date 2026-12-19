/** Audio guides for Level 2. See src/content/talk.ts for the format. */
import type { Talk } from "../talk.ts";

const T: Record<string, Talk> = {
  scope: [
    "In a housing society, a note on your own front door is for your flat. A notice on the main board is for everyone. Same building, but very different readers.",
    "Names in Python work like that. A name made inside a function lives only there. It's **local**. A name made outside every function is **global**, and anyone can read it.",
    {
      say: "Here, `guard` is a note on the function's own door. When the function finishes, the note is torn up.",
      code: 'society = "Green Park"\n\ndef welcome():\n    guard = "Ramesh"\n    print(guard, "at", society)\n\nwelcome()',
    },
    {
      ask: "Now think carefully. The function sets x to 99. What does the last line print?",
      code: "x = 5\n\ndef change():\n    x = 99\n\nchange()\nprint(x)",
      options: ["99", "5"],
      answer: 1,
      right: "Yes, still 5. The function made its **own** x, used it, and threw it away.",
      wrong: "It's 5. Setting x inside the function makes a new, local x. The one outside was never touched.",
    },
    "When Python needs a name, it searches from the inside out: this function first, then any function around it, then the whole file, then Python's own built-in names.",
    {
      ask: "You want a function to give a new value back to your program. What's the cleanest way?",
      options: ["Use `return`", "Change a `global` variable"],
      answer: 0,
      right: "Right. Hand it back. No surprises for anyone else.",
      wrong: "Returning it is cleaner. If every function scribbles on the main board, nobody knows who changed what.",
    },
    "So keep your notes on your own door, and hand results back with `return`.",
  ],

  comprehensions: [
    "A teacher wants to give five grace marks to everyone. Does she say: take Asha's marks, add five, write it down, now take Ravi's? No. She says: everybody gets five more.",
    "A **comprehension** lets you talk to Python that way. One line, for the whole list.",
    { say: "Read it out loud. Give me m plus 5, for each m in marks. It's almost plain English.", code: "marks = [40, 55, 62]\nprint([m + 5 for m in marks])" },
    { say: "You can add a filter at the end. Give me m, for each m in marks, **if** it's at least 50. Anyone who fails the test is quietly left out.", code: "marks = [40, 55, 62]\nprint([m for m in marks if m >= 50])" },
    {
      ask: "Both together now. What comes out?",
      code: "print([n * 2 for n in [1, 2, 3, 4] if n > 2])",
      options: ["[6, 8]", "[2, 4, 6, 8]", "[3, 4]"],
      answer: 0,
      right: "Yes. Only 3 and 4 pass the test, and then each one is doubled.",
      wrong: "It's 6 and 8. First the filter: only 3 and 4 are bigger than 2. Then each one is doubled.",
    },
    "One honest warning. If you have to read the line three times to understand it, a normal loop is better. Short is nice. Clear is nicer.",
    {
      ask: "Swap the square brackets for curly ones, and write a key, a colon and a value. What do you build?",
      options: ["A dictionary", "A tuple"],
      answer: 0,
      right: "Exactly. Same idea, different container.",
      wrong: "A dictionary: curly brackets with a key and a value for each item. Same idea, different container.",
    },
    "What to keep, where it comes from, and which ones to let in. That's a comprehension.",
  ],

  "error-handling": [
    "You type the wrong PIN at an ATM. Does the machine catch fire and shut down? No. It says: incorrect PIN, please try again. Calm. Professional.",
    "Your programs, so far, catch fire. One bad value and everything stops. Let's teach them to stay calm, with `try` and `except`.",
    {
      say: "Put the risky line under `try`. If it goes wrong, Python jumps straight to `except`, and the program carries on.",
      code: 'try:\n    share = 900 / 0\nexcept ZeroDivisionError:\n    print("Need at least one person")\nprint("Still running")',
    },
    {
      ask: "The second line fails here. What gets printed?",
      code: 'try:\n    n = int("abc")\n    print("Got it")\nexcept ValueError:\n    print("Not a number")',
      options: ["Got it, then Not a number", "Not a number"],
      answer: 1,
      right: "Right. The moment something fails, Python leaves the `try` block. It never reaches the print below.",
      wrong: "Only: Not a number. As soon as a line fails, Python leaves the `try` block and skips whatever was left in it.",
    },
    "Two more helpers. `else` runs only when nothing went wrong. And `finally` runs no matter what, like switching off the lights when you leave.",
    {
      ask: "Why not write a bare `except` that catches everything?",
      options: ["It would hide your own bugs", "It makes the program slower"],
      answer: 0,
      right: "Yes. It would swallow even a misspelt name, and you'd wonder for hours why nothing works.",
      wrong: "Because it hides your own bugs. Even a misspelt name gets swallowed silently. Catch only the error you expect.",
    },
    "Expect the mistake, explain it kindly, carry on. That's the difference between a script and an app people trust.",
  ],

  "lambda-map-filter": [
    "Look at a cricket scorecard. You want the batters ranked. By name? No, by **runs**. You look at each player, but you compare only one thing about them.",
    {
      say: "That's what `key` does for `sorted`. You give it a tiny function that says: look at this part.",
      code: 'batters = [("Virat", 82), ("Rohit", 45), ("Gill", 103)]\nbest = sorted(batters, key=lambda b: b[1], reverse=True)\nprint(best[0])',
    },
    "And that tiny function is a **lambda**. A function with no name, written on one line, used once. Like a paper cup: no need to wash it and put it on the shelf.",
    {
      say: "It has two friends. `map` does something to every item. `filter` keeps only the items that pass a test.",
      code: "runs = [82, 45, 103]\nprint(list(map(lambda r: r + 1, runs)))\nprint(list(filter(lambda r: r >= 50, runs)))",
    },
    {
      ask: "Sort these words by their length. Which one comes first?",
      code: 'words = ["banana", "fig", "mango"]\nprint(sorted(words, key=len)[0])',
      options: ["banana", "fig", "mango"],
      answer: 1,
      right: "Yes, fig. Three letters. The key was the length, so the alphabet didn't matter.",
      wrong: "It's fig. We're sorting by length, not by the alphabet, and fig has only three letters.",
    },
    {
      ask: "You have ten numbers and use `filter` with a test. How many can come out?",
      options: ["Always ten", "Ten or fewer"],
      answer: 1,
      right: "Right. `filter` can only let items through or drop them. It's `map` that always gives you the same number back.",
      wrong: "Ten or fewer, because it drops the ones that fail. `map` is the one that always gives back the same number.",
    },
    "When a lambda gets long, give it a name with `def`. Paper cups are for small drinks.",
  ],

  modules: [
    "You want chutney. Do you first build a mixer? Of course not. You open the cupboard, take out the one you have, and press the button.",
    { say: "Python comes with a whole cupboard of ready-made tools, called **modules**. `import` takes one out. Then use a dot to reach the tool you need.", code: "import math\nprint(math.sqrt(16))" },
    "There's `random` for dice and surprises, `datetime` for calendars, `statistics` for averages, and dozens more. All written, tested, and free.",
    { say: "If you want only one tool, take just that one with `from`. Then you don't need the dot.", code: "from math import sqrt\nprint(sqrt(25))" },
    {
      ask: "We wrote `import math`, and nothing else. How do we use pi?",
      options: ["`pi`", "`math.pi`"],
      answer: 1,
      right: "Right. You brought in the toolbox, so you reach into it with a dot.",
      wrong: "It's `math.pi`. You brought in the whole toolbox, so you have to say which box the tool is in.",
    },
    "Here's a classic trap. You save your own file as random dot py, to play with random numbers. Now Python imports **your** file instead of the real one, and nothing works.",
    {
      ask: "So which file name is safe?",
      options: ["`random.py`", "`my_dice_game.py`"],
      answer: 1,
      right: "Yes. Never name your file after a module you want to use.",
      wrong: "The dice game one. A file called random dot py would hide Python's own random module.",
    },
    "Before you build something, check the cupboard. There's a good chance the mixer is already there.",
  ],

  "file-handling": [
    "Every program you've written so far has a terrible memory. It stops, and everything is forgotten. Let's give it a diary.",
    {
      say: "You open a file with a name and a **mode**. And always with `with`, because it closes the diary for you, even if something goes wrong halfway.",
      code: 'with open("diary.txt", "w") as f:\n    f.write("Day 1")\n\nwith open("diary.txt") as f:\n    print(f.read())',
    },
    "Now the mode matters a lot. `w` is for write, and it has a nasty habit: it tears out every old page before it starts. `a` is for append. It adds to the end.",
    {
      ask: "We open the file twice in write mode. What's in the diary at the end?",
      code: 'with open("d.txt", "w") as f:\n    f.write("Monday")\nwith open("d.txt", "w") as f:\n    f.write("Tuesday")\nwith open("d.txt") as f:\n    print(f.read())',
      options: ["Tuesday", "MondayTuesday"],
      answer: 0,
      right: "Yes. The second write mode tore out Monday. People have lost real data this way.",
      wrong: "Only Tuesday. Opening in write mode wipes the file first. To keep Monday, you'd use append.",
    },
    "When you read a file line by line, each line brings along an invisible passenger: the line break at its end. `strip` sends it home.",
    {
      ask: "Your app should add one expense to a file and keep the old ones. Which mode?",
      options: ["`w` for write", "`a` for append", "`r` for read"],
      answer: 1,
      right: "Right. Append adds a new entry after everything that's already there.",
      wrong: "Append. Write mode would wipe last month's expenses, and read mode can't write at all.",
    },
    "Open it with `with`, choose the mode with care, and your program finally remembers.",
  ],

  "classes-objects": [
    "Picture a pile of blank railway forms. Every form has the same boxes: name, train, fare. But a blank form can't get you on a train. You have to fill one in.",
    "The blank form is a **class**. Each filled-in form is an **object**. One design, and as many tickets as you like.",
    {
      say: "`__init__` is the moment you fill in the form. And `self` simply means: **this** form, the one in my hand.",
      code: 'class Ticket:\n    def __init__(self, name, fare):\n        self.name = name\n        self.fare = fare\n\nt = Ticket("Asha", 1450)\nprint(t.name)',
    },
    {
      ask: "Two tickets. We change one of them. What does this print?",
      code: "class Ticket:\n    def __init__(self, fare):\n        self.fare = fare\n\na = Ticket(100)\nb = Ticket(100)\na.fare = 500\nprint(b.fare)",
      options: ["500", "100"],
      answer: 1,
      right: "Yes. Two separate forms. Writing on one doesn't change the other.",
      wrong: "Still 100. Each object has its own data, so writing on one form doesn't change the other.",
    },
    "A class can also have actions, called **methods**. They're functions that live inside the class, and they always take `self` first, so they know which form they're working on.",
    {
      ask: "You write `t.confirm()` with empty brackets. What does the method get as `self`?",
      options: ["The ticket `t`", "Nothing"],
      answer: 0,
      right: "Exactly. Python quietly passes the object in for you.",
      wrong: "It gets `t`. Python quietly passes the object before the dot as `self`. You never type it yourself.",
    },
    "Design the form once, then fill in as many as you need. That's object-oriented programming, minus the scary name.",
  ],

  inheritance: [
    "At a toll plaza, cars, buses and trucks roll up. They all have number plates and wheels. The only thing that differs is what they pay.",
    "Would you describe a bus from scratch? No. You'd say: a bus is a vehicle, but the toll is different. In Python, that sentence is **inheritance**.",
    {
      say: "Bus gets everything Vehicle has, for free. We only write the part that's different.",
      code: 'class Vehicle:\n    def move(self):\n        return "rolling"\n    def toll(self):\n        return 100\n\nclass Bus(Vehicle):\n    def toll(self):\n        return 250\n\nb = Bus()\nprint(b.move(), b.toll())',
    },
    {
      ask: "Both classes have a `toll` now. When you ask a bus, which one answers?",
      options: ["The one in Bus", "The one in Vehicle"],
      answer: 0,
      right: "Right. Python looks in the object's own class first, and only then asks the parent.",
      wrong: "The one in Bus. Python looks in the object's own class first. It goes to the parent only if there's nothing there.",
    },
    "Here's the lovely part. The toll booth doesn't check what kind of vehicle it is. It just says: what's your toll? And each one knows its own answer. That's **polymorphism**. Long word, simple idea.",
    {
      ask: "Your child class has its own `__init__`. How do you keep the parent's setup as well?",
      options: ["Call `super().__init__()`", "It always happens by itself"],
      answer: 0,
      right: "Yes. `super` means: let my parent do their part first.",
      wrong: "You call the parent's version through `super`. If you write your own setup, it replaces the parent's, unless you ask for both.",
    },
    "Share what's the same, and rewrite only what's different.",
  ],

  "dunder-methods": [
    "A universal remote works with any TV that understands volume up. The remote doesn't know your TV. It just sends a standard signal, and the TV decides what to do.",
    "Python has standard signals too. When you write `len(cart)`, Python sends a signal to your object: tell me your length. The signal has a funny name, `__len__`.",
    {
      say: "Double underscore on each side, so people say **dunder**. Add one to your class, and Python's own tools start working with your objects.",
      code: 'class Cart:\n    def __init__(self, items):\n        self.items = items\n    def __len__(self):\n        return len(self.items)\n\nprint(len(Cart(["pen", "book"])))',
    },
    {
      ask: "You print an object and get an ugly line with a memory address. Which method fixes that?",
      options: ["`__str__`", "`__len__`", "`__add__`"],
      answer: 0,
      right: "Yes. It returns the text that print will show.",
      wrong: "It's `__str__`. Print asks the object for some text, and that's the method that answers.",
    },
    "Even plus is a signal. Write `a + b`, and Python secretly calls a's own `__add__`. So you can decide what adding means for your objects. Two wallets? Add the money.",
    {
      ask: "You've written `__eq__` for your class. How do you normally use it?",
      options: ["Write `a == b`", "Write `a.__eq__(b)`"],
      answer: 0,
      right: "Right. You write the nice version, and Python sends the signal.",
      wrong: "Just write `a == b`. You define dunder methods, but Python is the one who calls them.",
    },
    "So dunder methods aren't magic. They're how your objects learn to speak Python's language.",
  ],

  "formatting-regex": [
    "A message arrives. Dear customer, your OTP is 4 8 2 9 1 3, valid for ten minutes. And your phone instantly offers to fill it in. How did it know which part was the code?",
    "It looked for a **pattern**: six digits in a row. Not a particular number, just a shape. That's a regular expression, or **regex**.",
    { say: "Backslash d means any digit, and the 6 in curly brackets means exactly six of them.", code: 'import re\nsms = "Your OTP is 482913, valid for 10 minutes"\nprint(re.findall(r"\\d{6}", sms))' },
    {
      ask: "A plus sign means one or more. How many matches will this find?",
      code: 'import re\ntext = "Seat 12, coach 7, fare 450"\nprint(len(re.findall(r"\\d+", text)))',
      options: ["3", "6", "1"],
      answer: 0,
      right: "Yes, 3. Each run of digits counts as one match: 12, 7 and 450.",
      wrong: "It's 3. The plus groups digits that sit together, so 12 is one match, then 7, then 450.",
    },
    {
      say: "The other half of this lesson is about looking tidy. In an f-string, put a colon after the value, and say how you'd like it. Dot 2 f means two decimals.",
      code: 'price = 1234.5\nprint(f"{price:.2f}")\nprint(f"{price:,.2f}")',
    },
    {
      ask: "What does this print?",
      code: 'print(f"{3.14159:.2f}")',
      options: ["3.14159", "3.14", "3"],
      answer: 1,
      right: "Right. Two decimals, neatly rounded.",
      wrong: "It's 3.14. Dot 2 f asks for exactly two digits after the point.",
    },
    "A pattern to find things, and a format to show them well. You'll use both far more often than you think.",
  ],

  "project-expense-tracker": [
    "Many small shops still keep a khata. A thick notebook, with every sale and every purchase written down by hand. At month end, someone sits down with a calculator and a strong cup of tea.",
    "You're going to build that notebook. Except yours does its own adding up, and never spills tea on itself.",
    {
      say: "It's three small jobs. Save one expense to a file. Read them all back. Then add them up by category.",
      code: 'rows = [("food", 250), ("bus", 60), ("food", 180)]\ntotals = {}\nfor category, amount in rows:\n    totals[category] = totals.get(category, 0) + amount\nprint(totals)',
    },
    {
      ask: "When you save a new expense, the old ones must stay. How do you open the file?",
      options: ["In append mode", "In write mode"],
      answer: 0,
      right: "Yes. Add a line at the end, and leave the rest of the notebook alone.",
      wrong: "Append mode. Write mode would tear out every old page, and your khata would only ever know about today.",
    },
    "Now think like a careful shopkeeper. Someone will type nonsense. A line will be half empty. And the very first time, the file won't even exist.",
    {
      ask: "One line in the file is broken. What should your program do?",
      options: ["Crash, so you notice", "Skip that line and keep going"],
      answer: 1,
      right: "Right. Catch the error for that one line, and the rest of the month is safe.",
      wrong: "Skip it. One smudged line shouldn't cost you the whole notebook. A small `try` around each line does it.",
    },
    "Build the saving first, and test it. Then the loading, then the report. At the end you'll have something you could really use this month.",
  ],
};

export default T;
