/** What Mithu and Bindu say in the Step 10 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "primer-s10": [
    ["One meeting room, six requests. Who gets it? We sort them by when they end.", "B?: Not by when they start? [Right, by end | By start]", "No. Look at @{g/h:2}this one. It starts first, but it blocks the room until 6."],
    ["@{g/h:0}This one ends earliest, so take it. The room is free again @{v/v:last end}at 2.", "B: And that leaves the most time for the others.", "That's the whole idea."],
    ["@{g/h:1}The next one starts at 3, and the room is already free.", "B: So it fits. That's @{v/v:taken}two meetings.", "And we don't need to think harder than that. If it fits, take it."],
    ["@{g/h:2}This long one started at midnight, so it clashes. Skip it.", "B: @{g/h:3}The next one starts at 5, and we're free from 4!", "So take it. Now the room is busy @{v/v:last end}until 7."],
    ["@{g/h:4}One more fits, from 8 to 9. @{g/h:5}The last one doesn't.", "B?: @{v/v:taken}Four meetings. Can't we squeeze in one more? [No | Yes]", "No, and you can prove it. Taking the earliest end never hurts. That's a greedy method that works."],
  ],
};

export default C;
