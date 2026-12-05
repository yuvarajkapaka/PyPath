import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-path-with-minimum-effort",
  story: "A hiker crossing a hilly map wants the route whose steepest single step is as gentle as possible.",
  task: [
    "`heights` is a grid. Moving between 4-adjacent cells costs the absolute height difference. A route's **effort** is its **largest** single step. Return the minimum effort to go from the top-left to the bottom-right cell.",
  ],
  examples: [
    { input: "heights = [[1, 2, 2], [3, 8, 2], [5, 3, 5]]", output: "2", why: "Down the left then across: steps of at most 2." },
    { input: "heights = [[1, 2, 3], [3, 8, 4], [5, 3, 5]]", output: "1", why: "Another map: 1." },
    { input: "heights = [[7]]", output: "0", why: "One cell: 0." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 100", "1 ≤ heights ≤ 10⁶"],
  starter: `def minimum_effort(heights: list[list[int]]) -> int:
    # Return the smallest possible maximum step along a route.
    pass
`,
  judge: {
    mode: "exact",
    fn: "minimum_effort",
    complexity: "O(rows · cols · log)",
    reference: `def minimum_effort(heights: list[list[int]]) -> int:
    import heapq

    R, C = len(heights), len(heights[0])
    best = [[float("inf")] * C for _ in range(R)]
    best[0][0] = 0
    heap = [(0, 0, 0)]
    while heap:
        e, y, x = heapq.heappop(heap)
        if (y, x) == (R - 1, C - 1):
            return e
        if e > best[y][x]:
            continue
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C:
                ne = max(e, abs(heights[ny][nx] - heights[y][x]))  # effort = the worst step so far
                if ne < best[ny][nx]:
                    best[ny][nx] = ne
                    heapq.heappush(heap, (ne, ny, nx))
    return 0
`,
    tests: [
      { args: "[[1, 2, 2], [3, 8, 2], [5, 3, 5]]", visible: true, note: "example 1" },
      { args: "[[1, 2, 3], [3, 8, 4], [5, 3, 5]]", visible: true, note: "example 2" },
      { args: "[[7]]", visible: true, note: "example 3" },
      { args: "[[1, 10]]", note: "one step" },
      { args: "[[1, 2, 1, 1, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 2, 1, 2, 1], [1, 1, 1, 2, 1]]", note: "a winding flat path" },
      { args: "[[1, 100], [2, 3]]", note: "go around the peak" },
      { args: "[[5, 5], [5, 5]]", note: "flat" },
      { gen: "args = ([[random.randint(1, 10**6) for _ in range(100)] for _ in range(100)],)", large: true, note: "100 × 100 random heights" },
      { gen: "args = ([[r * 100 + c for c in range(100)] for r in range(100)],)", large: true, note: "a smooth 100 × 100 slope" },
    ],
  },
  hints: [
    "The cost of a path isn't a sum; it's a maximum. Does Dijkstra still work?",
    "Yes: run Dijkstra where a cell's 'distance' is the smallest possible maximum step to reach it, and stepping to a neighbour gives `max(current, |height difference|)`. (Binary search on the answer plus BFS also works.)",
    "best[0][0] = 0; heap = [(0, 0, 0)]\npop (e, y, x): if target: return e\nneighbour: ne = max(e, |h diff|); if ne < best: update, push",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Binary search on the effort; for each guess, BFS using only steps no bigger than it."],
      code: `def minimum_effort(heights: list[list[int]]) -> int:
    from collections import deque

    R, C = len(heights), len(heights[0])

    def can(limit: int) -> bool:
        seen = [[False] * C for _ in range(R)]
        seen[0][0] = True
        queue = deque([(0, 0)])
        while queue:
            y, x = queue.popleft()
            if (y, x) == (R - 1, C - 1):
                return True
            for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= ny < R and 0 <= nx < C and not seen[ny][nx] and abs(heights[ny][nx] - heights[y][x]) <= limit:
                    seen[ny][nx] = True
                    queue.append((ny, nx))
        return False

    lo, hi = 0, 10**6
    while lo < hi:
        mid = (lo + hi) // 2
        if can(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(rows · cols · log(max height))",
      space: "O(rows · cols)",
      why: "Binary search on the answer, from Step 5.",
    },
    {
      name: "Optimal",
      idea: ["**Dijkstra with max instead of sum.** Taking the maximum never decreases a value, so the 'settle the smallest first' argument still holds."],
      code: `def minimum_effort(heights: list[list[int]]) -> int:
    import heapq

    R, C = len(heights), len(heights[0])
    best = [[float("inf")] * C for _ in range(R)]
    best[0][0] = 0
    heap = [(0, 0, 0)]
    while heap:
        e, y, x = heapq.heappop(heap)
        if (y, x) == (R - 1, C - 1):
            return e
        if e > best[y][x]:
            continue
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < R and 0 <= nx < C:
                ne = max(e, abs(heights[ny][nx] - heights[y][x]))  # effort = the worst step so far
                if ne < best[ny][nx]:
                    best[ny][nx] = ne
                    heapq.heappush(heap, (ne, ny, nx))
    return 0
`,
      time: "O(rows · cols · log(rows · cols))",
      space: "O(rows · cols)",
      why: "Dijkstra works for any path cost that never decreases along the path.",
    },
  ],
  vizInput: "[[1, 2, 2], [3, 8, 2], [5, 3, 5]]",
};

export default content;
