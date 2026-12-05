import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-flood-fill-algorithm",
  story: "The paint-bucket tool: click a pixel and the whole same-coloured area around it changes colour.",
  task: [
    "Starting from pixel `(sr, sc)`, recolour it and every pixel connected to it **4-directionally** with the **same original colour** to `color`. Return the new image (you may change it in place).",
    "Grids can be large: Python allows only about 1000 nested calls, so prefer BFS or an explicit stack over recursion.",
  ],
  examples: [
    { input: "image = [[1, 1, 1], [1, 1, 0], [1, 0, 1]], sr = 1, sc = 1, color = 2", output: "[[2, 2, 2], [2, 2, 0], [2, 0, 1]]", why: "The connected 1s become 2; the bottom-right 1 isn't connected." },
    { input: "image = [[0, 0, 0], [0, 0, 0]], sr = 0, sc = 0, color = 0", output: "[[0, 0, 0], [0, 0, 0]]", why: "Nothing changes." },
    { input: "image = [[5]], sr = 0, sc = 0, color = 9", output: "[[9]]", why: "One pixel: [[9]]." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 300", "0 ≤ colours ≤ 2¹⁶"],
  starter: `def flood_fill(image: list[list[int]], sr: int, sc: int, color: int) -> list[list[int]]:
    # Return the image after the paint-bucket fill.
    pass
`,
  judge: {
    mode: "exact",
    fn: "flood_fill",
    complexity: "O(rows · cols)",
    reference: `def flood_fill(image: list[list[int]], sr: int, sc: int, color: int) -> list[list[int]]:
    old = image[sr][sc]
    if old == color:
        return image
    R, C = len(image), len(image[0])
    image[sr][sc] = color
    stack = [(sr, sc)]
    while stack:
        y, x = stack.pop()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and image[ny][nx] == old:
                image[ny][nx] = color  # recolouring doubles as 'visited'
                stack.append((ny, nx))
    return image
`,
    tests: [
      { args: "[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2", visible: true, note: "example 1" },
      { args: "[[0, 0, 0], [0, 0, 0]], 0, 0, 0", visible: true, note: "example 2 – same colour" },
      { args: "[[5]], 0, 0, 9", visible: true, note: "example 3" },
      { args: "[[0, 0], [0, 1]], 1, 1, 7", note: "a single different pixel" },
      { args: "[[2, 2, 2], [2, 3, 2], [2, 2, 2]], 0, 0, 3", note: "a ring around a hole" },
      { args: "[[1, 2, 1]], 0, 0, 5", note: "neighbours of another colour" },
      { args: "[[0, 0, 0], [0, 0, 0]], 1, 2, 4", note: "everything changes" },
      { gen: "grid = [[1 if random.random() < 0.6 else 0 for _ in range(300)] for _ in range(300)]\nargs = (grid, 150, 150, 7)", large: true, note: "300 × 300 random" },
      { gen: "args = ([[0] * 300 for _ in range(300)], 0, 0, 1)", large: true, note: "300 × 300, one colour" },
    ],
  },
  hints: [
    "It's a traversal over pixels with the original colour.",
    "Remember the original colour first. If it already equals `color`, return immediately (otherwise the fill never 'finishes'). Then flood with a stack, recolouring as you go.",
    "old = image[sr][sc]; if old == color: return image\nrecolour start; stack = [start]\npop; for each 4-neighbour with colour old: recolour and push",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Flood fill where recolouring marks a pixel as visited.** No separate visited grid is needed, but guard the 'same colour' case."],
      code: `def flood_fill(image: list[list[int]], sr: int, sc: int, color: int) -> list[list[int]]:
    old = image[sr][sc]
    if old == color:
        return image
    R, C = len(image), len(image[0])
    image[sr][sc] = color
    stack = [(sr, sc)]
    while stack:
        y, x = stack.pop()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C and image[ny][nx] == old:
                image[ny][nx] = color  # recolouring doubles as 'visited'
                stack.append((ny, nx))
    return image
`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
      why: "The paint-bucket tool itself.",
    },
  ],
  vizInput: "[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2",
};

export default content;
