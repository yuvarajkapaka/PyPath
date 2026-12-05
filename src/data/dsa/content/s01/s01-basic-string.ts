import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-basic-string",
  kind: "concept",
  story: { title: "a beaded necklace", text: ["A necklace is a row of beads you can count, compare and read in order, but you can't swap a bead without re-threading the whole thing.", "Python strings are like that: a sequence of characters you can index and slice, but they're **immutable**. To 'change' a string you build a new one."] },
  idea: [
    "Strings behave like lists of characters for reading: `s[0]`, `s[-1]`, `s[2:5]`, `len(s)`, `for ch in s`.",
    "They're **immutable**: `s[0] = \"x\"` is an error. To build a string step by step, collect pieces in a list and `\"\".join(pieces)` once at the end. That's O(n); repeated `s += ch` in a loop can be O(n²).",
    "Characters are numbers underneath: `ord(\"a\")` is 97, `chr(98)` is \"b\". That turns letters into array indexes for counting.",
    "Handy tools: `.lower()`, `.isalnum()`, `.isdigit()`, `.split()`, `s[::-1]` (reverse) and `sorted(s)`.",
  ],
  visual: {
    kind: "frames",
    title: "Reading 'level' from both ends",
    frames: [
      { cells: ["l", "e", "v", "e", "l"], highlight: [0, 4], pointers: {"L": 0, "R": 4}, caption: "s[0] == s[4]: both 'l'." },
      { cells: ["l", "e", "v", "e", "l"], highlight: [1, 3], pointers: {"L": 1, "R": 3}, caption: "s[1] == s[3]: both 'e'." },
      { cells: ["l", "e", "v", "e", "l"], highlight: [2], pointers: {"L": 2, "R": 2}, caption: "The pointers meet in the middle: it's a palindrome." },
      { cells: ["l", "e", "v", "e", "l"], dim: [0, 1, 3, 4], caption: "Two pointers, O(n) time, no copy. Strings are read like arrays." },
    ],
  },
  keyPoints: [
    "Index, slice, loop over and measure strings just like lists.",
    "Strings are immutable: build with a list of pieces and `\"\".join(...)`.",
    "`ord`/`chr` convert between characters and numbers (`ord(ch) - ord(\"a\")` gives 0–25).",
    "Two pointers from both ends solve many string problems in O(n).",
  ],
  mistakes: [
    { title: "Trying to change a character", text: "`s[i] = \"x\"` raises a TypeError. Convert to a list, change it, then join it back." },
    { title: "Comparing case-sensitively by accident", text: "\"A\" != \"a\". Use `.lower()` on both sides when case shouldn't matter." },
  ],
  template: {
    title: "string toolkit",
    code: `s = "Hello, World"
clean = "".join(ch.lower() for ch in s if ch.isalnum())   # 'helloworld'
is_pal = clean == clean[::-1]

parts = []
for ch in clean:
    parts.append(ch.upper())
shout = "".join(parts)          # build once: O(n)

idx = ord("c") - ord("a")         # 2
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `s = "python"
print(s[1:4], s[-1])
`,
      options: ["yth n", "pyt n", "ytho n", "yth p"],
      answer: 0,
      explanation: "s[1:4] is indexes 1, 2 and 3 (y, t, h); s[-1] is the last character.",
    },
    {
      question: "What does this print?",
      code: `print(ord("d") - ord("a"), chr(ord("a") + 25))
`,
      options: ["3 z", "4 z", "3 y", "100 z"],
      answer: 0,
      explanation: "d is 3 letters after a; a + 25 is z.",
    },
    {
      question: "What does this print?",
      code: `s = "Race car"
t = "".join(ch.lower() for ch in s if ch.isalnum())
print(t == t[::-1])
`,
      options: ["True", "False", "racecar", "Error"],
      answer: 0,
      explanation: "Cleaning gives \"racecar\", which reads the same backwards.",
    },
  ],
};

export default content;
