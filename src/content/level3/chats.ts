/** What Mithu and Bindu say in the Level 3 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../chat.ts";

const C: Chats = {
  "args-kwargs": [
    ["How many items will a customer buy? You can't know. So put a star before the name: `*prices`.", "B: And it takes all of them?", "All four go into one tuple, called `prices`."],
    ["Two stars collect the named extras. Less spice, more butter, anything at all.", "B?: So `'spice'` is the key, and `'mild'` is the value? [Yes | No]", "Yes. Two stars, and you get a dictionary."],
    ["Now flip it around. In a call, the star does the opposite. It opens the list and spreads it out.", "B: So `'Sachin'` goes in first, and `'Tendulkar'` second?", "Right. Packing when you define, unpacking when you call."],
    ["Two stars in a call spread a dictionary. `'first'` goes to the parameter called first, and `'last'` goes to last.", "B?: So the order doesn't matter? [It doesn't matter | It matters]", "No. They're matched by name."],
  ],
  recursion: [
    ["We ask for the factorial of 4. But `factorial(4)` says: I need `factorial(3)` first.", "B?: So it calls itself? [Yes | No]", "Yes, with a smaller number. And it waits."],
    ["@{s/i:3}Everyone is waiting for someone smaller. The pile grows, until `factorial(1)` is on top.", "B: Will it ever stop?", "Look at line 2. That's the exit."],
    ["This is the base case. `factorial(1)` doesn't ask anybody. It `returns 1` straight away.", "B: Finally, somebody knows the answer!"],
    ["Now the answers come back down. 2 times 1 is 2. Then `factorial(3)` works out 3 times 2, which is 6.", "B: So each one finishes and leaves the pile?", "@{s/i:1}Exactly. Last in, first out."],
    ["And at the bottom, `factorial(4)` works out 4 times 6. The answer is 24.", "B?: What if I forget the base case? [A RecursionError | It returns 0 | Nothing happens]", "The pile grows until Python gives up with a RecursionError. So always write the exit first."],
  ],
  "iterators-generators": [
    ["This is a token machine, like the one at a bank. We called it, but it's `not started`.", "B?: It didn't run? [Right, not yet | It ran]", "No. Because there's a yield on line 4, you only get the machine. It waits for you to press the button."],
    ["Calling next presses the button. It runs to line 4, hands out `A001`, and freezes.", "B: Freezes? Right in the middle?", "Right there, and it remembers everything. `number` is still `1`."],
    ["Press again. It wakes up exactly where it stopped, adds one, and hands out `A002`.", "B?: So it never starts over? [Never | Yes, every time]", "Never. It just carries on."],
    ["That's why this is so light. A list makes everything first, and needs `lots of memory`.", "B: And a generator makes one at a time?", "Yes. `make one`, `use it`, forget it. It could go on forever."],
  ],
  decorators: [
    ["Think of gift wrapping. You hand over `add_gst`, the `announce( )` function wraps it, and you get back a `wrapper`.", "B: And that little at sign does all this?", "It's just a short way to write it."],
    ["So now the name `add_gst → wrapper` points at the wrapped version. The original is still inside it.", "B: Like a gift inside the paper!", "Yes. Nothing about the original changed."],
    ["When you call it, the wrapper goes first: `wrapper: before`. Then the original does its work. Then `wrapper: after`.", "B?: So I can add things without touching the function? [Yes | No]", "That's exactly what decorators are for."],
    ["One small problem. The wrapped function says its name is `'wrapper'`.", "B: It forgot who it is!", "So use `with wraps`, and it keeps its own name, `'add_gst'`."],
  ],
  closures: [
    ["This function builds another function. `factor = 2` is out here, and `multiply(x)` is made inside.", "B?: And the inner one can see the factor? [Yes | No]", "Yes, it can look outward."],
    ["Now the outer call is over. But look, `double = multiply` still remembers `factor = 2`.", "B: Like it packed a little bag before leaving home!", "Lovely. And `triple = multiply` packed a different bag, with `factor = 3`. That's a closure."],
    ["Reading from the bag is free. To change what's inside, you have to say `nonlocal count`.", "B: And then it can count up?", "One, two, three. Like a token counter with its own memory."],
  ],
  "context-managers": [
    ["B: What does `with` actually do?", "Three things. First it runs enter. Here, that's `start the clock`. Whatever enter gives back is called `t`."],
    ["@{f/s:1}Then your own code runs, as normal.", "B: Nothing special here?", "Nothing. Do your work."],
    ["When you leave, Python runs exit, to `stop the clock, print`.", "B?: And if my code crashes in the `body`? [Exit still runs | Exit is skipped]", "Exit still runs. The door always closes behind you."],
    ["There's a shorter way to write one. Everything before `yield book` is the enter part.", "B: So the book goes out here, at line 5?", "Yes, and line 7 brings it back. It's like a library that never loses a book."],
  ],
  "dataclasses-type-hints": [
    ["Writing a class usually means a lot of typing. With a dataclass, you just list the fields. `name: str`, `marks: int`.", "B?: Does Python check that marks is a number? [No | Yes]", "No. Type hints are notes for people and editors. Python won't stop you."],
    ["And look what you get for free. @{b/b:0.0#0}An init, @{b/b:0.0#1}a repr for nice printing, and @{b/b:0.0#2}an eq for comparing.", "B: I didn't write any of that!", "Nobody enjoys writing it. Let the decorator do it."],
    ["@{o/l:0}Now printing shows every field clearly.", "B: And two students with the same details?", "@{o/l:1}They count as equal, because the eq method compares the fields."],
    ["If nobody should change it, make it frozen.", "B?: So `p.x = 5` fails? [Yes | No]", "Yes, with an error. Good for things that must stay put."],
  ],
  "itertools-functools": [
    ["Why write loops that already exist? `accumulate(...)` keeps a running total. `100`, then `150`, then `175`.", "B: Like the balance in a bank book!"],
    ["`groupby` groups neighbours that match. Two chais together, then one `coffee`.", "B?: But there's a chai at index 3 too. Why isn't it with the others? [Coffee stood in between | It's a bug]", "Because coffee stood in between. Sort first if you want all the chais together."],
    ["`reduce` folds a whole list into one value. `1 × 2` is 2, then times 3 is `6`, then times 4 is `24`.", "B: Like folding a bedsheet, smaller each time!"],
    ["And this one remembers answers. Once `ways(3)` is worked out, it's kept here.", "B: So `ways(5)` just looks them up?", "Yes. Without that memory, big numbers would take trillions of calls."],
  ],
  asyncio: [
    ["One cook, three orders. `chai`, `bun maska` and `samosa`. They all start at once.", "B?: With only one cook? [Yes | No]", "Yes. When one is waiting on the stove, the cook turns to the next."],
    ["@{g/c:0,1}Everybody @{g/c:1,1}is waiting now. The `samosa` needs the least time, so @{g/c:2,1}it's done first.", "B: And nobody was stuck behind it."],
    ["Then @{g/c:1,2}the bun maska, and last @{g/c:0,3}the chai.", "B?: So the total time is only 0.3 seconds? [Yes | No]", "Yes! The waits overlap. You pay for the longest one, not for all of them added up."],
    ["And here's a nice touch. The results come back in the order you asked: `'chai'` first.", "B: Even though it finished last?", "Even so. You never have to sort them out."],
  ],
  "big-o": [
    ["You're looking for one name in a list of 5,000. Python starts at `s0`, then `s1`, then `s2`.", "B: And my name is at the very end?", "Then it takes `5,000 checks`. Double the list, and you double the work. That's called O of n."],
    ["In a set, @{f/s:1}Python works out where the name should be, and jumps there. `bucket 731`.", "B?: Just `1 check`? [Yes | No]", "Just one, for five thousand names or five million."],
    ["Now watch what growth does. For `O(1)`, nothing changes. For `O(log n)`, it's only 10 steps for a thousand items.", "B: And `O(n²)`?", "`1,000,000`. A million! That's the one that makes programs crawl."],
    ["Where does n squared come from? A loop on line 1, and another loop inside it, on line 2.", "B: So for each item, I look at every item again.", "Yes. When you spot a loop inside a loop, ask if a set or a dictionary could help."],
  ],
  "project-library": [
    ["Let's put it all together. The library keeps its books in a dictionary. `'B1'` goes straight to its book.", "B: So we never search the whole shelf?", "Never. The id takes you right there."],
    ["Asha borrows the first book. Python finds `'B1'`, sees that it's free, and writes Asha's name on it.", "B: And `'B2'` stays on the shelf."],
    ["What can go wrong? There's a book that doesn't exist: `borrow('B9', 'Ravi')`. And one that's already taken: `borrow('B1', 'Ravi')`.", "B?: Does the program crash? [No | Yes]", "No. Both raise our own error, and one `except` turns it into a kind message."],
  ],
};

export default C;
