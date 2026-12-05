import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-reverse-a-string-ii",
  story: "Reading a word in a mirror: the letters come out last-to-first.",
  task: [
    "Given a list of single characters `s`, reverse it **in place** and return nothing.",
    "Use O(1) extra memory: swap the characters inside the list you were given.",
  ],
  examples: [
    { input: "s = [\"h\", \"e\", \"l\", \"l\", \"o\"]", output: "['o', 'l', 'l', 'e', 'h']", why: "It becomes o, l, l, e, h." },
    { input: "s = [\"a\", \"b\"]", output: "['b', 'a']", why: "Two letters swap." },
    { input: "s = [\"x\"]", output: "['x']", why: "One letter stays put." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁶", "each item is one printable character"],
  starter: `def reverse_string(s: list[str]) -> None:
    # Reverse the list of characters in place.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "reverse_string",
    arg: 0,
    complexity: "O(n)",
    reference: `def reverse_string(s: list[str]) -> None:
    left, right = 0, len(s) - 1
    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1
`,
    tests: [
      { args: "[\"h\", \"e\", \"l\", \"l\", \"o\"]", visible: true, note: "example 1" },
      { args: "[\"a\", \"b\"]", visible: true, note: "example 2" },
      { args: "[\"x\"]", visible: true, note: "example 3 – one letter" },
      { args: "list(\"racecar\")", note: "a palindrome" },
      { args: "list(\"abcd\")", note: "even length" },
      { args: "list(\"A man\")", note: "spaces and capitals" },
      { args: "list(\"!?.,\")", note: "punctuation" },
      { gen: "args = ([chr(97 + random.randrange(26)) for _ in range(10**6)],)", large: true, note: "a million characters" },
    ],
  },
  hints: [
    "Same as reversing an array.",
    "Two pointers from both ends, swapping as they move inward.",
    "left, right = 0, len(s) - 1\nwhile left < right:\n    swap s[left], s[right]\n    left += 1; right -= 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the reversed list back with slice assignment."],
      code: `def reverse_string(s: list[str]) -> None:
    s[:] = s[::-1]
`,
      time: "O(n)",
      space: "O(n) for the copy",
    },
    {
      name: "Optimal",
      idea: ["Two pointers swap from the outside in."],
      code: `def reverse_string(s: list[str]) -> None:
    left, right = 0, len(s) - 1
    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1
`,
      time: "O(n)",
      space: "O(1)",
      why: "Meets the O(1)-memory rule.",
    },
  ],
  vizInput: "[\"h\", \"e\", \"l\", \"l\", \"o\"]",
};

export default content;
