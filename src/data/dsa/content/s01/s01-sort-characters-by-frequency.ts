import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-sort-characters-by-frequency",
  story: "Arranging a word's letter tiles so the most common letters come first.",
  task: [
    "Given a string `s`, return it rearranged so characters appear in **decreasing order of how often they occur**. Equal characters stay together.",
    "If two characters occur equally often, put the one with the smaller character code first (`\"A\" < \"a\"`, digits before letters).",
  ],
  examples: [
    { input: "s = \"tree\"", output: "'eert'", why: "e appears twice; r and t once each, so r comes before t." },
    { input: "s = \"cccaaa\"", output: "'aaaccc'", why: "a and c tie with three each; a is smaller." },
    { input: "s = \"Aabb\"", output: "'bbAa'", why: "b twice, then A before a (capitals have smaller codes)." },
  ],
  constraints: ["1 ≤ len(s) ≤ 5 × 10⁵", "letters and digits"],
  starter: `def frequency_sort(s: str) -> str:
    # Most frequent characters first; ties by smaller character.
    pass
`,
  judge: {
    mode: "exact",
    fn: "frequency_sort",
    complexity: "O(n log k)",
    reference: `def frequency_sort(s: str) -> str:
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    order = sorted(counts, key=lambda ch: (-counts[ch], ch))
    return "".join(ch * counts[ch] for ch in order)
`,
    tests: [
      { args: "\"tree\"", visible: true, note: "example 1" },
      { args: "\"cccaaa\"", visible: true, note: "example 2 – a tie" },
      { args: "\"Aabb\"", visible: true, note: "example 3 – capitals" },
      { args: "\"z\"", note: "one character" },
      { args: "\"abc\"", note: "all tie" },
      { args: "\"2a554442\"", note: "digits and letters" },
      { args: "\"bbbbbbbbbba\"", note: "one dominant letter" },
      { args: "\"loveleetcode\"", note: "a mixed word" },
      { gen: "import string\nalpha = string.ascii_letters + string.digits\nargs = (\"\".join(random.choice(alpha) for _ in range(5 * 10**5)),)", large: true, note: "500,000 characters" },
    ],
  },
  hints: [
    "Count each character first. Then it's a sorting problem, but on the distinct characters, not the whole string.",
    "Sort the distinct characters by `(-count, char)`, then build the answer with `char * count` for each.",
    "counts = count each character\norder = distinct characters sorted by (-count, character)\nreturn join(ch * counts[ch] for ch in order)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort every character of the string by (its count, itself), computing counts with `s.count(ch)`."],
      code: `def frequency_sort(s: str) -> str:
    return "".join(sorted(s, key=lambda ch: (-s.count(ch), ch)))
`,
      time: "O(n²): `s.count` scans the string for every character",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Count once with a dict, then sort all n characters by `(-count, char)`."],
      code: `def frequency_sort(s: str) -> str:
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    return "".join(sorted(s, key=lambda ch: (-counts[ch], ch)))
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Counting once removes the n² part.",
    },
    {
      name: "Optimal",
      idea: ["Sort only the **distinct** characters (at most 62 here), then expand each with `ch * count`.", "(A bucket sort by count gets the same O(n) without any sort.)"],
      code: `def frequency_sort(s: str) -> str:
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    order = sorted(counts, key=lambda ch: (-counts[ch], ch))
    return "".join(ch * counts[ch] for ch in order)
`,
      time: "O(n + k log k), effectively O(n)",
      space: "O(n) for the answer",
      why: "Sorting 62 keys instead of 500,000 characters.",
    },
  ],
  vizInput: "\"tree\"",
};

export default content;
