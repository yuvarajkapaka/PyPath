/** What Mithu and Bindu say in the Step 12 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s12-implementation-using-different-ds": [
    ["@{s/i:0}Here's a pile of plates, and @{q/c:0}here's a queue at a counter. We put 1 in both.", "B: They look the same.", "So far! Wait until there are more."],
    ["Now 2. On the plates, it goes @{s/i:0}on top. In the queue, it goes @{q/c:1}to the back.", "B: So the 1 is @{s/i:1}at the bottom, but also @{q/c:0}at the front?", "The same item, in two very different places."],
    ["And 3 joins too, @{s/i:0}on top, and @{q/c:2}at the back.", "B: If I take one out now, which one do I get?", "That depends on where you ask. Think about it before we move on."],
    ["The plates gave back @{t/v:0}3, the last one in. The queue gave back @{t/v:1}1, the first one in.", "B: So undo is a stack, and the ticket counter is a queue!", "Perfect. You'll never mix them up now."],
  ],
};

export default C;
