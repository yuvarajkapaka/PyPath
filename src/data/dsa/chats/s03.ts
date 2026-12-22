/** What Mithu and Bindu say in the Step 3 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "primer-s03": [
    ["Push the zeros to the back. We use two fingers: `r` reads, and `w` waits where the next number should go.", "B: r is looking at a zero.", "So we skip it. Zeros can wait."],
    ["Now r has found @{a/c:0}a 1. It's swapped to the front, where w was waiting.", "B: And `w` moves on by one.", "Yes, to the next free seat."],
    ["@{a/c:2}Another zero. Skip.", "B?: And `w` doesn't move? [Right, it stays | It moves on]", "No. It's holding the seat, like a bag on a train."],
    ["A `3`! It goes into the saved seat.", "B: And @{a/c:3}the zero takes its old place.", "One swap does both jobs."],
    ["And the `12` too. Done, in a single walk.", "B: `1`, `3`, `12`. They're still in the same order!", "And @{a/c:3}the zeros ended up at the back by themselves. No second list needed."],
  ],
};

export default C;
