/** What Mithu and Bindu say in the Step 1 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s01-breaking-the-myth": [
    ["Say you start today. This is `Week 1`. `patterns`, `basic maths`: everything is new.", "B?: I feel slow. Is it just me? [It's everybody | Just you]", "It's everybody. New things feel slow, and that's normal."],
    ["Now it's `Week 2`, and look at `patterns`. It's automatic now.", "B: So I stopped having to think about it?", "Yes, like riding a cycle. And `arrays` already feel `familiar`."],
    ["`Week 3`. You read a question, and before you write any code, you think: `two pointers`!", "B: How did I know that?", "You've seen it before. Your brain has started to spot the pattern."],
    ["`Week 4`. Last month's hard problems are this month's warm-ups.", "B: So I'm not bad at this. I'm just early!", "Exactly. And @{n/t}half an hour every day beats one very long Sunday."],
  ],
  "s01-programming-and-what-are-computers": [
    ["Think of the letter boxes in an apartment building. @{m/c:0}Each one has a number, and that number is its address.", "B?: So a computer's memory is just boxes in a row? [Yes | No]", "Just boxes. A very, very long row of them."],
    ["Line 1 puts `42` in a box, and sticks the name `score` on it.", "B: So when I say score, it knows which box to open?", "Yes. You use the name, and it finds the box."],
    ["A list needs more room. @{m/c:2}Its numbers sit @{m/c:3}side by @{m/c:4}side.", "B: And `nums` is the name of the whole row?", "It remembers where the row starts. That's all it needs."],
    ["We want `nums[2]`. @{m/c:2}Start at box 2, go two more, and @{m/c:4}you're at box 4.", "B?: It didn't look at the `7` or the `3`? [Right, it jumped | It looked at each]", "No, it jumped straight over them. So the last item is as quick to get as the first."],
    ["Store, jump, compare. That's all a computer really does.", "B: That sounds a bit silly.", "One step is silly. Billions of them every second run your phone, your games and this page."],
  ],
  "s01-how-to-think-like-a-programmer": [
    ["Four numbers. Which is the largest? You can see it, but pretend you can only look at one at a time. Start with `4`.", "B: So 4 is the `best` so far?", "Yes, it's the only one we've met. Write that down as @{f/s:0}step one."],
    ["Next comes a `9`. Is it bigger than 4?", "B: Easily! So `best` is 9 now.", "@{f/s:1}And that's step two. If it's bigger, it takes over."],
    ["@{a/c:2}Then a 2. Not bigger. @{a/c:3}Then a 7. Not bigger either.", "B?: So we do nothing? [Yes, nothing | Update best]", "Nothing at all. `best` stays 9, and @{f/s:1}step two simply repeats."],
    ["No numbers left, so the answer is `9`.", "B?: Wait, was that an algorithm? [Yes | No]", "It was! An algorithm is just your steps, written clearly enough for someone else to follow."],
    ["Now turn your steps into Python. @{c/l:1}Step one is line 1. @{c/l:2}Step two is the loop.", "B: And @{c/l:5}print is step three!", "See? The thinking came first. The code was only translation."],
  ],
  "s01-flowcharts-and-pseudocode": [
    ["A flowchart is a map of your program. @{f/s:0}An oval means start, or end.", "B: Like the first and last stop of a bus?", "Just like that. This is where we get on."],
    ["A @{f/s:1}rectangle means: do something. Here we read a number, and it's 7.", "B?: So there are no choices in a @{f/s:1}rectangle? [Right, none | There can be]", "None. One road in, one road out."],
    ["@{f/s:2}A diamond asks a question. Is n even? Well, 7 divided by 2 leaves 1.", "B: So the answer is @{b/s:1}no.", "And a diamond always has two ways out: @{b/s:0}one for yes, and @{b/s:1}one for no."],
    ["We took the no road, so it prints `odd`.", "B: And @{f/s:4}the oval means we're done.", "If you can walk through it with your finger, you can write it in code."],
  ],
  "s01-flowchart-problem-solving": [
    ["Let's add up the digits of 472. We keep two things: the number, `n`, and the `total`, which starts at zero.", "B?: And line 2 is the question, the diamond? [Yes | No]", "Yes. Is n more than zero? It is, so in we go."],
    ["@{c/l:3}Mod 10 gives us the last digit, 2. It goes into the `total`.", "B: And then we cut it off?", "Yes, on line 4. Divide by ten, throw away the rest, and `n` is `47`."],
    ["Back to the top, and round again. This time we take the 7.", "B: 2 and 7 make `9`.", "And `n` is down to one digit."],
    ["The last digit goes in, and the `total` is `13`. Now `n` is zero.", "B: So @{c/l:2}the question says no, and we leave the loop.", "Yes, and line 5 prints the answer. A loop is just an arrow that goes back to the question."],
  ],
  "s01-dry-runs-edge-cases-and-debugging": [
    ["In a dry run, you play the computer, with a pencil. `x` is `3`. Is it odd?", "B: Yes! So `count` goes to `1`.", "Write that down. Don't keep it in your head."],
    ["Now `x` is `8`. That's even.", "B?: So line 5 doesn't run? [Right, it doesn't | It runs]", "Right, and `count` stays where it is. Be strict. Do only what the code says."],
    ["And `5` is odd, so `count` goes up.", "B: @{v/v:count}Two odd numbers. I counted them myself, and it matches!", "That's a dry run. No computer needed."],
    ["Now try the strange cases. @{t/k:1}What about an empty list?", "B: Nothing to count, so zero.", "@{t/k:2}And minus 3? In Python, minus 3 mod 2 is 1, so it counts as odd. Bugs love to hide in little cases like these."],
  ],
  "s01-programming-languages-and-choosing-a-path": [
    ["Forget languages for a moment. @{f/s:0}Take the first item. @{f/s:1}Look at the others. @{f/s:2}If one is bigger, it's the new best.", "B: But that's just plain English.", "And that's the algorithm! The rest is spelling."],
    ["Here it is in Python. Three lines, and you can almost read them aloud.", "B: Line 2 really says: for x in nums.", "That's why we use it here. Less typing, more thinking."],
    ["The same idea in C++. Now you also say what kind of thing each name holds. @{c/l:1}`int` means a whole number.", "B: And there's a semicolon on line 1, and on line 3.", "More to type, but it runs very fast. People in contests love it."],
    ["And this is Java. Can you spot the difference?", "B: Only `Math.max`. The rest looks the same!", "Right. Once you know one language, the next is easy to read."],
    ["So which one should you pick? `Python` is the quickest to write. `C++` is the quickest to run.", "B?: What if I choose the wrong one? [There's no wrong one | Start over]", "There's no wrong one. Pick one and stay with it. The ideas come along with you."],
  ],
  "s01-easy-and-medium": [
    ["We're printing a triangle of stars, row by row. @{g/c:0,0}Row zero gets one star.", "B?: Do rows start at zero too? [Yes | No]", "In Python, nearly everything does."],
    ["@{g/r:1}Row one gets @{g/c:1,0}two @{g/c:1,1}stars.", "B: One more than the row number?", "Keep that thought. Let's see if it stays true."],
    ["@{g/r:2}Row two has three stars.", "B: It stayed true! @{g/c:2,2}The row number, plus one.", "You just found the formula. That's the hard part of every pattern."],
    ["@{g/r:3}Row three has four, just as you said. @{c/l:1}The loop picks the row, and @{c/l:2}this prints its stars.", "B: Only two lines of code?", "Find the rule first, and the code is short."],
  ],
  "s01-hard": [
    ["A square inside a square, like a box in a box. @{g/c:0,0}The border is all threes.", "B: Where does the `3` come from?", "It's n. The border is zero steps from the edge, so we take nothing away."],
    ["Go one step in. Three minus one, and you get a ring of `2`.", "B?: So each ring is one less? [Yes | No]", "Yes. It's like peeling an onion."],
    ["@{g/c:2,2}And the centre is two steps from every side.", "B: Three minus two is `1`.", "The whole picture, from one little rule."],
    ["For any cell, ask: how far is my nearest edge? @{g/c:0,2}Up, @{g/c:4,2}down, @{g/c:2,0}left or @{g/c:2,4}right. Take the smallest.", "B: And n minus that is my number!", "So nobody draws rings. Every cell works out its own value."],
  ],
  "s01-theory-with-examples": [
    ["How much more work is it when the list gets longer? @{g/r:0}The best answer is: no more at all. That's O of 1.", "B?: One step, @{g/c:0,2}even for a hundred thousand items? [Yes | No]", "Yes. Reading the first item takes one step in any list."],
    ["@{g/r:1}This kind cuts the problem in half each time. @{h/c:0}16, @{h/c:1}8, @{h/c:2}4, @{h/c:3}2, @{h/c:4}1.", "B: Four cuts, and it's done.", "And a hundred thousand items need only `17`. It's how you find a word in a dictionary."],
    ["@{g/r:2}O of n means one step for each item, like giving everyone in the queue a samosa.", "B: Twice the people, twice the samosas.", "Exactly that."],
    ["@{g/r:3}Here, everyone in the room shakes hands with everyone else. @{c/l:2}A loop inside a loop.", "B: @{g/c:3,2}Ten to the power ten? That's a lot of handshakes!", "Ten billion. Your program wouldn't finish in time."],
    ["So here's a handy rule. About a hundred million simple steps take one second.", "B: Then for a hundred thousand items, @{g/c:3,2}n squared is out.", "And @{g/c:2,2}O of n is safe. Check the size first, then choose your method."],
  ],
  "s01-python-libraries-part-1": [
    ["Is 42 in the list? Python starts at the front. @{a/c:0}The first one is 7. No.", "B?: Can't it just see it? [No, one at a time | Yes]", "No. It looks at one item at a time, like checking every coat pocket for your keys."],
    ["Then @{a/c:1}17, and @{a/c:2}3. Still no.", "B: Is it getting warmer?", "It has no idea! A list gives no hints, so it keeps walking."],
    ["Found it, @{a/c:3}after four looks.", "B: Four isn't bad.", "Not here. But with a million items, it could be a million looks."],
    ["A set is smarter. It turns @{h/s:0}42 into @{h/s:1}a number, and that number picks the bucket: @{b/c:2}this one.", "B: So it goes straight there? No walking?", "One step. Like a cloakroom ticket that names the exact hook."],
    ["So choose by what you'll ask. @{t/v:0}A list walks. @{t/v:1}A set jumps, and @{t/v:2}so does a dict.", "B?: Should I always use a set, then? [Not always | Yes, always]", "Not if you need the order, or the same thing twice. But to ask: is it in there? Yes."],
  ],
  "s01-python-libraries-part-2": [
    ["Here's a plain list, `7`, `2`, `9`, `4`, drawn as a tree. Nothing is in order yet.", "B: Where do the branches come from?", "From the positions. Index 0 has its children at index 1 and index 2."],
    ["@{c/l:2}`heapify` tidies it up. Now no parent is bigger than its children.", "B: So `2` came to the top, because it's the smallest!", "And the top is always index 0."],
    ["@{c/l:3}Pop hands you the smallest. @{o/l:0}That was 2. Then the last item jumps to the top, and sinks down to its place.", "B: And now `4` is on top.", "The next smallest, ready and waiting."],
    ["@{c/l:4}Now push a `1`. It joins at the very end, @{t/c:3}in the next free spot.", "B: But it's the smallest. It shouldn't be at the bottom!", "Good eye. It won't stay there."],
    ["@{t/c:3}It climbs past 7, @{t/c:1}then past 4, and @{t/c:0}there it is.", "B: Two promotions in one day!", "And only a few steps, even in a huge heap. Remember, Python's heap always gives you the smallest."],
  ],
  "s01-basic-maths": [
    ["How do you take a number apart? With two tools. Line 3 reads the last digit, and line 4 throws it away.", "B?: So we start from the right? [Yes | No]", "Always from the right. That's the easy end."],
    ["4096 mod 10 is `6`. That's our last digit.", "B: And @{v/v:n}409 is what's left.", "One digit peeled, three to go."],
    ["The same two lines again. Out comes a `9`.", "B: And `40` is left.", "We never change the code. Only `n` gets shorter."],
    ["Now a `0`. It's easy to forget, but zero is a digit too.", "B?: So it counts? [Yes | No]", "It does. 4096 has four digits, not three."],
    ["The last round takes the `4`, and `n` becomes zero. @{c/l:2}So the loop stops.", "B: Four digits, four rounds.", "Even a number in the billions needs only ten rounds. That's tiny."],
  ],
  "s01-basic-arrays": [
    ["Find the biggest number in one walk. We start with the first item, so `best` is `5`.", "B: Why not start at zero?", "If every number was below zero, zero would win. And it isn't even in the list!"],
    ["Next, a `1`. Is it bigger than 5?", "B: No. So nothing changes.", "Right. We just move on."],
    ["Now an `8`. Bigger than 5?", "B: Yes! We have a new `best`.", "Line 4 runs, and the old best is forgotten."],
    ["@{a/c:3}3 is smaller. And then another @{a/c:4}8.", "B?: Is @{a/c:4}8 bigger than @{a/c:2}8? [No, it's equal | Yes]", "No, it's equal. So `best` stays with @{a/c:2}the first one. Some questions care about that."],
    ["We reached the end, and `best` is `8`.", "B: And we looked at each number only once.", "One pass, and one extra variable. Many array problems are this same walk, with a different question."],
  ],
  "s01-basic-hashing": [
    ["Let's count votes. The first vote is for `2`. We haven't seen that before.", "B: So we start a new line for it?", "Yes, with @{c/v:0}a count of 1."],
    ["Then a `7`. That's new as well.", "B: So it gets its own line, with @{c/v:1}a 1.", "One line for each different number."],
    ["And `2` again! This one we know.", "B?: Do we search the whole notebook for it? [No | Yes]", "No need. The dict jumps straight to @{c/k:0}that line, and @{c/v:0}the count goes up."],
    ["One walk through the list, and the counting is done.", "B: So how many twos? @{c/v:0}Three. That was quick!", "And asking again costs almost nothing. Count once, then ask as often as you like."],
  ],
  "s01-basic-string": [
    ["Does a word read the same both ways? Put one finger at each end, @{s/c:0}left and @{s/c:4}right.", "B: Both are the letter L!", "A match. So both fingers move one step in."],
    ["Now @{s/c:1}this one, and @{s/c:3}this one.", "B: E and E. Match!", "Keep going towards the middle."],
    ["The fingers have met, on the `v`.", "B?: What does the V get compared with? [Nothing, it's the middle | The first letter]", "Nobody. It's in the middle, so it's its own mirror. The answer is `True`: it's a palindrome."],
    ["Now try the word lever. @{s/c:0}An L here, and @{s/c:4}an R there.", "B: Already different!", "So we stop at once. One bad pair is enough."],
    ["We only walked half the word, and we never made a copy.", "B: But I could just flip it and compare.", "@{n/t}You could! It's short, and it works. It only costs extra memory, for the flipped copy."],
  ],
  "s01-recursion-theory": [
    ["What's 3 factorial? @{s/i:1}This call doesn't know yet. It has to ask @{s/i:0}the next one: what's 2 factorial?", "B?: And what does it do meanwhile? [It waits | It returns]", "@{s/i:1}It waits, like a plate at the bottom of a pile."],
    ["Two asks one. And @{s/i:0}one knows the answer without asking anybody.", "B: So somebody has to stop asking.", "Yes. That's the base case. Without it, they'd go on asking forever."],
    ["The top call is finished, so it leaves the pile.", "B: Now @{s/i:0}this one has what it needed.", "Two times one is 2. And it hands that to @{s/i:1}the one still waiting."],
    ["And the first call can finish too. Three times two is `6`.", "B: And then the pile is empty.", "Calls pile up on the way in, and the answers come on the way out."],
  ],
  "s01-recursion-concepts-with-parameters": [
    ["This time we add 3, 2 and 1. But we carry the sum along with us, in a bag called `acc`.", "B?: And the bag starts empty? [Yes | No]", "Yes. `total(3, 0)` means: three to go, and nothing in the bag."],
    ["Put the 3 in the bag, and pass it on. Now it's `total(2, 3)`.", "B: Two to go, and 3 in the bag.", "You read that like a pro."],
    ["Add the 2, and the bag holds five.", "B: `total(1, 5)`. Only one left!", "Nearly there. Watch what happens when nothing is left."],
    ["Nothing left to add. @{s/i:0}This is the base case, and the answer is already in the bag: 6.", "B?: So on the way back, nobody has to do any sums? [Right, none | They each add]", "Right. They just hand it back. The answer was built on the way in."],
  ],
};

export default C;
