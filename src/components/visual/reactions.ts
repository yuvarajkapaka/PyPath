/**
 * What the buddies say around the learner's answers in a "Picture it" scene: Bindu's questions to the
 * learner ("B?: " lines in the chats) and Mithu's quiz stops. Spoken, so short and plain. A step picks
 * its line by number, so the same step always sounds the same and neighbours sound different.
 */
const pickOf = (list: readonly string[], n: number) => list[((n % list.length) + list.length) % list.length];

/** Added to Bindu's question when she turns to the learner. */
export const THINK = ["What do you think?", "You tell me!", "Hmm. What do you say?", "Help me out here. What do you think?"] as const;
/** Bindu, when the learner was right. */
export const BINDU_RIGHT = ["Ooh, you knew it!", "Yes! You got it.", "Wow, you're good at this!", "You're right! Nice one."] as const;
/** Bindu, when the learner was wrong: she'd have said the same, and Mithu's next line explains. */
export const BINDU_WRONG = ["Oh! I thought that too.", "Hmm, me too. Let's hear why.", "Same guess as me! Let's see.", "Oops. Let's find out why."] as const;
export const BINDU_PASS = "Tell me, Mithu!";

/** Mithu, opening a quiz stop. */
export const QUIZ_OPEN = ["Quiz time!", "Your turn!", "Over to you.", "Quick one!"] as const;
export const MITHU_RIGHT = ["Yes! Spot on.", "Correct! Nicely done.", "You got it!", "Exactly right!"] as const;
export const BINDU_CHEER = ["Woohoo!", "Yay!", "Ooh, nice!"] as const;

export const think = (n: number) => pickOf(THINK, n);
export const binduRight = (n: number) => pickOf(BINDU_RIGHT, n);
export const binduWrong = (n: number) => pickOf(BINDU_WRONG, n);
export const quizOpen = (n: number) => pickOf(QUIZ_OPEN, n);
export const mithuRight = (n: number) => pickOf(MITHU_RIGHT, n);
export const binduCheer = (n: number) => pickOf(BINDU_CHEER, n);
export const mithuWrong = (answer: string) => `Not quite. It's \`${answer}\`. Watch.`;
export const MITHU_SKIP = "Okay. Let's watch it happen.";

/** Mithu at the end of a scene where the learner answered something. */
export function outro(right: number, total: number): string {
  const score = `You got ${right} out of ${total}.`;
  if (right === total) return total === 1 ? "That's it! And you got the question right." : `That's it! ${score} A perfect score!`;
  if (right * 2 >= total) return `That's it! ${score} Nicely done.`;
  return `That's it! ${score} Play it again, and try those once more.`;
}
