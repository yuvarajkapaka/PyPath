import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-programming-and-what-are-computers",
  kind: "concept",
  story: { title: "the world's fastest, most literal assistant", text: ["Imagine an assistant who can do a billion simple tasks a second but understands nothing. Tell them 'make tea' and they freeze. Tell them 'fill the kettle, switch it on, wait for the click, pour onto the tea bag' and they do it perfectly, every time.", "That's a computer. Programming is writing those exact, step-by-step instructions."] },
  idea: [
    "A computer has three main parts you care about: a **processor (CPU)** that follows instructions, **memory (RAM)** that holds the data it's working on, and **storage** that keeps files when the power is off.",
    "Memory is a long row of numbered boxes. A variable like `score = 42` is a label on one of those boxes. A list is a run of boxes side by side, which is why `nums[3]` is instant: the computer jumps straight to box 3.",
    "A **program** is a list of instructions. Python reads your code and turns it into those simple steps for you.",
  ],
  visual: {
    kind: "frames",
    title: "Memory as a row of boxes",
    frames: [
      { cells: ["", "", "", "", ""], caption: "Memory is a row of numbered boxes, empty for now." },
      { cells: [42, "", "", "", ""], highlight: [0], pointers: {"score": 0}, caption: "score = 42 puts 42 in a box and labels it score." },
      { cells: [42, 7, 3, 9, ""], highlight: [1, 2, 3], pointers: {"score": 0, "nums": 1}, caption: "nums = [7, 3, 9] uses boxes side by side." },
      { cells: [42, 7, 3, 9, ""], highlight: [3], pointers: {"nums[2]": 3}, caption: "nums[2] jumps straight to the third box: no searching needed." },
    ],
  },
  keyPoints: [
    "The **CPU** runs instructions, **RAM** holds the data you're working on, and **storage** keeps it when the power is off.",
    "Memory is a row of numbered boxes, so reaching any position of a list by index is instant.",
    "Computers are fast but completely literal: they do exactly what you write, mistakes included.",
    "Programming is breaking a task into steps small and exact enough for a computer to follow.",
  ],
  mistakes: [
    { title: "Assuming the computer 'knows what you mean'", text: "It doesn't. `\"5\" + \"5\"` is `\"55\"`, not `10`, because you gave it text, not numbers." },
    { title: "Thinking fast means any approach is fine", text: "A billion steps a second sounds huge, until an O(n²) loop on a million items needs a trillion steps." },
  ],
  template: {
    title: "instructions, step by step",
    code: `# A program is exact steps, in order.
prices = [120, 45, 300]      # data in memory
total = 0                    # a labelled box
for p in prices:             # repeat a step
    total += p
print(total)                 # show the result
`,
    note: "Every program in this track is built from these pieces: data, variables, steps, repetition and output.",
  },
  quiz: [
    {
      question: "Which part of a computer follows the program's instructions?",
      options: ["The CPU", "The monitor", "Storage", "The keyboard"],
      answer: 0,
      explanation: "The processor (CPU) runs the instructions; memory holds the data it's using.",
    },
    {
      question: "Why is `nums[500]` just as fast as `nums[0]`?",
      options: ["Python caches the list", "List items sit side by side, so the position can be computed directly", "It isn't; it's 500 times slower", "Lists are sorted"],
      answer: 1,
      explanation: "The computer works out the address of box 500 directly. There's no walking from the start.",
    },
    {
      question: "What does this print?",
      code: `a = "5"
b = "5"
print(a + b)
`,
      options: ["55", "10", "5 5", "Error"],
      answer: 0,
      explanation: "They're strings, so + joins them. The computer did exactly what was written.",
    },
  ],
};

export default content;
