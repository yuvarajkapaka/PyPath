/** What Mithu and Bindu say in the Level 2 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../chat.ts";

const C: Chats = {
  scope: [
    ["Picture a housing society. `society` and `visitors` are written on the board at the gate. This is the `global` box.", "B: So everyone can read it?", "Every function can, yes."],
    ["When we call `welcome`, a small box opens inside. `flat` and `guard` live in there.", "B: Like things kept inside one flat.", "Exactly. Nobody outside can see them."],
    ["Inside, the code asks for `society`. Python checks `Local` first. Not there. So it steps outward to `Global`, and finds it.", "B?: And if it's nowhere? [A NameError | It prints None | It makes one]", "The last stop is `Built-in`, where print and len live. After that, you get a NameError."],
    ["The call is over, and its box is gone. `guard` went with it.", "B?: So printing it out here fails? [Yes | No]", "Yes: NameError. That name doesn't exist any more."],
    ["Normally, assigning inside a function makes a new local name. But `global visitors` says: use the one outside.", "B: So the real `visitors` changed.", "Yes. Use this rarely, though. Returning a value is usually cleaner."],
  ],
  comprehensions: [
    ["We want only the pass marks. A comprehension walks along the list, one at a time. First `m` is `72`.", "B: Is that 40 or more? Yes!", "So it goes into the result."],
    ["Next, `m` is `45`.", "B: That passes as well. Keep it!"],
    ["Now `m` is `30`.", "B: Oh. That's below 40.", "So it's skipped. It never reaches the new list."],
    ["Done. Now read the code in three pieces. First `what` to keep. Then `each item`. Then the `filter`.", "B?: So it's a loop and an if, squeezed into one line? [Yes | No]", "Exactly that. The original list is untouched."],
    ["Change the brackets to curly ones, with a colon, and you build a dictionary.", "`'Asha'` has `4` letters, and `'Meenakshi'` has `9`.", "B: Every name with its length, in one line!"],
  ],
  "error-handling": [
    ["We're splitting a bill between zero people. The risky line goes inside `try`.", "B: 900 divided by zero? Nobody can do that!", "Python can't either. It raises a ZeroDivisionError."],
    ["But we were ready. Python jumps to `except ZeroDivisionError` and runs that instead.", "B: So no crash, just a friendly message.", "And `else` is `skipped`, because that one is only for when all goes well."],
    ["Then comes `finally`. It `always runs`, error or no error.", "B: Like washing up after cooking. Even if the food burns!", "Perfect. Use it for cleaning up."],
    ["Now three people. Nothing goes wrong, so `except ZeroDivisionError` is skipped.", "B: So it's `try`, then `else`, then `finally`?", "Yes, and each person pays `300.0`."],
    ["You can raise errors yourself. This function was asked for 800, but there's only 500.", "B?: So it complains to whoever called it? [Yes | No]", "Right. The error travels up, and @{s/i:1}the `try` down here catches it."],
  ],
  "lambda-map-filter": [
    ["A lambda is a tiny function with no name. In goes a pair: `('Virat', 82)`. Out comes the second part, `82`.", "B?: Why no name? [It's used once, right there | Names aren't allowed]", "Because we use it once, right where we need it."],
    ["`map` runs that little function on every item. `Rohit 45` becomes `45`, `Virat 82` becomes `82`, and so on.", "B: Four in, four out."],
    ["`filter` is pickier. It asks a yes or no question, and keeps only the yes answers.", "B: So `Gill 12` is out, and `Virat 82` stays.", "Right. The items don't change. Some just don't get in."],
    ["And sorted takes a key: what should it compare? Here, the runs.", "B: So `Virat 82` is on top, because it's biggest first.", "One warning. `map` and `filter` are lazy. Wrap them in a list to see what's inside."],
  ],
  modules: [
    ["A module is a toolbox somebody already filled. `import math` puts the whole box in your program.", "B: And `sqrt` is one of the tools?", "Yes. You reach inside with a dot: math, dot, sqrt."],
    ["Or take just one tool out. From the statistics box, we took only `mean`.", "B?: So I don't need the dot? [No dot needed | You still need it]", "No dot. It's in your own hand now."],
    ["Long name? Give it a nickname. `random` becomes `rnd`.", "B: Like calling Venkataraman just Venky!", "Exactly like that."],
    ["These are worth knowing. `math` for maths, `random` for luck, `datetime` for dates, `statistics` for averages.", "B?: What if I import one twice? [Nothing bad | An error | It loads twice]", "Nothing bad. Python remembers it, so the second time is free."],
  ],
  "file-handling": [
    ["Variables vanish when the program ends. Files don't. Here we open one with w, for write.", "B?: And if the file already exists? [It's emptied first | Lines go at the end | An error]", "Careful! Opening with w empties it first. Then `write` adds your lines."],
    ["To keep what's there, open it with a, for append.", "B: So `rice` and `dal` are safe, and `ghee` goes at the end!", "Just like adding to a shopping list."],
    ["When you read a file, every line comes with a hidden new line stuck on the end.", "B: That's the odd bit after `'rice\\n'`?", "Yes. Use strip to clean it off, and you get plain `'rice'`."],
    ["Always open files using `with`. @{f/s:1}You work inside the block, and @{f/s:2}when it ends, Python closes the file.", "B?: Even if my code crashes halfway? [Yes, even then | No]", "Even then. It's a door that shuts itself."],
  ],
  "classes-objects": [
    ["A class is a blueprint. It says @{b/b:0#0}what every train ticket has, and @{b/b:0#1}what it can do.", "B?: Can I travel with it? [No, it's only the plan | Yes]", "No! It's only the plan. There's no ticket yet."],
    ["Now we build a real one, `t1`. The `__init__` method fills in the details: `passenger = 'Asha'`, `fare = 1450`.", "B: What's self?", "Self is the ticket being filled in. Here, that's `t1`."],
    ["And a second ticket, `t2`. Same blueprint, its own details.", "B?: So if Ravi changes trains, @{b/b:1}Asha's ticket stays the same? [Yes | No]", "Yes. Each object keeps its own data."],
    ["We confirm only Asha's ticket. Now `t1` says `confirmed = True`.", "B: And `t2` is still waiting.", "Right. The method knew which one, because self was `t1`."],
  ],
  inheritance: [
    ["A bus is a vehicle, and a truck is a vehicle. So `Bus(Vehicle)` and `Truck(Vehicle)` get everything that `Vehicle` has.", "B?: So I don't write `describe()` three times? [Right, once is enough | Yes, three times]", "Once is enough. They inherit it."],
    ["For a plain vehicle, Python uses the toll in `Vehicle`.", "B: 100 rupees. Simple."],
    ["@{b/b:0.0}Now a bus. Python looks in `Bus` first, and finds a toll there. So it uses that: 250.", "B: And `describe()`? A bus doesn't have one.", "Then Python goes up to `Vehicle` and finds it there. Closest one wins."],
    ["A truck needs one more thing: how many axles. So it has @{b/b:0.1#0}its own init.", "B: But who stores the number plate?", "Vehicle still does. Calling super hands that job @{b/b:0#0}up to the parent. @{b/b:0.1#1}With three axles, the toll is 450."],
  ],
  "dunder-methods": [
    ["Want to know a secret? When you write `salary + bonus`, Python quietly calls a method: `salary.__add__(bonus)`.", "B?: So plus is a method in disguise? [Yes | No]", "Yes! And if you write that method, plus works on your own objects."],
    ["Print does the same. It asks the object: how do you want to look? That's `m.__str__()`.", "B: So I get `Rs 50,000`, and not some ugly code.", "You decide how it looks."],
    ["Every operator has a partner. `a == b` calls the eq method. `a < b` calls the lt method. And `len(a)` calls the len method.", "B: Two underscores on both sides?", "Double underscore. We say dunder for short."],
    ["And here's the reward. Teach Money how to compare, and sorting just works.", "B: From `Rs 20` up to `Rs 1,000`!", "Sorted only ever asks: is this one less than that one?"],
  ],
  "formatting-regex": [
    ["Making a neat bill? After the colon, tell Python how to line things up. `item:<14` goes to the left, 14 wide.", "`qty:^5` sits in the centre. And the price goes to the right, with 2 decimals.", "B: The arrow shows which side it leans on!"],
    ["A comma makes big numbers readable: `1,428,627,663`.", "B: And the percent sign?", "It turns 0.873 into `87.3%`. No maths needed."],
    ["A regex is a search pattern. This one says: one or more digits in a row.", "B: So it found `'482915'`, and the phone number, and `'77'`.", "It found every group of digits in the message."],
    ["We only want the code. So we ask for exactly `6 digits`, with an `edge` on both sides.", "B: And only `'482915'` fits!", "That's how your phone fills in an OTP for you."],
  ],
  "project-expense-tracker": [
    ["You type `'food,250'`. @{f/s:1}Split cuts it at the comma, and @{f/s:2}you have two parts.", "B?: And then it's @{file/l:4}saved in a file? [Yes | No]", "Yes, one line for each expense."],
    ["To load, we read the lines and add them up in a dictionary. Every time we see `'food'`, we add to it.", "B: 250, 180 and 95 make `525`. That's a lot of samosas!"],
    ["Then we sort, with the biggest spend first. @{o/l:0}Bills, then @{o/l:1}travel, then @{o/l:2}food.", "B: And the numbers line up nicely.", "A file, a dictionary, a sort, and some formatting. That's a real program, and you know every piece of it."],
  ],
};

export default C;
