/** What Mithu and Bindu say in the Level 4 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../chat.ts";

const C: Chats = {
  "dsa-big-o-timing": [
    ["Two functions, same input, 200 items. The linear one takes `200` steps.", "B?: And the other one takes `40,000`? [Yes | No]", "Yes. For each item, it goes through all the items again."],
    ["Now we double the input. Linear work doubles, to `400`.", "B?: And quadratic? [160,000 | 80,000 | 40,000]", "Four times as much: `160,000`. Double the input, four times the work."],
    ["Keep going, up to `n = 1600`. Linear is still small, only `1,600`.", "B: And the other one is over two and a half million!", "That's why we look at growth, and not at the first small test."],
    ["So use the size as a hint. Up to `1,000`, two nested loops are fine.", "Around `100,000`, you need `O(n log n) or O(n)`.", "B: So the question tells me how fast I have to be!"],
  ],
  "dsa-lists-arrays": [
    ["A list is like a row of lockers, numbered from zero. Ask for index 0, or ask for `[-1]`, and Python goes straight there.", "B?: No walking past the others? [Right, one jump | It walks past them]", "No. It's one jump, O of 1."],
    ["`append` puts the `9` at the end.", "B: Nobody had to move.", "That's why it's cheap. Taking one off the end is cheap too."],
    ["But put a `7` at the front, and @{r/c:1}everyone @{r/c:3}has to @{r/c:5}shuffle along.", "B: All five of them? For one number?", "Every time. In a loop, that gets slow. If you need a fast front, use a deque."],
    ["Pass a list to a function, and it gets the same list, not a copy. `nums` and `arr` point at one thing.", "B?: So if the function changes it, mine changes? [Yes | No]", "Yes. Useful when you mean it, and surprising when you don't."],
  ],
  "dsa-strings-join": [
    ["Can we change the first letter to a capital?", "B: @{n/t}It says TypeError!", "Strings are fixed, like printed words. You can't swap one letter."],
    ["So turn it into a list first. Lists can change. Put a `L` in front, then join it back.", "B: And out comes `'Level'`.", "A brand new string."],
    ["Adding to a string in a loop copies everything, every time. So collect the pieces in a list instead.", "B?: `'1'`, `'4'`, `'9'`, and then glue them once at the end? [Yes | No]", "Yes. One join gives you `'1-4-9-16-25'`, and it's fast."],
    ["Every letter has a number. `ord('a')` gives `97`, and `ord('b')` gives `98`.", "B: And chr goes back the other way?", "Right. Take away the number of a, and the letters become 0 to 25. Perfect for counting letters."],
  ],
  "dsa-hash-maps": [
    ["Find two numbers that add up to 10. We start with `3`. Its partner would be 7.", "B?: Have we seen a 7? [Not yet | Yes]", "Not yet. So remember @{t/k:0}the `3`, and move on."],
    ["@{r/c:1}9 wants a 1, and we haven't seen one. Now we're at index 2. The `4` wants a 6.", "B: Not seen either. So write it down?", "@{t/v:2}Yes, with its position."],
    ["Now a `6`. It wants a 4.", "B: We've seen a 4! @{t/k:2}It's in the table!", "And it was @{t/v:2}at index 2. One look, and we have our pair."],
    ["How is it so quick? Python turns @{f/s:0}the key @{f/s:1}into a number, and that picks a bucket: `bucket 5`.", "B: So it opens one drawer, not the whole cupboard.", "Exactly. One drawer, whatever the size."],
  ],
  "dsa-collections": [
    ["A deque is a queue at a ticket counter. People join at the `back`, and leave from the `front`.", "B: And both ends are quick?", "Both. That's the difference from a list."],
    ["Ana gets a ticket and leaves from the front. Now `ben` is first.", "B: And nobody had to shuffle along."],
    ["`Counter` counts everything in one go. In mississippi, `'i'` comes `4` times, and so does `'s'`.", "B?: What if I ask for a letter that isn't there? [You get zero | A KeyError | None]", "You get zero, not an error."],
    ["With a `defaultdict`, a new key starts with an empty list, ready to use.", "B: So `'tree'` just goes in? I don't have to check first?", "No checking. It makes the list when you first touch the key."],
    ["And a deque with a limit keeps only the newest. Here the limit is three, so we have `3`, `4` and `5`.", "B?: Where did 1 and 2 go? [Pushed out the other side | Moved to the end]", "Pushed out the other side. Like the last three songs you played."],
  ],
  "dsa-heapq": [
    ["A heap has one rule: every parent is smaller than its children. So `1` sits on top.", "B?: And the smallest is always on top? [Yes, always | No]", "Always. In the list, that's index 0."],
    ["We push a `0`. It joins @{t/c:3}at the bottom, then climbs @{t/c:1}while it's smaller than its parent.", "B: And it went @{t/c:0}all the way up!", "Only a few swaps, even in a huge heap."],
    ["@{o/l:0}Pop takes away the smallest. Then the last item goes to the top and sinks down to its place.", "B: So the next smallest is ready. It's `1`!", "That's the beauty of it. You never sort the whole thing."],
    ["Python's heap only gives you the smallest. Want the biggest?", "B?: Turn everything negative? [Yes | No]", "Yes! `-90` is the smallest now. Flip the sign back, and you get `90`."],
  ],
  "dsa-bisect": [
    ["The list is sorted, so we can search it like a dictionary: open in the middle. Where would 25 go?", "B?: At `left`, before the ones already there? [Yes | No]", "Yes. That's bisect left: the first possible place."],
    ["Bisect right gives the place just after them. That's the `right` marker.", "B: So right minus `left` tells me how many there are!", "Three. And you never counted them one by one."],
    ["This answers another question too. How many scores are below 40? The position is the answer: 4.", "B: Because index 0, index 1, index 2 and index 3 all come before it."],
    ["Now count a range, from 20 to 60. Take one position away from the other.", "B: 6 minus 1 is 5 scores.", "Two quick searches, and you're done."],
    ["And insort puts a new number in its proper place. See the `30`?", "B: Still sorted!", "Finding the place is quick, because each look halves the list."],
  ],
  "dsa-sorting-key": [
    ["Sort these words by length. First, Python gives each word a key. `'kiwi'` gets a `4`, and `'fig'` gets a `3`.", "B: So it compares the numbers, not the words?", "Yes. The key decides everything."],
    ["`fig` is shortest, so it comes first. `kiwi` and `plum` are tied.", "B?: Who wins a tie? [Whoever came first | It's random]", "Whoever came first before. Python's sort never shuffles ties. We call that stable."],
    ["You can sort by two things, using a tuple. Highest score first, so make it negative. Then the name.", "B: `('max', 82)` and `('zoe', 82)` have the same score.", "So the name decides, and max comes before zoe."],
    ["Two ways to sort. `sorted()` gives you a new list. The `sort` method changes this one, and returns nothing.", "B?: So I shouldn't write: x equals x dot sort? [Right, don't | It's fine]", "Please don't! You'd be left holding None."],
  ],
  "dsa-recursion-limit": [
    ["Imagine asking the person ahead: what's your place in line? @{s/i:3}They ask @{s/i:2}the next one, @{s/i:1}and so on. `place_in_line(0)` finally knows.", "B: And the answer comes back, adding one each time?", "Yes. @{s/i:4}Five calls deep, then back again."],
    ["But Python has a limit, around a thousand calls.", "B?: And we asked for 5,000? [It stops with an error | It works fine]", "So it stops with a RecursionError. @{n/t}For deep things, use a loop with your own stack."],
    ["Here's another trap. Look how often `f3` shows up, and `f2`.", "B: It's working out the same thing again and again!", "Like asking for the price of the same samosa ten times."],
    ["So write the answers down. `fib(3)` is `2`, and `fib(4)` is `3`.", "B: And then `fib(5)` just adds them?", "Yes. Each answer is worked out once. That's called a memo."],
  ],
  "dsa-nodes": [
    ["A linked list is a treasure hunt. Each node has a value, and a clue to the next. `head` is where you begin.", "B: And the last clue?", "It says `None`. The hunt is over."],
    ["To walk along, move your finger. `node` now points at the `1`.", "B?: Can I jump straight to the third one? [No | Yes]", "No. You have to follow the clues, one by one."],
    ["We keep going until we reach `None`. And None counts as false, so the loop stops.", "B: So I don't need to know how long it is!", "Right. Just walk until there's nothing left."],
    ["Give each node two links, left and right, and you have a tree. `2` is at the top.", "B?: And `1` and `3` are leaves? [Yes | No]", "Yes. A leaf has nothing below it."],
  ],
  "dsa-inf-ints": [
    ["We want the lowest temperature. What should `coldest` start at? Infinity!", "B: Why not zero?", "Because the first real number must always win. `12` is smaller than infinity, so it takes over."],
    ["When the loop is done, the `coldest` is `-3`, and the `hottest` is `25`.", "B: And if all of them were below zero?", "Then starting at zero would be wrong. It was never a real reading."],
    ["Big numbers are no problem in Python. Two to the power of a hundred, and every digit is exact.", "B: So why do problems say: mod ten to the nine plus seven?", "To keep the answers a sensible size, in every language."],
    ["Careful with negatives. Minus 3.5 can go two ways. Double slash goes down, to `-4`.", "B?: And `int` goes to `-3`? [Yes | No]", "Yes, it just chops off the decimals. For positive numbers, they agree."],
  ],
  "dsa-grid-trap": [
    ["This one catches everybody. It looks like three rows, but `bad[0]`, `bad[1]` and `bad[2]` are all @{v/o:R}the same row.", "B?: So I changed one, and all of them changed? [Yes | No]", "Yes. One row, wearing three name tags."],
    ["Build it with a comprehension, and you get a new row each time. Now only one cell has the `5`.", "B: And @{g/r:1}the other rows are still zero. Phew!"],
    ["In grid problems you often need the neighbours. @{g/c:1,1}From the middle: @{g/c:0,1}up, @{g/c:2,1}down, @{g/c:1,0}left, @{g/c:1,2}right.", "B: So four small steps, from a short list?", "Yes. Add each step to your position."],
    ["@{g/c:0,0}But in a corner, two of those steps fall off the grid.", "B: And then I get an error?", "Or worse: a minus one quietly wraps around to the other side. So always check that you're inside first."],
  ],
  "dsa-read-problem": [
    ["Before you code, read slowly. Four questions. @{f/s:0}What goes in? @{f/s:1}What comes out? @{f/s:2}How big can it get? @{f/s:3}And what's odd?", "B: I usually start typing straight away.", "Most people do! Two minutes here saves twenty later."],
    ["The size tells you the speed. @{f/s:0}With a hundred thousand items, @{f/s:1}n squared means ten billion steps.", "B: That's hopeless.", "So we need `O(n): one pass`."],
    ["Now try it by hand, on a tiny list. Here `x` is `5`.", "B?: So `first` becomes `5`, and the old best drops down to `second`? [Yes | No]", "Exactly. If it works on paper, the code is easy."],
    ["Last step, test the odd cases. All the same: `[7, 7]`. Empty: `[]`. All negative: `[-2, -5]`.", "B: They all pass!", "Then you can submit with a smile."],
  ],
};

export default C;
