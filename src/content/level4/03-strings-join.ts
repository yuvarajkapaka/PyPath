import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-strings-join",
  level: 4,
  title: "Strings can't change: use join",
  summary: "Build strings from a list of pieces, and edit them as lists.",
  glyph: "\"\".join",
  topic: "Strings",
  minutes: 13,

  visual: VISUALS["dsa-strings-join"],
  talk: TALKS["dsa-strings-join"],

  idea: {
    text: [
      "Think of a printed name badge. You can read any letter on it, but you can't rub one letter out: to fix a typo you print a whole new badge. Python strings are the same: **immutable**. `s[0] = \"X\"` is an error.",
      "So every `s = s + piece` builds a brand-new string. To build a long string, collect the pieces in a **list** and glue them once at the end with `\"\".join(pieces)`: one pass, O(n).",
      "To edit letters (swap, overwrite, reverse part of a word), turn the string into a list with `list(s)`, change the list, then `\"\".join(chars)` it back.",
    ],
    example: {
      title: "Reading is instant, writing makes a copy",
      text: ["`s[5]` and `len(s)` are O(1), and so is comparing a single character. Slicing `s[a:b]`, `s[::-1]`, `s.upper()` and `+` all build new strings: O(length)."],
    },
  },

  example: {
    intro: "Reading letters, editing through a list, building with join, and turning letters into numbers.",
    code: `word = "level"
print(word[0], word[-1], word[::-1])

# word[0] = "L"            # TypeError: strings can't be changed
chars = list(word)
chars[0] = "L"
print("".join(chars))

pieces = []
for i in range(1, 6):
    pieces.append(str(i * i))
print("-".join(pieces))

print(ord("a"), ord("b"), chr(ord("a") + 2))
print("Race car!".lower(), "a1".isalnum(), "!".isalnum())
`,
    tryThis: ["Join the pieces with `\", \"` instead of `\"-\"`.", "Use `ord(ch) - ord(\"a\")` to turn each letter of `\"cab\"` into 0, 1 or 2."],
  },

  keyPoints: [
    "Strings are immutable: `s[i] = x` raises a TypeError. Every change builds a new string.",
    "Build long strings with a list of pieces and one `\"\".join(pieces)` at the end.",
    "To edit letters, work on `chars = list(s)` and join it back: `\"\".join(chars)`.",
    "`ord(ch)` gives a letter's number and `chr(n)` turns it back. `ord(ch) - ord(\"a\")` maps a–z to 0–25, handy for counting with a list of 26.",
  ],
  mistake: {
    title: "Changing a string in place",
    wrong: `name = "maria"
name[0] = "M"        # TypeError: 'str' object does not support item assignment`,
    right: `name = "maria"
name = "M" + name[1:]          # build a new string
# or: chars = list(name); chars[0] = "M"; name = "".join(chars)`,
    why: "Strings never change after they're made. Build a new one, or edit a list of characters and join it.",
  },

  predict: {
    code: `s = "abc"
t = s
s += "d"
print(t, s)
`,
    options: ["abc abcd", "abcd abcd", "abc abc", "abcd abc"],
    answer: 0,
    explanation: "`s += \"d\"` builds a new string and points `s` at it. `t` still points at the original \"abc\", which can't change.",
  },

  exercises: [
    {
      id: "dsapy-strings-1",
      title: "Palindrome, ignoring the noise",
      difficulty: "easy",
      prompt: [
        "Write `is_palindrome(s)`: True if `s` reads the same forwards and backwards when you **ignore case** and keep only letters and digits.",
        "`\"Race car!\"` → True. `\"Python\"` → False. An empty string counts as a palindrome.",
      ],
      starter: `def is_palindrome(s):
    pass

print(is_palindrome("Race car!"))   # True
print(is_palindrome("Python"))      # False
`,
      tests: `
assert is_palindrome("Race car!") is True, "'Race car!' becomes 'racecar', which is a palindrome: True."
assert is_palindrome("Python") is False, "'python' backwards is 'nohtyp': False."
assert is_palindrome("") is True, "An empty string reads the same both ways: True."
assert is_palindrome("A man, a plan, a canal: Panama") is True, "Ignore spaces, commas and case: True."
assert is_palindrome("0P") is False, "'0p' backwards is 'p0': False. (Digits count as characters.)"
`,
      hints: ["Keep the characters you want: `clean = [ch.lower() for ch in s if ch.isalnum()]`.", "Then `return clean == clean[::-1]`."],
      solution: `def is_palindrome(s):
    clean = [ch.lower() for ch in s if ch.isalnum()]
    return clean == clean[::-1]

print(is_palindrome("Race car!"))   # True
print(is_palindrome("Python"))      # False
`,
    },
    {
      id: "dsapy-strings-2",
      title: "Squeeze the runs",
      difficulty: "medium",
      prompt: [
        "`compress(s)` replaces each run of the same character with the character and the run's length: `\"aaabccdd\"` → `\"a3b1c2d2\"`.",
        "Collect the pieces in a list and `\"\".join` them at the end. An empty string gives an empty string.",
      ],
      starter: `def compress(s):
    pass

print(compress("aaabccdd"))   # a3b1c2d2
`,
      tests: `
assert compress("aaabccdd") == "a3b1c2d2", f"'aaabccdd' should become 'a3b1c2d2', got {compress('aaabccdd')!r}."
assert compress("") == "", "An empty string compresses to an empty string."
assert compress("z") == "z1", "One character: 'z1'."
assert compress("aabbaa") == "a2b2a2", "Runs are counted separately even if the letter comes back: 'a2b2a2'."
assert compress("x" * 12) == "x12", "Counts can have more than one digit: 'x12'."
`,
      hints: [
        "Walk through `s` keeping `run_char` and `count`. When the character changes, append `run_char + str(count)` to `pieces`.",
        "Don't forget the last run after the loop ends, and handle `s == \"\"` first.",
      ],
      solution: `def compress(s):
    if not s:
        return ""
    pieces = []
    run_char, count = s[0], 1
    for ch in s[1:]:
        if ch == run_char:
            count += 1
        else:
            pieces.append(run_char + str(count))
            run_char, count = ch, 1
    pieces.append(run_char + str(count))
    return "".join(pieces)

print(compress("aaabccdd"))   # a3b1c2d2
`,
    },
    {
      id: "dsapy-strings-3",
      title: "Reverse the words",
      difficulty: "tricky",
      prompt: [
        "`reverse_words(s)` returns the words of `s` in reverse order, separated by **single** spaces, with no spaces at the start or end.",
        "`\"  the sky  is blue \"` → `\"blue is sky the\"`. Hint: `split()` with no argument splits on any run of spaces and ignores the ends.",
      ],
      starter: `def reverse_words(s):
    pass

print(reverse_words("  the sky  is blue "))   # blue is sky the
`,
      tests: `
assert reverse_words("  the sky  is blue ") == "blue is sky the", f"Expected 'blue is sky the', got {reverse_words('  the sky  is blue ')!r}."
assert reverse_words("hello") == "hello", "One word stays the same."
assert reverse_words("   ") == "", "Only spaces: the answer is an empty string."
assert reverse_words("a b c") == "c b a", "'a b c' becomes 'c b a'."
`,
      hints: ["`words = s.split()` gives `['the', 'sky', 'is', 'blue']`.", "`\" \".join(reversed(words))` glues them back in reverse with single spaces."],
      solution: `def reverse_words(s):
    words = s.split()
    return " ".join(reversed(words))

print(reverse_words("  the sky  is blue "))   # blue is sky the
`,
    },
  ],

  quiz: [
    {
      question: "What happens with `s = \"cat\"; s[0] = \"b\"`?",
      options: ["s becomes \"bat\"", "A TypeError", "s becomes \"bcat\"", "Nothing happens"],
      answer: 1,
      explanation: "Strings are immutable, so item assignment fails. Build \"b\" + s[1:] instead.",
    },
    {
      question: "What's the best way to build a long string from many pieces?",
      options: ["s = s + piece in a loop", "Append pieces to a list, then \"\".join(pieces)", "Use s.replace() each time", "Use a tuple"],
      answer: 1,
      explanation: "join glues everything in one pass. Adding strings one by one keeps building new strings.",
    },
    {
      question: "What does `ord(\"d\") - ord(\"a\")` give?",
      options: ["\"d\"", "4", "3", "An error"],
      answer: 2,
      explanation: "Letters are consecutive numbers: a, b, c, d → 0, 1, 2, 3 after subtracting ord(\"a\").",
    },
  ],
};

export default lesson;
