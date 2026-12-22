import { describe, expect, it } from "vitest";
import { chatLine } from "./chat";
import { quizSteps, sceneQuestion } from "../components/visual/predict";
import { outro } from "../components/visual/reactions";
import type { SceneFrame } from "./visual";

describe("chatLine", () => {
  it("reads Mithu, Bindu and pins as before", () => {
    expect(chatLine("Look at `x`.")).toEqual({ by: "mithu", text: "Look at `x`.", pins: undefined });
    expect(chatLine("B: @{a/c:0}Why?")).toEqual({ by: "bindu", text: "Why?", pins: { 0: "a/c:0" } });
  });

  it("turns a B?: line into a question for the learner, right answer first in the source", () => {
    const c = chatLine("B?: So the equals sign means they're equal? [No | Yes]");
    expect(c.by).toBe("bindu");
    expect(c.text).toBe("So the equals sign means they're equal?");
    // Yes always comes first on screen; the answer still points at No.
    expect(c.ask?.options).toEqual(["Yes", "No"]);
    expect(c.ask?.options[c.ask.answer]).toBe("No");
  });

  it("keeps pins and shuffles other choices the same way every time", () => {
    const a = chatLine("B?: @{f/s:0}What if it never changes? [It loops forever | It stops | It crashes]");
    const b = chatLine("B?: @{f/s:0}What if it never changes? [It loops forever | It stops | It crashes]");
    expect(a).toEqual(b);
    expect(a.pins).toEqual({ 0: "f/s:0" });
    expect(a.ask?.options.slice().sort()).toEqual(["It crashes", "It loops forever", "It stops"]);
    expect(a.ask?.options[a.ask.answer]).toBe("It loops forever");
  });

  it("marks a B?: line without choices, so check:talks can catch it", () => {
    expect(chatLine("B?: Really?").ask).toEqual({ options: [], answer: -1 });
  });
});

const varsFrame = (total: number, chat?: string[]): SceneFrame => ({
  caption: `total is ${total}`,
  panels: [{ id: "v", kind: "vars", items: [{ name: "total", value: total }] }],
  chat: chat?.map(chatLine),
});

describe("quizSteps", () => {
  const frames = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => varsFrame(n));
  const qs = frames.map((_, k) => sceneQuestion(frames, k));

  it("stops up to three times, spread out", () => {
    const steps = [...quizSteps(frames, qs)].sort((a, b) => a - b);
    expect(steps).toHaveLength(3);
    expect(steps[2] - steps[0]).toBeGreaterThanOrEqual(3);
    for (const s of steps) expect(qs[s]).not.toBeNull();
  });

  it("stops less where Bindu asks, and never on her step", () => {
    const asked = frames.map((f, k) => (k === 2 || k === 5 ? varsFrame(k + 1, ["B?: Does it grow? [Yes | No]", "It does."]) : f));
    const steps = quizSteps(asked, asked.map((_, k) => sceneQuestion(asked, k)));
    expect(steps.size).toBe(1);
    expect(steps.has(2) || steps.has(5)).toBe(false);
  });

  it("asks once in a short scene, and not at all when nothing changes", () => {
    const short = frames.slice(0, 3);
    expect(quizSteps(short, short.map((_, k) => sceneQuestion(short, k))).size).toBe(1);
    const same = [varsFrame(1), varsFrame(1)];
    expect(quizSteps(same, same.map((_, k) => sceneQuestion(same, k))).size).toBe(0);
  });
});

describe("outro", () => {
  it("gives the score in words", () => {
    expect(outro(3, 3)).toContain("perfect");
    expect(outro(2, 3)).toContain("2 out of 3");
    expect(outro(1, 4)).toContain("again");
    expect(outro(1, 1)).toContain("right");
  });
});
