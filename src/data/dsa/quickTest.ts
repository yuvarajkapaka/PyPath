import type { QuizQuestion } from "../../content/types.ts";

/**
 * The "I already know Python" quick test (/dsa/unlock): 10 questions, 8 to pass.
 * Every question shows code; `options[answer]` must equal what the code prints
 * (checked by `npm run verify:dsa`).
 */
export const QUICK_TEST: QuizQuestion[] = [
  {
    question: "What does this print?",
    code: `nums = [1, 2, 3, 4, 5, 6]
print([n * n for n in nums if n % 2 == 0])`,
    options: ["[4, 16, 36]", "[1, 9, 25]", "[2, 4, 6]", "[1, 4, 9, 16, 25, 36]"],
    answer: 0,
    explanation: "The comprehension keeps the even numbers (2, 4, 6) and squares each one.",
  },
  {
    question: "What does this print?",
    code: `counts = {}
for ch in "hello":
    counts[ch] = counts.get(ch, 0) + 1
print(counts["l"], len(counts))`,
    options: ["1 5", "2 4", "2 5", "3 4"],
    answer: 1,
    explanation: "\"hello\" has two l's, and four different letters: h, e, l, o.",
  },
  {
    question: "What does this print?",
    code: `s = "algorithm"
print(s[2:5], s[-3:], s[::3])`,
    options: ["gor thm aot", "gori thm agt", "gor ithm aot", "lgo thm alr"],
    answer: 0,
    explanation: "s[2:5] is indexes 2–4 (\"gor\"), s[-3:] the last three (\"thm\"), and s[::3] every third letter from 0: a, o, t.",
  },
  {
    question: "What does this print?",
    code: `def add(a, b=10):
    return a + b

print(add(5), add(5, 1))`,
    options: ["15 15", "5 6", "15 6", "An error"],
    answer: 2,
    explanation: "Without a second argument b is 10, so add(5) is 15. add(5, 1) uses b = 1.",
  },
  {
    question: "What does this print?",
    code: `i, total = 0, 0
while True:
    i += 1
    if i % 3 == 0:
        continue
    if i > 7:
        break
    total += i
print(total)`,
    options: ["28", "19", "21", "12"],
    answer: 1,
    explanation: "It adds 1, 2, 4, 5 and 7 (skipping 3 and 6, stopping at 8): 19.",
  },
  {
    question: "What does this print?",
    code: `a = [1, 2]
b = a
b += [3]
print(a)`,
    options: ["[1, 2]", "[1, 2, 3]", "[3]", "An error"],
    answer: 1,
    explanation: "b is the same list as a, and += on a list changes it in place.",
  },
  {
    question: "What does this print?",
    code: `class Clicker:
    def __init__(self):
        self.n = 0

    def tick(self):
        self.n += 1
        return self

c = Clicker()
c.tick().tick()
print(c.n)`,
    options: ["0", "1", "2", "An error"],
    answer: 2,
    explanation: "tick returns the object itself, so the second tick() runs on the same Clicker: n goes 0 → 1 → 2.",
  },
  {
    question: "What does this print?",
    code: `def f(n):
    if n <= 1:
        return 1
    return n * f(n - 1)

print(f(5))`,
    options: ["15", "5", "120", "24"],
    answer: 2,
    explanation: "f(5) = 5 × 4 × 3 × 2 × 1 = 120: a recursive factorial.",
  },
  {
    question: "What does this print?",
    code: `pairs = [("b", 2), ("a", 2), ("c", 1)]
print(sorted(pairs, key=lambda p: p[1]))`,
    options: [
      "[('c', 1), ('a', 2), ('b', 2)]",
      "[('c', 1), ('b', 2), ('a', 2)]",
      "[('a', 2), ('b', 2), ('c', 1)]",
      "[('b', 2), ('a', 2), ('c', 1)]",
    ],
    answer: 1,
    explanation: "Sorted by the number only. ('b', 2) and ('a', 2) tie, and Python's sort keeps tied items in their original order.",
  },
  {
    question: "What does this print?",
    code: `seen = set()
repeats = []
for i, x in enumerate([3, 1, 3, 2, 1]):
    if x in seen:
        repeats.append(i)
    seen.add(x)
print(repeats)`,
    options: ["[3, 1]", "[2, 4]", "[0, 1]", "[2, 3, 4]"],
    answer: 1,
    explanation: "The second 3 is at index 2 and the second 1 at index 4. The list records positions, not values.",
  },
];
