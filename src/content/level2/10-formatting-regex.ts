import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "formatting-regex",
  level: 2,
  title: "String formatting & regex",
  summary: "Neat output with format specs, and pattern search with re.",
  glyph: "re",
  topic: "Strings",
  minutes: 16,
  depth: "outline",

  visual: VISUALS["formatting-regex"],
  talk: TALKS["formatting-regex"],

  idea: {
    text: [
      "f-strings can do more than insert values. After a colon you add a **format**: `{price:.2f}` shows 2 decimals, `{n:,}` adds commas, and `{name:<10}` pads to a width of 10.",
      "**Regular expressions** (the `re` module) find *patterns* in text, like every phone number or PIN code. `re.findall(r\"\\d+\", text)` finds every run of digits.",
    ],
    example: {
      title: "Spotting the OTP",
      text: ["Your phone finds the 6-digit OTP in an SMS full of words. It doesn't know the number in advance. It looks for a pattern, \"six digits in a row\". That's what regex does."],
    },
  },

  example: {
    intro: "A lined-up bill row, big numbers and percentages, then three regex tools on an SMS.",
    code: `import re

item, price, qty = "Paneer Tikka", 249.5, 3
print(f"{item:<14}|{qty:^5}|{price * qty:>10.2f}")
print(f"Population: {1428627663:,}")
print(f"Pass rate: {0.873:.1%}")

sms = "Your OTP is 482915. Call 98450 12345 for help. Ref 77."
print(re.findall(r"\\d+", sms))
print(re.search(r"\\b\\d{6}\\b", sms).group())
print(re.sub(r"\\d", "*", "Card 4111-2222"))
`,
  },

  keyPoints: [
    "After the `:` in an f-string: `.2f` for decimals, `,` for thousands, `%` for percent, and `<` `^` `>` with a width to align.",
    "In regex, `\\d` is a digit, `\\w` a letter, digit or underscore, `\\s` a space. `+` means one or more, and `{6}` means exactly six.",
    "`re.findall` returns every match, `re.search` finds the first one (or None), and `re.sub` replaces matches. Write patterns as raw strings: `r\"...\"`.",
  ],
  mistake: {
    title: "Forgetting that . means \"any character\"",
    wrong: `import re
print(re.findall("Rs.5", "Rs 5, Rs.5, Rs-5"))
# ['Rs 5', 'Rs.5', 'Rs-5']`,
    right: `import re
print(re.findall(r"Rs\\.5", "Rs 5, Rs.5, Rs-5"))
# ['Rs.5']`,
    why: "In regex, `.` matches *any* character. Put a backslash before it, `\\.`, to match a real dot, and use a raw string `r\"...\"` so Python leaves the backslash alone.",
  },

  predict: {
    code: `print(f"[{7:03}] [{3.14159:.1f}] [{'hi':>4}]")
`,
    options: ["[007] [3.1] [  hi]", "[7] [3.14159] [hi]", "[700] [3.1] [hi  ]", "[007] [3.14] [  hi]"],
    answer: 0,
    explanation: "`03` pads with zeros to width 3, `.1f` keeps one decimal, and `>4` right-aligns \"hi\" in a width of 4.",
  },

  exercises: [
    {
      id: "regex-1",
      title: "Price tags",
      difficulty: "easy",
      prompt: [
        "Write `price_tag(amount)` that returns the amount with commas and exactly 2 decimals, after `Rs `.",
        "`price_tag(12345.5)` → `\"Rs 12,345.50\"`",
      ],
      starter: `def price_tag(amount):
    # Use an f-string with the format ,.2f
    pass

print(price_tag(12345.5))
`,
      tests: `
assert price_tag(12345.5) == "Rs 12,345.50", f"price_tag(12345.5) should be 'Rs 12,345.50', but you returned {price_tag(12345.5)!r}."
assert price_tag(99) == "Rs 99.00", f"price_tag(99) should be 'Rs 99.00', but you returned {price_tag(99)!r}."
assert price_tag(1000000) == "Rs 1,000,000.00", f"price_tag(1000000) should be 'Rs 1,000,000.00', but you returned {price_tag(1000000)!r}."
`,
      hints: ["The format goes after a colon: `{amount:...}`.", "`return f\"Rs {amount:,.2f}\"`"],
      solution: `def price_tag(amount):
    return f"Rs {amount:,.2f}"

print(price_tag(12345.5))
`,
    },
    {
      id: "regex-2",
      title: "Find the PIN codes",
      difficulty: "medium",
      prompt: [
        "Indian PIN codes have exactly 6 digits. Write `find_pincodes(text)` that returns a list of every 6-digit number in the text.",
        "Don't match pieces of longer numbers: use `\\b` (a word boundary) on both sides.",
      ],
      starter: `import re

def find_pincodes(text):
    # Use re.findall with a pattern for exactly 6 digits
    pass

print(find_pincodes("Send to 560001 or 110020, not 12345 or 1234567"))
`,
      tests: `
_got = find_pincodes("Send to 560001 or 110020, not 12345 or 1234567")
assert _got == ["560001", "110020"], f"Expected ['560001', '110020'], but you returned {_got!r}. Use \\\\b on both sides so 1234567 doesn't match."
assert find_pincodes("No codes here") == [], "Text without PIN codes should give []."
assert find_pincodes("400050") == ["400050"], "A PIN code alone should be found."
`,
      hints: ["`\\d{6}` means exactly six digits.", "`return re.findall(r\"\\b\\d{6}\\b\", text)`"],
      solution: `import re

def find_pincodes(text):
    return re.findall(r"\\b\\d{6}\\b", text)

print(find_pincodes("Send to 560001 or 110020, not 12345 or 1234567"))
`,
    },
    {
      id: "regex-3",
      title: "Valid mobile number?",
      difficulty: "tricky",
      prompt: [
        "Write `is_valid_mobile(text)` that returns True only for an Indian mobile number:",
        "10 digits, starting with 6, 7, 8 or 9. It may start with `+91`, with or without one space after it. Nothing else is allowed.",
        "Use `re.fullmatch(pattern, text)`: it only matches if the **whole** text fits.",
      ],
      starter: `import re

def is_valid_mobile(text):
    # Return True or False
    pass

for n in ["9845012345", "+91 9845012345", "5845012345", "98450 12345"]:
    print(n, is_valid_mobile(n))
`,
      tests: `
_cases = [("9845012345", True), ("+91 9845012345", True), ("+919845012345", True), ("7012345678", True),
          ("5845012345", False), ("98450 12345", False), ("98450123456", False), ("+91-9845012345", False), ("984501234", False)]
for _t, _want in _cases:
    _got = is_valid_mobile(_t)
    assert bool(_got) is _want and isinstance(_got, bool), f"is_valid_mobile({_t!r}) should return {_want}, but you returned {_got!r}."
`,
      hints: [
        "The pattern is: optional `(\\+91 ?)?`, then `[6-9]`, then `\\d{9}`.",
        "`return re.fullmatch(r\"(\\+91 ?)?[6-9]\\d{9}\", text) is not None`",
      ],
      solution: `import re

def is_valid_mobile(text):
    return re.fullmatch(r"(\\+91 ?)?[6-9]\\d{9}", text) is not None

for n in ["9845012345", "+91 9845012345", "5845012345", "98450 12345"]:
    print(n, is_valid_mobile(n))
`,
    },
  ],

  quiz: [
    {
      question: "What does `f\"{2/3:.2f}\"` give?",
      options: ["0.67", "0.66", "0.6666", "2/3"],
      answer: 0,
      explanation: "`.2f` rounds to two decimal places: 0.666… becomes 0.67.",
    },
    {
      question: "In a regex, what does `\\d+` match?",
      options: ["The letter d", "One or more digits in a row", "Exactly one digit", "Any character"],
      answer: 1,
      explanation: "`\\d` is any digit and `+` means \"one or more\".",
    },
    {
      question: "What does `re.search` return when nothing matches?",
      options: ["An empty string", "None", "False", "It raises an error"],
      answer: 1,
      explanation: "No match gives None, so check `if match:` before calling `.group()`.",
    },
  ],
};

export default lesson;
