import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s04",
  kind: "concept",
  story: { title: "Odometer readings on a road trip", text: ["On a road trip you note the odometer at every town. To know how far it is from town 3 to town 7, you don't add up every stretch of road: you subtract the two readings.", "Now someone asks 'between which two towns did we drive exactly 100 km?'. For each new reading you only need to know: **have I written down a reading exactly 100 km smaller?** A notebook you can search instantly (a dict) answers that in one step."] },
  idea: [
    "A **prefix sum** is the running total up to each position: `P[0] = 0`, `P[i+1] = P[i] + nums[i]`. The sum of any subarray `nums[i..j]` is then `P[j+1] − P[i]`, just like subtracting two odometer readings.",
    "So 'a subarray ending here sums to k' means 'some earlier prefix equals `current − k`'. Keep a dict of the prefixes seen so far. To **count** subarrays, store how many times each prefix appeared. To find the **longest**, store the **first** index where each prefix appeared, since the earliest start gives the longest subarray.",
    "This works with negative numbers, where a sliding window doesn't (adding an item can make the sum go down). The same trick works for XOR, because `a ^ b ^ b == a`: a subarray's XOR is `prefix_j ^ prefix_i`. And a plain **set** answers 'is x present?' in O(1), which is all Longest Consecutive Sequence needs.",
  ],
  visual: {
    kind: "frames",
    title: "Count subarrays with sum k = 3 in [1, 2, 1, 2]",
    frames: [
      { cells: [0], highlight: [0], caption: "Prefix sums so far: just the empty prefix, 0. seen = {0: 1}." },
      { cells: [0, 1], highlight: [1], caption: "Add 1: prefix 1. Is 1 − 3 = −2 in seen? No. seen = {0: 1, 1: 1}." },
      { cells: [0, 1, 3], highlight: [0, 2], caption: "Add 2: prefix 3. 3 − 3 = 0 was seen once, so [1, 2] sums to 3. count = 1." },
      { cells: [0, 1, 3, 4], highlight: [1, 3], caption: "Add 1: prefix 4. 4 − 3 = 1 was seen once, so [2, 1] sums to 3. count = 2." },
      { cells: [0, 1, 3, 4, 6], highlight: [2, 4], caption: "Add 2: prefix 6. 6 − 3 = 3 was seen once, so [1, 2] (the last two) sums to 3. count = 3." },
    ],
  },
  keyPoints: [
    "Subarray sum = difference of two prefix sums. 'Sum equals k' ⇔ an earlier prefix equals `current − k`.",
    "**Counting** subarrays: dict prefix → how many times seen, starting with `{0: 1}`.",
    "**Longest** subarray: dict prefix → first index seen, starting with `{0: -1}`. Never overwrite an earlier index.",
    "XOR works the same way: look up `current ^ k`.",
    "A set gives O(1) membership. Start counting a consecutive run only at numbers whose predecessor isn't in the set.",
  ],
  mistakes: [
    { title: "Forgetting the empty prefix", text: "Without `{0: 1}` (or `{0: -1}`), subarrays that start at index 0 are never counted." },
    { title: "Updating the dict before the lookup", text: "Look up `current − k` first, then add `current`. Otherwise when k = 0 an empty subarray gets counted." },
    { title: "Using a sliding window with negatives", text: "Shrinking the window when the sum is too big only works if all numbers are positive. These problems allow negatives, so use prefix sums." },
    { title: "Overwriting the first index", text: "For the longest subarray, store a prefix's index only the first time you see it, because a later index gives a shorter subarray." },
  ],
  template: {
    title: "prefix sums + dict",
    code: `def count_subarrays_with_sum(nums, k):
    seen = {0: 1}          # prefix value -> how many times seen
    prefix = count = 0
    for x in nums:
        prefix += x
        count += seen.get(prefix - k, 0)   # earlier prefixes that make a sum of k
        seen[prefix] = seen.get(prefix, 0) + 1
    return count
`,
    note: "For the longest subarray, store `seen.setdefault(prefix, i)` and track `i - seen[prefix - k]` instead.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `nums = [3, 1, 2]
P = [0]
for x in nums:
    P.append(P[-1] + x)
print(P[3] - P[1])
`,
      options: ["3", "6", "4", "2"],
      answer: 0,
      explanation: "P is [0, 3, 4, 6]. P[3] − P[1] = 6 − 3 = 3, the sum of nums[1..2] = 1 + 2.",
    },
    {
      question: "Why does the counting dict start as `{0: 1}`?",
      options: ["To avoid a KeyError", "So a subarray starting at index 0 is counted when the prefix itself equals k", "Because 0 is always in the list", "It makes the code faster"],
      answer: 1,
      explanation: "The empty prefix (sum 0, before index 0) is a real starting point.",
    },
    {
      question: "Longest Consecutive Sequence: when should you start counting a run at value x?",
      options: ["For every x", "Only when x + 1 is in the set", "Only when x − 1 is **not** in the set", "Only for the smallest value"],
      answer: 2,
      explanation: "If x − 1 is present, x is in the middle of a run that's counted from its start. Starting only at run starts keeps the total work O(n).",
    },
  ],
  guide: {
    intro: "All five problems use a dict or set to turn 'search the past' into one O(1) lookup.",
    groups: [
      { technique: "A set of values", problems: [
        { id: "s04-longest-consecutive-sequence-in-an-array", tip: "Put everything in a set. From each x where `x - 1` isn't in the set, count up x, x+1, x+2… while they're present." },
      ] },
      { technique: "Prefix sums + dict", problems: [
        { id: "s04-longest-subarray-with-sum-k", tip: "Dict prefix → **first** index (start `{0: -1}`). At index i, if `prefix - k` was seen, the length is `i - seen[prefix - k]`." },
        { id: "s04-largest-subarray-with-sum-0", tip: "Same as above with k = 0: two equal prefixes mean the items between them sum to 0." },
        { id: "s04-count-subarrays-with-given-sum", tip: "Dict prefix → count (start `{0: 1}`); add `seen[prefix - k]` at every step (the template)." },
        { id: "s04-count-subarrays-with-given-xor-k", tip: "The same with XOR: keep a running XOR and add `seen[px ^ k]`." },
      ] },
    ],
  },
};

export default content;
