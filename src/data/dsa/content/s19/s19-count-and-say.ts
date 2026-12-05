import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s19-count-and-say",
  story: "A sequence where each term describes the previous one aloud: 1 is 'one 1' → 11, which is 'two 1s' → 21, which is 'one 2, one 1' → 1211 …",
  task: [
    "Term 1 is `\"1\"`. Each next term reads the previous one as runs of equal digits: the count, then the digit. Return the n-th term.",
  ],
  examples: [
    { input: "n = 4", output: "'1211'", why: "1 → 11 → 21 → 1211." },
    { input: "n = 1", output: "'1'", why: "\"1\"." },
    { input: "n = 5", output: "'111221'", why: "\"111221\"." },
  ],
  constraints: ["1 ≤ n ≤ 30"],
  starter: `def count_and_say(n: int) -> str:
    # Return the n-th count-and-say term.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_and_say",
    complexity: "O(total length)",
    reference: `def count_and_say(n: int) -> str:
    term = "1"
    for _ in range(n - 1):
        out = []
        i = 0
        while i < len(term):
            j = i
            while j < len(term) and term[j] == term[i]:
                j += 1
            out.append(str(j - i) + term[i])  # run length, then the digit
            i = j
        term = "".join(out)
    return term
`,
    tests: [
      { args: "4", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2" },
      { args: "5", visible: true, note: "example 3" },
      { args: "2", note: "n = 2" },
      { args: "3", note: "n = 3" },
      { args: "6", note: "n = 6" },
      { args: "10", note: "n = 10" },
      { args: "30", large: true, note: "n = 30, about 4,500 digits" },
    ],
  },
  hints: [
    "Build each term from the previous one.",
    "Scan the current term in runs of equal digits; for each run write its length then the digit.",
    "term = '1'\nrepeat n - 1 times: term = ''.join(len(run) + digit for each run)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Run-length encode the previous term, n − 1 times.**"],
      code: `def count_and_say(n: int) -> str:
    term = "1"
    for _ in range(n - 1):
        out = []
        i = 0
        while i < len(term):
            j = i
            while j < len(term) and term[j] == term[i]:
                j += 1
            out.append(str(j - i) + term[i])  # run length, then the digit
            i = j
        term = "".join(out)
    return term
`,
      time: "O(total length)",
      space: "O(length of the term)",
      why: "Simulation done carefully.",
    },
  ],
  vizInput: "5",
};

export default content;
