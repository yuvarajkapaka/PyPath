import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-how-to-think-like-a-programmer",
  kind: "concept",
  story: { title: "giving directions to a tourist", text: ["A tourist asks how to get to the station. 'Just head over there' doesn't help. 'Walk straight for two blocks, turn left at the bakery, it's the third building on the right' does.", "Thinking like a programmer is getting from the first answer to the second: turning a fuzzy goal into small, exact, ordered steps."] },
  idea: [
    "Programmers solve problems in four moves: **understand** the problem (inputs, output, rules), **try examples by hand**, **spot the pattern** in what you did, then **write the steps** as code.",
    "The examples matter most. Solving 3 or 4 small cases on paper, including weird ones like an empty list, usually shows you the algorithm before you write a line.",
    "Break big problems into smaller ones you already know how to solve. 'Find the second largest' is 'find the largest' plus a small twist.",
  ],
  visual: {
    kind: "frames",
    title: "Finding the largest number, by hand",
    frames: [
      { cells: [4, 9, 2, 7], highlight: [0], pointers: {"best": 0}, caption: "Start: the best so far is the first number, 4." },
      { cells: [4, 9, 2, 7], highlight: [1], pointers: {"best": 1}, caption: "9 beats 4, so best moves to 9." },
      { cells: [4, 9, 2, 7], highlight: [2], pointers: {"best": 1}, caption: "2 doesn't beat 9. Keep 9." },
      { cells: [4, 9, 2, 7], highlight: [3], pointers: {"best": 1}, caption: "7 doesn't beat 9. Done: the answer is 9. That hand-run is the algorithm." },
    ],
  },
  keyPoints: [
    "Before coding, write down the **input**, the **output**, and any **rules** (constraints).",
    "Solve 2–4 small examples **by hand**, including an edge case. Your hand method is the algorithm.",
    "Break the problem into sub-problems you already know.",
    "Get a correct solution first, then make it faster.",
  ],
  mistakes: [
    { title: "Typing before thinking", text: "Jumping into code without a plan leads to patching bugs forever. Five minutes on paper saves thirty in the editor." },
    { title: "Only testing the happy path", text: "Your code works for [4, 9, 2]. What about [], [5] or [-1, -1]? Edge cases are where most bugs hide." },
  ],
  template: {
    title: "the problem-solving checklist",
    code: `# 1. Understand: what goes in, what comes out?
# 2. Examples: solve 2-4 by hand (one edge case!)
# 3. Pattern: what did your hands do each time?
# 4. Code: write those steps
# 5. Test: run your examples, then the edge cases
# 6. Improve: can it do less work?
`,
  },
  quiz: [
    {
      question: "What's the best first step on a new problem?",
      options: ["Start typing code", "Search for the answer", "Work out the input, output and rules", "Optimise for speed"],
      answer: 2,
      explanation: "You can't solve a problem you haven't understood. Inputs, outputs and constraints come first.",
    },
    {
      question: "Why solve examples by hand?",
      options: ["It's required by the judge", "The steps you take by hand show you the algorithm", "It makes code run faster", "It replaces testing"],
      answer: 1,
      explanation: "Watching yourself solve small cases reveals the repeated steps, and those become your loop.",
    },
    {
      question: "What does this print?",
      code: `nums = [4, 9, 2, 7]
best = nums[0]
for x in nums:
    if x > best:
        best = x
print(best)
`,
      options: ["9", "4", "7", "22"],
      answer: 0,
      explanation: "It keeps the biggest value seen so far: the same steps as the hand-run above.",
    },
  ],
};

export default content;
