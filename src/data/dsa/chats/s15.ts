/** What Mithu and Bindu say in the Step 15 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s15-heaps-theory-video": [
    ["In this heap, the smallest sits on top. Now a 1 arrives, and takes @{t/c:4}the last seat.", "B: Above it is a @{t/c:1}5. That's bigger!", "So the rule is broken here, and only here."],
    ["They swap places. Now its parent is @{t/c:0}2.", "B: Still bigger than @{t/c:1}1.", "Then it's not done climbing."],
    ["Another swap, and @{t/c:0}1 is on top.", "B: The new boss!", "Nobody is above it, so it stops."],
    ["Two swaps, and every parent is smaller than its children again.", "B?: What if there were a million items? [About 20 swaps | About a million | About 1,000]", "About twenty swaps at most. A heap gets wide, but never tall."],
  ],
};

export default C;
