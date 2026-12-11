import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-reverse-a-stack",
  story: "Flipping a stack of plates using nothing but your two hands and the counter: one plate off, flip the rest, slide that plate to the bottom.",
  task: [
    "`stack` is a list whose **last item is the top**. Reverse it using recursion (no extra list or loop over indexes) and return it.",
    "Only use stack moves: `append` (push), `pop()` and checking whether it's empty.",
  ],
  examples: [
    { input: "stack = [4, 1, 3, 2] (top is 2)", output: "[2, 3, 1, 4]", why: "The top becomes 4." },
    { input: "stack = [1]", output: "[1]", why: "One plate: nothing to flip." },
    { input: "stack = []", output: "[]", why: "Empty." },
  ],
  constraints: ["0 ≤ n ≤ 300"],
  starter: `def reverse_stack(stack: list[int]) -> list[int]:
    # Reverse the stack with recursion and return it.
    pass
`,
  judge: {
    mode: "exact",
    fn: "reverse_stack",
    complexity: "O(n²)",
    reference: `def reverse_stack(stack: list[int]) -> list[int]:
    def insert_at_bottom(x: int) -> None:
        if not stack:
            stack.append(x)
            return
        top = stack.pop()
        insert_at_bottom(x)
        stack.append(top)

    def reverse() -> None:
        if not stack:
            return
        top = stack.pop()
        reverse()  # reverse what's left
        insert_at_bottom(top)  # the old top goes to the bottom

    reverse()
    return stack
`,
    tests: [
      { args: "[4, 1, 3, 2]", visible: true, note: "example 1" },
      { args: "[1]", visible: true, note: "example 2" },
      { args: "[]", visible: true, note: "example 3" },
      { args: "[1, 2]", note: "two items" },
      { args: "[5, 5, 5]", note: "all equal" },
      { args: "[3, 2, 1]", note: "three items" },
      { args: "[-1, 0, 1, -2]", note: "negatives" },
      { args: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]", note: "ten items" },
      { gen: "args = (list(range(300)),)", large: true, note: "300 items" },
    ],
  },
  hints: [
    "If you could reverse everything below the top plate, where would the top plate need to go?",
    "Pop the top, reverse the rest recursively, then put the old top at the **bottom**. Putting something at the bottom is a second recursion: pop everything off, push it, push everything back.",
    "def reverse():\n    if empty: return\n    top = pop(); reverse(); insert_at_bottom(top)\ndef insert_at_bottom(x):\n    if empty: push(x); return\n    t = pop(); insert_at_bottom(x); push(t)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Pop everything into a second list, which comes out reversed."],
      code: `def reverse_stack(stack: list[int]) -> list[int]:
    other = []
    while stack:
        other.append(stack.pop())
    stack.extend(other)
    return stack
`,
      time: "O(n)",
      space: "O(n)",
      why: "Fast, but uses an extra stack: the exercise asks for recursion only.",
    },
    {
      name: "Optimal",
      idea: ["**Two recursions.** `reverse` pops the top and recurses; `insert_at_bottom` pushes it under everything else. The call stack does the holding."],
      code: `def reverse_stack(stack: list[int]) -> list[int]:
    def insert_at_bottom(x: int) -> None:
        if not stack:
            stack.append(x)
            return
        top = stack.pop()
        insert_at_bottom(x)
        stack.append(top)

    def reverse() -> None:
        if not stack:
            return
        top = stack.pop()
        reverse()  # reverse what's left
        insert_at_bottom(top)  # the old top goes to the bottom

    reverse()
    return stack
`,
      time: "O(n²)",
      space: "O(n) call stack",
      why: "A classic exercise in trusting recursion: assume the smaller call works and only handle one item.",
    },
  ],
  vizInput: "[4, 1, 3, 2]",
};

export default content;
