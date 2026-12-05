import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-accounts-merge",
  story: "A company merging customer records: two records belong to the same person whenever they share an email.",
  task: [
    "Each account is `[name, email1, email2, …]`. Two accounts belong to the same person if they share **any** email (directly or through a chain of accounts); people with the same name may still be different people.",
    "Return the merged accounts, each as `[name] + sorted unique emails`. The accounts themselves may be in any order.",
  ],
  examples: [
    { input: "accounts = [['John', 'j1@x.com', 'j2@x.com'], ['John', 'j3@x.com'], ['John', 'j2@x.com', 'j4@x.com'], ['Mary', 'm@x.com']]", output: "[['John', 'j1@x.com', 'j2@x.com', 'j4@x.com'], ['John', 'j3@x.com'], ['Mary', 'm@x.com']]", why: "The first and third share j2: merged. The second John is someone else." },
    { input: "accounts = [['Ann', 'a@x.com'], ['Ann', 'a@x.com']]", output: "[['Ann', 'a@x.com']]", why: "A duplicate: [[\"Ann\", \"a@x.com\"]]." },
    { input: "accounts = [['Bo', 'c@x.com', 'b@x.com']]", output: "[['Bo', 'b@x.com', 'c@x.com']]", why: "Emails sorted: [\"Bo\", \"b@x.com\", \"c@x.com\"]." },
  ],
  constraints: ["1 ≤ accounts ≤ 1000", "1 ≤ emails per account ≤ 10"],
  starter: `def accounts_merge(accounts: list[list[str]]) -> list[list[str]]:
    # Merge accounts that share an email.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "accounts_merge",
    complexity: "O(E log E) for E emails",
    reference: `def accounts_merge(accounts: list[list[str]]) -> list[list[str]]:
    parent = list(range(len(accounts)))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    owner = {}  # email -> first account index that had it
    for i, acc in enumerate(accounts):
        for email in acc[1:]:
            if email in owner:
                parent[find(i)] = find(owner[email])
            else:
                owner[email] = i
    groups = {}
    for email, i in owner.items():
        groups.setdefault(find(i), []).append(email)
    return [[accounts[root][0]] + sorted(emails) for root, emails in groups.items()]
`,
    tests: [
      { args: "[[\"John\", \"j1@x.com\", \"j2@x.com\"], [\"John\", \"j3@x.com\"], [\"John\", \"j2@x.com\", \"j4@x.com\"], [\"Mary\", \"m@x.com\"]]", visible: true, note: "example 1" },
      { args: "[[\"Ann\", \"a@x.com\"], [\"Ann\", \"a@x.com\"]]", visible: true, note: "example 2" },
      { args: "[[\"Bo\", \"c@x.com\", \"b@x.com\"]]", visible: true, note: "example 3" },
      { args: "[[\"A\", \"1\"], [\"A\", \"2\"], [\"A\", \"3\"]]", note: "three separate people" },
      { args: "[[\"A\", \"1\", \"2\"], [\"A\", \"3\", \"4\"], [\"A\", \"2\", \"3\"]]", note: "joined through a middle account" },
      { args: "[[\"A\", \"1\"], [\"B\", \"2\"], [\"A\", \"1\", \"3\"]]", note: "different names" },
      { args: "[[\"Z\", \"x\", \"x\", \"y\"]]", note: "an email repeated inside one account" },
      { gen: "names = ['Ana', 'Ben', 'Chen', 'Dara', 'Eli']\npeople = [(random.choice(names), [f'p{i}_{j}@mail.com' for j in range(random.randint(1, 5))]) for i in range(300)]\naccounts = []\nfor name, emails in people:\n    for _ in range(random.randint(1, 3)):\n        accounts.append([name] + random.sample(emails, random.randint(1, len(emails))))\nrandom.shuffle(accounts)\nargs = (accounts,)", large: true, note: "about 600 accounts" },
      { gen: "names = ['Ana', 'Ben', 'Chen', 'Dara', 'Eli']\npeople = [(random.choice(names), [f'p{i}_{j}@mail.com' for j in range(random.randint(1, 5))]) for i in range(500)]\naccounts = []\nfor name, emails in people:\n    for _ in range(random.randint(1, 3)):\n        accounts.append([name] + random.sample(emails, random.randint(1, len(emails))))\nrandom.shuffle(accounts)\nargs = (accounts,)", large: true, note: "about 1,000 accounts" },
    ],
  },
  hints: [
    "Accounts are nodes; sharing an email joins them. You're looking for connected groups.",
    "Map each email to the first account that had it. When another account has the same email, union the two accounts in a disjoint set. Finally group every email under its account's root and sort.",
    "owner = {}\nfor each account i, email: if email seen: union(i, owner[email]) else owner[email] = i\ngroup emails by find(owner[email]); output [name] + sorted(emails)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Disjoint set over accounts, keyed by email.** Each email causes at most one union."],
      code: `def accounts_merge(accounts: list[list[str]]) -> list[list[str]]:
    parent = list(range(len(accounts)))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    owner = {}  # email -> first account index that had it
    for i, acc in enumerate(accounts):
        for email in acc[1:]:
            if email in owner:
                parent[find(i)] = find(owner[email])
            else:
                owner[email] = i
    groups = {}
    for email, i in owner.items():
        groups.setdefault(find(i), []).append(email)
    return [[accounts[root][0]] + sorted(emails) for root, emails in groups.items()]
`,
      time: "O(E log E)",
      space: "O(E)",
      why: "Union–find turns 'connected through any chain' into a few lines.",
    },
  ],
  vizInput: "[[\"John\", \"j1@x.com\", \"j2@x.com\"], [\"John\", \"j3@x.com\"], [\"John\", \"j2@x.com\", \"j4@x.com\"], [\"Mary\", \"m@x.com\"]]",
};

export default content;
