import type { IconName } from "@/components/ui/Icon";
import { lessonsInLevel, PROJECT_IDS } from "./index";
import type { LevelId } from "./types";
import { CHALLENGES } from "./challenges";

export interface BadgeContext {
  stats: { runs: number; errorsFixed: number; checksPassed: number; perfectQuizzes: number; predictsRight: number };
  completed: Record<string, number>;
  streak: { count: number; best: number };
  xp: number;
  exercises: Record<string, { solved: boolean }>;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  /** CSS color for the badge medal. */
  color: string;
  earned: (c: BadgeContext) => boolean;
  /** 0..1 progress towards the badge, for the progress page. */
  progress?: (c: BadgeContext) => number;
}

const allDone = (c: BadgeContext, ids: string[]) => ids.length > 0 && ids.every((id) => c.completed[id]);
const fraction = (c: BadgeContext, ids: string[]) => (ids.length ? ids.filter((id) => c.completed[id]).length / ids.length : 0);
const ids = (level: LevelId) => lessonsInLevel(level).map((l) => l.id);
export const challengesSolved = (c: Pick<BadgeContext, "exercises">) =>
  CHALLENGES.filter((ch) => c.exercises[ch.id]?.solved).length;

export const BADGES: Badge[] = [
  {
    id: "first-run",
    name: "First Run",
    description: "Ran your very first piece of Python.",
    icon: "play",
    color: "#4f91d0",
    earned: (c) => c.stats.runs >= 1,
    progress: (c) => Math.min(1, c.stats.runs),
  },
  {
    id: "first-win",
    name: "First Win",
    description: "Passed your first exercise.",
    icon: "check",
    color: "#5ad19a",
    earned: (c) => c.stats.checksPassed >= 1,
    progress: (c) => Math.min(1, c.stats.checksPassed),
  },
  {
    id: "loop-master",
    name: "Loop Master",
    description: "Finished every exercise in the Loops lesson.",
    icon: "reset",
    color: "#ffd43b",
    earned: (c) => !!c.completed["loops"],
    progress: (c) => (c.completed["loops"] ? 1 : 0),
  },
  {
    id: "bug-squasher",
    name: "Bug Squasher",
    description: "Fixed 10 errors: ran code with an error, then made it run cleanly.",
    icon: "bug",
    color: "#ff7f6e",
    earned: (c) => c.stats.errorsFixed >= 10,
    progress: (c) => Math.min(1, c.stats.errorsFixed / 10),
  },
  {
    id: "function-builder",
    name: "Function Builder",
    description: "Finished the Functions lesson.",
    icon: "layers",
    color: "#7fc1ff",
    earned: (c) => !!c.completed["functions"],
    progress: (c) => (c.completed["functions"] ? 1 : 0),
  },
  {
    id: "oop-architect",
    name: "OOP Architect",
    description: "Finished Classes, Inheritance and Dunder methods.",
    icon: "layers",
    color: "#c7a6ff",
    earned: (c) => allDone(c, ["classes-objects", "inheritance", "dunder-methods"]),
    progress: (c) => fraction(c, ["classes-objects", "inheritance", "dunder-methods"]),
  },
  {
    id: "maker",
    name: "Maker",
    description: "Built your first mini project.",
    icon: "sparkles",
    color: "#ffb86b",
    earned: (c) => PROJECT_IDS.some((id) => c.completed[id]),
    progress: (c) => (PROJECT_IDS.some((id) => c.completed[id]) ? 1 : 0),
  },
  {
    id: "challenger",
    name: "Challenger",
    description: "Solved 5 challenges in the practice arena.",
    icon: "target",
    color: "#ff8fb1",
    earned: (c) => challengesSolved(c) >= 5,
    progress: (c) => Math.min(1, challengesSolved(c) / 5),
  },
  {
    id: "quiz-whiz",
    name: "Quiz Whiz",
    description: "Got every answer right in 5 quizzes.",
    icon: "star",
    color: "#ffd43b",
    earned: (c) => c.stats.perfectQuizzes >= 5,
    progress: (c) => Math.min(1, c.stats.perfectQuizzes / 5),
  },
  {
    id: "fortune-teller",
    name: "Fortune Teller",
    description: "Predicted the output correctly 10 times.",
    icon: "eye",
    color: "#8fd6a8",
    earned: (c) => c.stats.predictsRight >= 10,
    progress: (c) => Math.min(1, c.stats.predictsRight / 10),
  },
  {
    id: "on-fire",
    name: "On Fire",
    description: "Practised 3 days in a row.",
    icon: "flame",
    color: "#ff9f43",
    earned: (c) => c.streak.best >= 3,
    progress: (c) => Math.min(1, c.streak.best / 3),
  },
  {
    id: "unstoppable",
    name: "Unstoppable",
    description: "Practised 7 days in a row.",
    icon: "flame",
    color: "#ff6b6b",
    earned: (c) => c.streak.best >= 7,
    progress: (c) => Math.min(1, c.streak.best / 7),
  },
  {
    id: "basics-graduate",
    name: "Basics Graduate",
    description: "Completed all of Level 1.",
    icon: "trophy",
    color: "#4f91d0",
    earned: (c) => allDone(c, ids(1)),
    progress: (c) => fraction(c, ids(1)),
  },
  {
    id: "intermediate-graduate",
    name: "Intermediate Graduate",
    description: "Completed all of Level 2.",
    icon: "trophy",
    color: "#ffd43b",
    earned: (c) => allDone(c, ids(2)),
    progress: (c) => fraction(c, ids(2)),
  },
  {
    id: "pythonista",
    name: "Pythonista",
    description: "Completed every lesson in PyPath.",
    icon: "sparkles",
    color: "#5ad19a",
    earned: (c) => allDone(c, [...ids(1), ...ids(2), ...ids(3)]),
    progress: (c) => fraction(c, [...ids(1), ...ids(2), ...ids(3)]),
  },
];

export const badgeById = (id: string) => BADGES.find((b) => b.id === id);
