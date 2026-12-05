import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-flowcharts-and-pseudocode",
  kind: "concept",
  story: { title: "a recipe card", text: ["A recipe doesn't care which pan you own or which brand of flour you buy. 'Mix flour and eggs. If the batter is too thick, add milk. Bake for 20 minutes.' Any cook, in any kitchen, can follow it.", "Pseudocode and flowcharts are recipes for programs: the steps and decisions, without worrying about the exact syntax of a language."] },
  idea: [
    "**Pseudocode** is plain-language code: `if the number is even, add it to the total`. It lets you get the logic right before fighting with brackets and colons.",
    "A **flowchart** draws the same thing: ovals for start and end, rectangles for actions, diamonds for yes/no decisions, and arrows for the order.",
    "In interviews, explaining your approach in pseudocode first shows the interviewer your thinking, and catches logic mistakes early.",
  ],
  visual: {
    kind: "frames",
    title: "A flowchart for 'is n even?'",
    frames: [
      { cells: ["Start", "Read n", "n % 2 == 0?", "Print"], highlight: [0], caption: "Oval: the program starts." },
      { cells: ["Start", "Read n", "n % 2 == 0?", "Print"], highlight: [1], dim: [0], caption: "Rectangle: an action. Read the number n." },
      { cells: ["Start", "Read n", "n % 2 == 0?", "Print"], highlight: [2], dim: [0, 1], caption: "Diamond: a decision with two exits, yes and no." },
      { cells: ["Start", "Read n", "n % 2 == 0?", "Print"], highlight: [3], dim: [0, 1, 2], caption: "Yes → print 'even'. No → print 'odd'. Then the oval at the end." },
    ],
  },
  keyPoints: [
    "Pseudocode is logic in plain language, free of syntax.",
    "Flowchart shapes: **oval** start/end, **rectangle** action, **diamond** decision, **arrows** for order.",
    "Every diamond needs two labelled exits: yes and no.",
    "Turning pseudocode into Python is mostly translation: `repeat for each` becomes `for`, `if … otherwise` becomes `if/else`.",
  ],
  mistakes: [
    { title: "Pseudocode that's really just code", text: "If you're worrying about colons and brackets, you're writing code. Keep it plain." },
    { title: "Steps that are too vague", text: "'Find the answer' isn't a step. Each line should be something you could do by hand." },
  ],
  template: {
    title: "pseudocode → Python",
    code: `# PSEUDOCODE
# total = 0
# for each number in the list:
#     if the number is even: add it to total
# show total

total = 0
for x in nums:
    if x % 2 == 0:
        total += x
print(total)
`,
  },
  quiz: [
    {
      question: "Which flowchart shape is used for a yes/no decision?",
      options: ["Oval", "Rectangle", "Diamond", "Arrow"],
      answer: 2,
      explanation: "Diamonds are decisions, with one exit for yes and one for no.",
    },
    {
      question: "Why write pseudocode before code?",
      options: ["Computers can run pseudocode", "To get the logic right without fighting syntax", "It's faster than Python", "Judges require it"],
      answer: 1,
      explanation: "Getting the logic right first makes the code part mostly translation.",
    },
    {
      question: "What does this print?",
      code: `total = 0
for x in [3, 4, 5, 6]:
    if x % 2 == 0:
        total += x
print(total)
`,
      options: ["10", "18", "8", "4"],
      answer: 0,
      explanation: "Only the even numbers, 4 and 6, are added: 4 + 6 = 10.",
    },
  ],
};

export default content;
