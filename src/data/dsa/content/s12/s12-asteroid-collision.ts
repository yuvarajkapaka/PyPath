import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-asteroid-collision",
  story: "Rocks flying along a line: positive ones move right, negative ones left. When two meet, the smaller shatters; equal ones both do.",
  task: [
    "`asteroids[i]` is a size with a direction (sign). All move at the same speed. When a right-mover meets a left-mover, the smaller (by absolute value) explodes; if equal, both explode. Two moving the same way never meet.",
    "Return the asteroids left after all collisions, in order.",
  ],
  examples: [
    { input: "asteroids = [5, 10, -5]", output: "[5, 10]", why: "10 destroys -5: [5, 10]." },
    { input: "asteroids = [8, -8]", output: "[]", why: "Equal sizes: both go." },
    { input: "asteroids = [10, 2, -5]", output: "[10]", why: "-5 breaks 2, then 10 breaks -5: [10]." },
  ],
  constraints: ["2 ≤ n ≤ 10⁵", "asteroids[i] ≠ 0", "|asteroids[i]| ≤ 1000"],
  starter: `def asteroid_collision(asteroids: list[int]) -> list[int]:
    # Return the surviving asteroids in order.
    pass
`,
  judge: {
    mode: "exact",
    fn: "asteroid_collision",
    complexity: "O(n)",
    reference: `def asteroid_collision(asteroids: list[int]) -> list[int]:
    stack = []
    for a in asteroids:
        alive = True
        while alive and a < 0 and stack and stack[-1] > 0:
            if stack[-1] < -a:
                stack.pop()
            elif stack[-1] == -a:
                stack.pop()
                alive = False
            else:
                alive = False
        if alive:
            stack.append(a)
    return stack
`,
    tests: [
      { args: "[5, 10, -5]", visible: true, note: "example 1" },
      { args: "[8, -8]", visible: true, note: "example 2 – equal" },
      { args: "[10, 2, -5]", visible: true, note: "example 3 – chain" },
      { args: "[-2, -1, 1, 2]", note: "moving apart" },
      { args: "[1, -2, -2, -2]", note: "left-movers win" },
      { args: "[-1, 3, -3, 2]", note: "one pair cancels" },
      { args: "[1, 2, 3, -10, 4]", note: "a big left-mover" },
      { args: "[5, -1, 5, -1]", note: "small left-movers die" },
      { gen: "args = ([1] * 99999 + [-1000],)", large: true, note: "100,000 asteroids, one big left-mover" },
      { gen: "args = ([random.choice([-1, 1]) * random.randint(1, 1000) for _ in range(10**5)],)", large: true, note: "100,000 random asteroids" },
    ],
  },
  hints: [
    "Only a right-mover followed later by a left-mover can collide. Which right-mover does a new left-mover hit first?",
    "The most recent surviving one: a stack. For each left-mover, keep popping smaller right-movers off the top; stop if the top is bigger (it dies) or equal (both die).",
    "for a in asteroids:\n    while a < 0 and stack and stack[-1] > 0:\n        smaller top: pop and continue\n        equal: pop; a dies\n        bigger: a dies\n    if a survives: push",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Simulate: find the first adjacent right/left pair, resolve it, and start again until no pair remains."],
      code: `def asteroid_collision(asteroids: list[int]) -> list[int]:
    a = list(asteroids)
    changed = True
    while changed:
        changed = False
        for i in range(len(a) - 1):
            if a[i] > 0 and a[i + 1] < 0:
                if a[i] > -a[i + 1]:
                    del a[i + 1]
                elif a[i] < -a[i + 1]:
                    del a[i]
                else:
                    del a[i:i + 2]
                changed = True
                break
    return a
`,
      time: "O(n²)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Stack of survivors.** A left-mover fights the stack top until it dies or nothing it can hit is left; each asteroid is pushed and popped at most once."],
      code: `def asteroid_collision(asteroids: list[int]) -> list[int]:
    stack = []
    for a in asteroids:
        alive = True
        while alive and a < 0 and stack and stack[-1] > 0:
            if stack[-1] < -a:
                stack.pop()
            elif stack[-1] == -a:
                stack.pop()
                alive = False
            else:
                alive = False
        if alive:
            stack.append(a)
    return stack
`,
      time: "O(n)",
      space: "O(n)",
      why: "One pass.",
    },
  ],
  vizInput: "[10, 2, -5]",
};

export default content;
