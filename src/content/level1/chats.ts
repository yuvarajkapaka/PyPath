/** What Mithu and Bindu say in the Level 1 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../chat.ts";

const C: Chats = {
  "print-and-variables": [
    ["B: Mithu, what's a variable?", "Think of a name tag. Line 1 makes some text, `\"Raju's Chai\"`. Then it ties the tag `stall_name` onto it.", "From now on, say `stall_name` and Python knows what you mean."],
    ["Two more tags. `cups_sold` is tied to `42`, and `price` is tied to `15`.", "B?: So the equals sign means they're equal? [No | Yes]", "Not here! It means: store this. Value on the right, name on the left."],
    ["Now line 4 says print. Python sees `cups_sold`, follows the arrow, and finds `42`.", "B: And that's what shows up on the screen?", "Yes, right here: `Cups: 42`. Python adds the space for you."],
    ["Look at line 5. The right side always goes first. 42 plus 8 makes `50`.", "B?: And the old 42? [It's gone | It's still there]", "Gone. The tag `cups_sold` has moved to the new value. `price` didn't move at all."],
  ],
  "data-types": [
    ["Every value has a kind, called its type. `\"Notebook\"` is text, so it's a `str`. `3` is a whole number, an `int`.", "`45.5` has a decimal point, so it's a `float`. And `True` is a `bool`: just yes or no."],
    ["B?: This `3` is wearing quotes. Is it still a number? [No, it's text | Yes, still a number]", "Nope! Quotes make it text. And when you multiply text, Python repeats it.", "So you get `\"33\"`, two threes side by side. Not six."],
    ["To do real maths, pass it through `int()`. In goes text, out comes the number `3`.", "B: And now times 2 works?", "Now it's `6`, like you'd expect."],
    ["Here's a crash everybody meets. `\"Total: \"` is text, and `136.5` is a number. Glue them together and you get a `TypeError`.", "B: So how do I join them?", "Turn the number into text first. `\"136.5\"` is text, so now they stick together."],
  ],
  strings: [
    ["A string is a row of characters, and every one has a number. Look at the first one, index 0.", "B: Zero? Not one?", "Python counts from zero. @{s/c:9}And the small numbers underneath count backwards from the end."],
    ["So `[0]` gives you the `P`, right at the front. And `[-1]` gives you the last one, `7`.", "B: So minus one means: start from the end. Handy!"],
    ["Now a slice. Begin at `start`, and take everything to the end.", "B: Is the `4` itself included?", "Yes. The start is always included."],
    ["This time there's a `stop` as well, at index 6.", "B?: So I get the `1` too? [No | Yes]", "No! Python stops just before it. You get index 3, index 4 and index 5. Three characters."],
    ["An f-string is a sentence with gaps in it. Python fills in `name` and `seat` for you.", "B?: The name came out with capitals. Did `name` change? [No | Yes]", "No. `title` made a fresh copy. The string up here is still in small letters."],
  ],
  operators: [
    ["1234 rupees, five friends. One slash divides exactly: `246.8` each.", "B: Point eight of a rupee? Who carries that?", "Nobody. So let's fix it."],
    ["Two slashes throw away the decimals: `246` each. And the percent sign tells you what's left over: `4`.", "B: So somebody still pays 4 rupees.", "Exactly. And check the note: multiply back, add the 4, and you get the whole bill."],
    ["Which goes first here? `2 * 3`. Multiply comes before plus, just like in school, so the answer is `16`.", "B?: And if I want the plus first? [Add brackets | Write it first | You can't]", "Put brackets around it. `(10 + 2)` goes first now, and the answer jumps to `36`."],
    ["You can also ask Python a question. @{t/k:0}Is 1234 more than 1000? @{t/v:0}`True`.", "@{t/k:1}Double equals asks: are these the same? And `5 != 5` asks: are they different? They aren't, so @{t/v:2}`False`."],
    ["Last one, a shortcut. The score was `10`, we add 5, and it becomes `15`.", "B: So plus-equals means: take what's there, and add to it?", "You got it. Less typing, same result."],
  ],
  "input-output": [
    ["`input` asks a question, then waits. Meera typed her name, and it landed in `name`.", "B: What if Meera goes for lunch?", "Then Python waits. It's very patient."],
    ["Next question. Meera typed a three, but look what came back: `\"3\"`, in quotes.", "B: Text again! So no maths?", "Not yet. Whatever `input` gives you is always text."],
    ["The fix is to wrap it in `int()`. Text goes in, and the number `3` comes out.", "Now `tickets` is a real number, so we can multiply. `total` is 540."],
    ["Two small extras for `print`. The `sep` option goes between the items, like the bars between Chai, Coffee and Lassi.", "And the `end` option replaces the new line at the end. That's how two prints share one line."],
  ],
  "if-else": [
    ["We have 72 marks. Python starts at the top and asks: is 72 at least 90? `False`.", "B: Is that bad?", "Not at all. It just tries the next one."],
    ["Is 72 at least 75? Also `False`. So close! Down we go."],
    ["Is 72 at least 60? Yes! So the `grade` is `\"B\"`.", "B?: But 72 is more than 35 too. Does that one run as well? [No | Yes]", "No. Once one branch runs, everything below is `skipped`. Only one door opens."],
    ["`and` is strict: both sides have to be true. @{g/s:0}Is 800 at most 500? `False`.", "B: But `800 % 100 == 0` is true!", "Doesn't matter. One false side, and @{g/s:3}the whole thing is false."],
  ],
  loops: [
    ["A `for` loop hands out values, one per turn. First turn: `ball` is `1`.", "B?: It says @{r}up to 7. Where's the 7? [It's left out | It's the seventh ball]", "Left out on purpose. The end number is never included, so you get @{r/c:5}six balls. One full over!"],
    ["Each turn, `ball` moves along, and the same code runs again.", "B: So I write it once, and it runs six times?", "That's the whole point of a loop."],
    ["A `while` loop is different. Before every turn it checks a question, here on line 3. Is `savings` below 1000?", "It's `0`, so yes. In we go."],
    ["Three weeks later, `savings` is `450` and `weeks` is `3`.", "B: Still below 1000, so round again?", "Round again."],
    ["After seven turns, `savings` is `1050`. The check on line 3 says no, and the loop ends.", "B?: What if savings never went up? [It loops forever | It stops | It crashes]", "Then it would go round forever. Always make sure something inside the loop changes."],
  ],
  lists: [
    ["A list is many things under one name, in order. `'milk'` is at index 0, `'bread'` is at index 1.", "B: Starting at zero again!", "Always."],
    ["`append` puts `'tea'` at the end. Easy, nobody moves.", "But `insert` squeezes `'sugar'` in at the front. Everyone else shifts one place to the right."],
    ["We removed the bread, so the gap closes up. `'eggs'` and `'tea'` move left.", "B?: What if there were two breads? [Only the first goes | Both go]", "Only the first one goes."],
    ["To replace something, name its place. We pointed at index 1, and now it's `'toned milk'`.", "B: Same seat, new person."],
    ["`sort` puts everything in order, A to Z. `'eggs'` first, `'toned milk'` last.", "B: Is this a new list?", "No, the same one, rearranged."],
    ["Watch out for this one. `b` is not a copy. `shopping` and `b` are two names for one `list`.", "B?: So if I add soap to `b`, `shopping` gets soap too? [Yes | No]", "Yes! If you want a separate one, ask for it with `shopping.copy()`."],
  ],
  tuples: [
    ["A tuple looks like a list, but in round brackets. Here's a birthday: `15`, `8`, `1998`.", "B: So what's the difference?", "You can't change it once it's made. And a birthday shouldn't change, should it?"],
    ["You can unpack it in one go. `day` gets `15`, `month` gets `8`, and `year` gets `1998`.", "B: Three names, three values, in order. Neat!"],
    ["What if we try to change the `15`?", "B: Oh no, a TypeError!", "Python protects it. That's a promise: a tuple stays as you made it."],
    ["Now a trick. Python first builds `(2, 1)` on the right, then hands the parts out.", "B?: So `a` and `b` swapped, with no spare box? [Yes | No]", "One line. In many languages it takes three."],
  ],
  sets: [
    ["Six people voted for a drink. But how many different drinks are there?", "B: Tea, coffee, juice. Three!"],
    ["A set does that for you. @{set/b:0}It keeps one of each, and @{votes/c:2}drops the @{votes/c:4}repeats.", "B?: @{set/b:0#0}Which one comes first? [None, sets have no order | The one written first]", "There's no first. A set has no order, so don't ask it for index zero."],
    ["Two classes now. Look who's in both: `Ravi` and `John`.", "B: I found them with my eyes. How does Python do it?"],
    ["With `class_a & class_b`, you get whoever is in both. With `class_a - class_b`, only the ones who are just in the first.", "And `class_a | class_b` puts everybody together, with nobody listed twice."],
    ["Is `Kiran` in class b? `True`, and the answer is instant.", "B?: Does it check everyone? [No | Yes]", "No. It jumps straight to where Kiran would be, even with a million names."],
  ],
  dictionaries: [
    ["This is a menu. On the left is the key, like `'chai'`. On the right is its value, `15`.", "B: So I ask by name, not by position?", "Exactly. Nobody says: one plate of item number three."],
    ["Ask for `'chai'`, and Python goes straight to that row. Out comes `15`.", "B: It didn't read the whole menu?", "No need. It jumps to the key."],
    ["`'vada pav'` is a new key, so it gets a new row. `'chai'` was already there, so only its price changed.", "B: Same code, two results?", "Yes. A key appears only once, so it's either added or replaced."],
    ["B?: What if I ask for lassi, and there isn't any? [It crashes | It gives 0 | It gives None]", "With square brackets, Python crashes with a `KeyError`.", "With `get`, you choose what to say instead: `\"Not on the menu\"`. Much more polite."],
    ["Here's a trick you'll use all the time: counting. For each item, take its count so far, or zero, and add one.", "`'chai'` came up `3` times, and `'samosa'` came up `2` times.", "B: So get gives me the zero the first time. Clever!"],
  ],
  functions: [
    ["Line 1 says `def`. It saves the recipe, and that's all it does.", "B?: So nothing is cooked yet? [Nothing yet | It's cooked]", "Nothing at all. A function runs only when you call it."],
    ["Now we call it with 100 and 5. A fresh box opens: `price=100`, and `rate=5`.", "B: The values go in the same order I typed them?", "Yes, first to first, second to second."],
    ["Line 2 works out the tax: `tax=5.0`.", "B?: Can the main program see `tax`? [No | Yes]", "No. It lives inside this box only."],
    ["`return` hands back 105, @{s/i:0}and the box is thrown away.", "B: And then `print` shows it?", "Yes: `105.0`. Remember, return gives the value back, and print only shows it."],
    ["@{f/s:0}This time we gave only the price. So @{f/s:1}`rate` uses its backup value, 18.", "B: And the answer is `118.0`. So defaults save typing!"],
  ],
  "project-guess-calc": [
    ["Let's play. I'm thinking of a number from 1 to 20.", "B: And the game keeps asking until I get it?", "Yes. `tries` counts how many goes you needed. It starts at `0`."],
    ["B: I'll say 10.", "`Too low!` So everything up to `10` is out.", "B: One guess, and half the numbers are gone!"],
    ["B: Then 15.", "`Too high!` Now 15 and above is out too. Only 11 to 14 are left.", "B: I'm closing in!"],
    ["B?: Is it 13? [Yes | No]", "Correct! And `tries` says `3`.", "The `break` line is what ends the loop. Guess the middle every time, and you'll always get there quickly."],
  ],
};

export default C;
