/**
 * Programs the landing page's editor types out by itself.
 * `output` is shown after the fake "Run": `npm run verify` checks it matches what Python really prints.
 */
export interface LandingScript {
  file: string;
  code: string;
  output: string;
}

export const LANDING_SCRIPTS: LandingScript[] = [
  {
    file: "chai_stall.py",
    code: `menu = {"chai": 15, "samosa": 20, "vada pav": 25}
order = ["chai", "chai", "samosa"]

total = 0
for item in order:
    total += menu[item]

print(f"Order: {', '.join(order)}")
print(f"Total: Rs {total}")
`,
    output: "Order: chai, chai, samosa\nTotal: Rs 50",
  },
  {
    file: "cricket.py",
    code: `scores = [45, 12, 78, 3, 101]

best = max(scores)
fifties = [s for s in scores if s >= 50]

print("Highest score:", best)
print("Fifty or more:", len(fifties), "times")
`,
    output: "Highest score: 101\nFifty or more: 2 times",
  },
  {
    file: "greet.py",
    code: `def greet(name, city="Chennai"):
    return f"Vanakkam, {name} from {city}!"


for friend in ["Meera", "Arjun"]:
    print(greet(friend))
print(greet("Kabir", city="Pune"))
`,
    output: "Vanakkam, Meera from Chennai!\nVanakkam, Arjun from Chennai!\nVanakkam, Kabir from Pune!",
  },
];
