/** Audio guides for Level 4 (Python for DSA). See src/content/talk.ts for the format. */
import type { Talk } from "../talk.ts";

const T: Record<string, Talk> = {
  "dsa-big-o-timing": [
    "A concert gate. Ten thousand fans. One checker scans each ticket once, and everyone's inside before the first song.",
    "The second checker is extra careful. For every fan, they go back through all the earlier tickets, to look for copies. That's fifty million looks. The concert is long over.",
    "Same job, same crowd. The only difference is how the work **grows**. And that's what you'll be judged on in DSA problems.",
    {
      ask: "One loop over n items, and then a second loop after it. Not inside, just after. How does the work grow?",
      options: ["In step with n", "With n squared"],
      answer: 0,
      right: "Right. Two walks down the street are still just walking. It's only when one loop is **inside** the other that it explodes.",
      wrong: "In step with n. They run one after the other, so you add them. Only a loop **inside** a loop multiplies.",
    },
    "Now a number worth remembering. Python does roughly ten million simple steps in a second. Every problem tells you how big the input can get. So do the sum before you write the code.",
    {
      ask: "The input can have 100,000 items. You plan a loop inside a loop. Will it pass?",
      options: ["No, far too slow", "Yes, easily"],
      answer: 0,
      right: "Right. That's ten billion steps. Make some tea. Make dinner, actually.",
      wrong: "Sadly not. 100,000 times 100,000 is ten billion steps. That's many minutes, and you have about one second.",
    },
    "So read the limits first, pick a plan that fits, and only then start typing. It saves you from writing the wrong solution beautifully.",
  ],

  "dsa-lists-arrays": [
    "Picture a school corridor, with a long row of numbered lockers. Want locker 500? Walk straight to it. Want to add one at the far end? Easy.",
    "But squeeze a new one in at the **front**, and every single locker has to shuffle along by one. The whole corridor groans.",
    { say: "A Python list is that corridor. `append` and `pop` work at the far end, and they're instant. Anything at the front makes everyone move.", code: "lockers = [10, 20, 30]\nlockers.append(40)\nlockers.insert(0, 5)\nprint(lockers)" },
    {
      ask: "Which one is slow on a huge list?",
      options: ["`nums.pop()`", "`nums.pop(0)`"],
      answer: 1,
      right: "Yes. Take away the first, and everyone behind has to step forward.",
      wrong: "It's the one with the zero. Removing the first item makes every other item step forward.",
    },
    "Many problems say: change the array **in place**. That means: work on the list I gave you. Don't hand me a new one.",
    {
      ask: "A function changes the list it was given. Does the caller see it?",
      code: "def clear_first(nums):\n    nums[0] = 0\n\nmine = [7, 8, 9]\nclear_first(mine)\nprint(mine)",
      options: ["[0, 8, 9]", "[7, 8, 9]"],
      answer: 0,
      right: "Exactly. It's one list with two names, so the change shows up outside too.",
      wrong: "They do. The function got the same list, not a copy, so the change shows up outside too.",
    },
    "Work at the end, stay away from the front, and remember who else is holding your list.",
  ],

  "dsa-strings-join": [
    "Your name badge for a conference has a typo. You can read every letter, but you can't rub one out. The only fix is to print a whole new badge.",
    "Python strings are printed badges. You can look at any letter, but you can't change one. Every change makes a brand new string.",
    "That sounds harmless, until you do it in a loop. Add one letter, print a new badge. Add another, print again. For a hundred thousand letters, that's an awful lot of printing.",
    { say: "So do this instead. Drop the pieces into a list, and glue them together once, at the very end, with `join`.", code: 'pieces = []\nfor ch in "abc":\n    pieces.append(ch.upper())\nprint("".join(pieces))' },
    {
      ask: "The text in front of `join` goes between the pieces. What does this print?",
      code: 'print("-".join(["a", "b", "c"]))',
      options: ["-abc", "a-b-c", "a-b-c-"],
      answer: 1,
      right: "Yes. Only between them, never at the ends.",
      wrong: "It's a, dash, b, dash, c. The glue only goes between the pieces, never at the ends.",
    },
    {
      ask: "A problem asks you to swap two letters in a word. What's your first move?",
      options: ["Turn it into a list with `list(word)`", "Assign to `word[0]`"],
      answer: 0,
      right: "Right. Change the list freely, then join it back.",
      wrong: "Turn it into a list first. Assigning to a letter of a string gives a TypeError. Change the list, then join it back.",
    },
    "Collect first, glue once. You'll use this trick in almost every string problem.",
  ],

  "dsa-hash-maps": [
    "You leave your coat at the counter, and get ticket number 57. Later you hand over the ticket, and the coat is in your hands. Nobody searched through three hundred hangers.",
    "The number told them exactly where to look. That trick is called **hashing**, and it's what makes `dict` and `set` so fast.",
    "Let's use it. You have a list of numbers, and you want two that add up to 10. The slow way compares every pair.",
    {
      say: "The clever way walks through once. At each number, ask: have I already seen its partner? If not, remember this one, and move on.",
      code: "nums = [3, 9, 4, 6]\nseen = {}\nfor i, x in enumerate(nums):\n    if 10 - x in seen:\n        print(seen[10 - x], i)\n    seen[x] = i",
    },
    {
      ask: "We reach 6, and want a total of 10. What do we look for in `seen`?",
      options: ["6", "4", "10"],
      answer: 1,
      right: "Yes, its partner, 4. And we met 4 a moment ago, so we're done.",
      wrong: "We look for 4, the partner that makes 10. We passed it one step earlier, so there's our pair.",
    },
    {
      ask: "Which of these **can't** be a dictionary key?",
      options: ["A list", "A tuple", "A string"],
      answer: 0,
      right: "Right. A list can change after it's been filed, and then nobody would find it again.",
      wrong: "It's the list. Keys must never change, or Python would look in the wrong place. Use a tuple instead.",
    },
    "Whenever you catch yourself searching the same data again and again, stop, and ask: could I just remember it?",
  ],

  "dsa-collections": [
    "Three very useful people work in Python's `collections` module. Let me introduce them.",
    { say: "First, the **deque**. It's a queue with two doors. People join at the back, and leave from the front, and nobody else has to move.", code: 'from collections import deque\n\nline = deque(["Asha", "Ravi"])\nline.append("John")\nprint(line.popleft())' },
    { say: "Second, the **Counter**. Give it anything, and it keeps the tally marks for you. It's how you count votes, letters or wickets in one line.", code: 'from collections import Counter\n\nvotes = Counter(["tea", "coffee", "tea"])\nprint(votes["tea"])' },
    {
      ask: "We ask the Counter for something it has never seen. What do we get?",
      code: 'from collections import Counter\n\nvotes = Counter(["tea", "coffee", "tea"])\nprint(votes["lassi"])',
      options: ["An error", "0"],
      answer: 1,
      right: "Yes. Nobody voted for lassi, so it's zero. Very sensible, and a bit sad.",
      wrong: "It prints 0. A normal dictionary would crash here, but a Counter knows that never seen means zero.",
    },
    { say: "Third, the **defaultdict**. It's a filing cabinet that makes a new folder by itself, whenever you ask for one that isn't there yet.", code: 'from collections import defaultdict\n\ngroups = defaultdict(list)\ngroups["A"].append("Asha")\nprint(groups["A"])' },
    {
      ask: "You need a queue, with people leaving from the front. Why not just use a list?",
      options: ["Taking from the front makes everyone shift", "A list can't remove items"],
      answer: 0,
      right: "Right. `popleft` on a deque is instant, however long the line is.",
      wrong: "It can, but it's slow. Taking the first item makes everyone else step forward. A deque doesn't have that problem.",
    },
    "Queue, tally, folders. Once you know these three, half of your helper code disappears.",
  ],

  "dsa-heapq": [
    "In a hospital emergency room, it doesn't matter who came first. Someone with a serious injury goes ahead of someone with a sore thumb. The most urgent is always next.",
    "A **heap** is that waiting room. Put things in, in any order. When you take one out, you always get the smallest.",
    { say: "Python's version is called `heapq`. Push to add, pop to take the smallest. And index 0 lets you peek, without taking it out.", code: "import heapq\n\nroom = []\nfor urgency in [5, 2, 8]:\n    heapq.heappush(room, urgency)\nprint(heapq.heappop(room))" },
    {
      ask: "We take out two. What's the second one?",
      code: "import heapq\n\nroom = [7, 1, 4]\nheapq.heapify(room)\nheapq.heappop(room)\nprint(heapq.heappop(room))",
      options: ["1", "4", "7"],
      answer: 1,
      right: "Yes. First 1 comes out, then 4. The smallest, then the next smallest.",
      wrong: "It's 4. The first pop takes 1, the smallest. The second takes the smallest of what's left.",
    },
    "Now a twist. Python only gives you the smallest first. What if you want the **biggest**?",
    {
      ask: "Any idea for getting the biggest one first?",
      options: ["Push the numbers with a minus sign", "Call `heappop` twice"],
      answer: 0,
      right: "Clever. The biggest number becomes the smallest. Just flip the sign back when it comes out.",
      wrong: "Put a minus in front of each number. Now the biggest is the smallest. Flip the sign back when it comes out.",
    },
    "Remember the waiting room. If a problem keeps asking for the next smallest, or the top few, think heap.",
  ],

  "dsa-bisect": [
    "You look up the word python in a paper dictionary. Do you start at page one? No. You open it somewhere in the middle, see the letter m, and know the first half is useless.",
    "You throw away half. Then half of that. Then half again. A hundred thousand words, and you're there in about 17 looks. That's **binary search**.",
    { say: "Python has it ready for you, in a module called `bisect`. It tells you the position where a value belongs in a sorted list.", code: "from bisect import bisect_left\n\nscores = [10, 25, 25, 40, 60]\nprint(bisect_left(scores, 40))" },
    "That says 3. And it tells you something more: there are exactly 3 scores below 40. Position and count, in one answer.",
    {
      ask: "`bisect_left` gives the first spot for 25, and `bisect_right` the spot after the last one. What does this print?",
      code: "from bisect import bisect_left, bisect_right\n\nscores = [10, 25, 25, 40, 60]\nprint(bisect_right(scores, 25) - bisect_left(scores, 25))",
      options: ["2", "25", "1"],
      answer: 0,
      right: "Yes. Right minus left tells you how many copies of 25 there are.",
      wrong: "It's 2. The space between the two spots is filled with 25s, so it counts them.",
    },
    {
      ask: "The list isn't sorted. What does bisect do?",
      options: ["It gives an error", "It gives a wrong answer, without warning"],
      answer: 1,
      right: "Right, and that's the dangerous part. Always ask: is it sorted?",
      wrong: "It answers anyway, and the answer is nonsense. Imagine a dictionary with shuffled pages. Sort first.",
    },
    "Sorted data is a gift. When you see it, don't walk. Jump to the middle.",
  ],

  "dsa-sorting-key": [
    "A teacher has a pile of exam papers. Highest marks on top. And if two students have the same marks, then by name, A to Z. You understood that at once. How do we tell Python?",
    { say: "With `key`. You give Python a small function that answers one question: what should I look at?", code: 'words = ["watermelon", "fig", "apple"]\nprint(sorted(words, key=len))' },
    {
      say: "For two rules, return a pair. First compare the score, and only if that's a tie, look at the name. The minus sign puts high scores first.",
      code: 'marks = [("Ravi", 80), ("Asha", 95), ("John", 80)]\nprint(sorted(marks, key=lambda s: (-s[1], s[0])))',
    },
    {
      ask: "Same rules. Who comes first in this tie?",
      code: 'marks = [("Ravi", 80), ("John", 80)]\nprint(sorted(marks, key=lambda s: (-s[1], s[0]))[0][0])',
      options: ["Ravi", "John"],
      answer: 1,
      right: "Yes. Same marks, so the name decides, and J comes before R.",
      wrong: "It's John. The marks are equal, so Python looks at the second rule: the name, A to Z.",
    },
    "One trap. `sorted` gives you a new list. But `.sort()` changes the list itself, and returns nothing.",
    {
      ask: "So what does this print?",
      code: "nums = [3, 1, 2]\nnums = nums.sort()\nprint(nums)",
      options: ["[1, 2, 3]", "None"],
      answer: 1,
      right: "Ouch, yes. The list was sorted, and then we threw it away and kept the nothing.",
      wrong: "It prints None. The `sort` method works on the list itself and returns nothing. And we just stored that nothing.",
    },
    "And a tip for later: if a problem looks messy, sort it first. Messy problems often become simple ones.",
  ],

  "dsa-recursion-limit": [
    "Remember the ticket queue? You ask the person ahead for their number. They ask the next one. Finally somebody says: I'm first. And the answers come back, plus one, plus one, plus one.",
    "While they wait, all those people are standing there. In Python, every waiting call takes up space too. They pile up on the **call stack**.",
    "Python gets nervous when the pile is around a thousand high. Then it stops everything, with a RecursionError. It's a safety net, not a bug.",
    {
      ask: "A linked list has 100,000 nodes, and you want to visit each one. What's safer in Python?",
      options: ["A simple loop", "Recursion"],
      answer: 0,
      right: "Right. A loop doesn't pile anything up.",
      wrong: "A loop. Recursion would need 100,000 calls waiting at once, and Python allows about a thousand.",
    },
    "There's a second problem. Some recursive functions are forgetful. Fibonacci asks the same question again and again, and works it out from scratch each time.",
    { say: "The cure is one line: `@cache`. Now every answer is written down the first time, and just looked up after that.", code: "from functools import cache\n\n@cache\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(80))" },
    {
      ask: "Without the cache, why is `fib(80)` hopeless?",
      options: ["It repeats the same work billions of times", "It goes deeper than a thousand calls"],
      answer: 0,
      right: "Yes. It's only 80 deep, but it's unbelievably repetitive.",
      wrong: "It's the repeating. It only goes 80 calls deep, but it asks the same small questions billions of times.",
    },
    "Two questions for every recursion, then. How deep does it go? And does it repeat itself?",
  ],

  "dsa-nodes": [
    "A treasure hunt. You find clue number one, and it says: look under the bench. There's clue two, and it says: check the old tree. You can't skip to clue seven. You have to follow them.",
    "That's a **linked list**. Each piece is a **node**. It holds a value, and a note saying where the next one is. The last note just says None.",
    {
      say: "To walk along, stand on a node, look at it, and move to its next one. Keep going until there's nothing left to stand on.",
      code: "class ListNode:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\nnode = ListNode(3, ListNode(7, ListNode(9)))\nwhile node:\n    print(node.val)\n    node = node.next",
    },
    {
      ask: "You want to point `node.next` somewhere else. What do you do first?",
      options: ["Save the old `next` in a variable", "Delete the node"],
      answer: 0,
      right: "Yes! Otherwise you've just thrown away the only clue to the rest of the hunt.",
      wrong: "Save the old one. It's the only clue to the rest of the list. Overwrite it, and everything after is lost.",
    },
    "A **tree** is the same idea, but each node can point to two others: `left` and `right`. Like a family tree, seen from the grandparents down.",
    {
      ask: "A tree node has no left and no right. What's it called?",
      options: ["A root", "A leaf"],
      answer: 1,
      right: "Right. The end of a branch. Programmers do get poetic sometimes.",
      wrong: "It's a leaf, because it sits at the end of a branch. The root is the one at the very top.",
    },
    "Values and links. Follow one clue at a time, and never lose the next one.",
  ],

  "dsa-inf-ints": [
    "You're recording the coldest day of the year. It's the first of January, and you have no readings yet. What do you write down as the coldest so far?",
    "Zero? Then you'd be wrong in every warm city. You need a number that anything can beat. So write down: infinitely hot.",
    { say: "Python really has one. It's `float('inf')`. The very first reading always beats it.", code: 'coldest = float("inf")\nfor t in [12, 4, 9]:\n    if t < coldest:\n        coldest = t\nprint(coldest)' },
    {
      ask: "Now we want the **largest** of some negative numbers, but we start at 0. What does this print?",
      code: "largest = 0\nfor n in [-5, -2, -9]:\n    if n > largest:\n        largest = n\nprint(largest)",
      options: ["-2", "0"],
      answer: 1,
      right: "Yes, and it's wrong! Zero isn't even in the list. Start at minus infinity instead.",
      wrong: "It prints 0, which isn't even in the list. No negative number can beat zero. Start at minus infinity instead.",
    },
    "Next, some good news. In many languages, whole numbers overflow when they get too big. In Python, they just keep growing. Two to the power of a thousand? No problem.",
    {
      ask: "Binary search needs the middle index. Which one is right?",
      options: ["`(lo + hi) / 2`", "`(lo + hi) // 2`"],
      answer: 1,
      right: "Right. An index must be a whole number, so use the double slash.",
      wrong: "The double slash. A single slash gives a decimal, like 3.0, and you can't ask for item number 3.0.",
    },
    "Start from infinity, trust your integers, and divide with two slashes.",
  ],

  "dsa-grid-trap": [
    "Imagine three windows in a wall. You look through each one, and see a room with a chair. Three rooms? No. It's the **same** room, seen through three windows.",
    { say: "This innocent line builds exactly that. It looks like three rows, but there's only one row, shown three times.", code: "grid = [[0] * 3] * 3\ngrid[0][0] = 1\nprint(grid)" },
    "See? We changed one cell, and the whole column changed. This bug has ruined many evenings.",
    {
      ask: "Here's the right way: build a new row each time. What does it print now?",
      code: "grid = [[0] * 2 for _ in range(2)]\ngrid[0][0] = 1\nprint(grid)",
      options: ["[[1, 0], [0, 0]]", "[[1, 0], [1, 0]]"],
      answer: 0,
      right: "Yes. Two real rooms, and only one of them got the chair.",
      wrong: "Only the first row changes. The loop makes a fresh row each time, so now there are two real rooms.",
    },
    "Grids are everywhere: mazes, maps, chess boards. First the row, then the column. And when you step to a neighbour, always check you're still on the board.",
    {
      ask: "You're at row 0, and you step up to row minus 1. What happens if you don't check?",
      options: ["Python gives an error", "You land on the last row"],
      answer: 1,
      right: "Right. Minus 1 means the last one, so you quietly teleport to the bottom. No warning at all.",
      wrong: "Worse: no error. Minus 1 means the last row, so you quietly teleport to the bottom. Always check the edges.",
    },
    "New row every time, row before column, and mind the edges.",
  ],

  "dsa-read-problem": [
    "A good cook reads the whole recipe before switching on the stove. What do I need? What comes out? For how many people? Most failed solutions come from someone who started chopping too early.",
    "A DSA problem is a recipe too. The **inputs** are your ingredients. The **output** is the dish. And the **constraints** tell you how many guests are coming.",
    {
      say: "Start with the first line. It already tells you a lot. A list of numbers and a target come in. A list of numbers goes out.",
      code: "def two_sum(nums: list[int], target: int) -> list[int]:\n    ...",
    },
    {
      ask: "The constraints say up to 100,000 numbers. What does that tell you?",
      options: ["A loop inside a loop is too slow", "The answer will be a big number"],
      answer: 0,
      right: "Yes. The size of the input is a hint about the solution. It's hiding in plain sight.",
      wrong: "It tells you how fast you must be. With 100,000 numbers, a loop inside a loop won't make it.",
    },
    "Next, solve an example by hand, on paper. Slowly. Watch what your own brain does, because that's often the algorithm.",
    {
      ask: "Before you submit, which input should you try?",
      options: ["An empty list, or just one item", "Only the example from the page"],
      answer: 0,
      right: "Right. The strange little cases are where solutions break.",
      wrong: "Try the odd ones: empty, one item, duplicates, negatives. The example already works. The edges are where things break.",
    },
    "And if you're stuck, write the slow version first. A slow answer beats an empty page, and it shows you what to speed up. You're ready. Go and solve one.",
  ],
};

export default T;
