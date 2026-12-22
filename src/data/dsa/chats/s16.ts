/** What Mithu and Bindu say in the Step 16 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s16-introduction-to-graph": [
    ["Think of ripples in a pond. We drop a stone at @{g/c:0}zero, and it goes into the `queue`.", "B: What's the queue for?", "It holds the places we still have to look around from."],
    ["Take out @{g/c:0}zero, and look at its neighbours: @{g/c:1}1 and @{g/c:2}2.", "B: They're one step away.", "So they join the `queue`. That's the first ripple."],
    ["From @{g/c:1}1 we reach @{g/c:3}3. That's two steps from the start.", "B?: And @{g/c:2}2 also leads to 3. Does it go in twice? [No | Yes]", "No, it's already marked as visited. Once is enough."],
    ["And then @{g/c:4}4, three steps away. The `queue` is empty, so we're done.", "B?: So the ripples give me the shortest way to everyone? [Yes | No]", "Yes, when every road counts the same. That's what makes this search so useful."],
  ],
  "s16-mst-theory": [
    ["Four villages, and we want to join them all with the least cable. Start with the cheapest road, @{e/c:0}A to B.", "B?: They weren't connected, so we take it? [Yes | No]", "Yes. It costs only 1."],
    ["The next cheapest is @{e/c:1}B to C.", "B: @{g/c:C}C is new. Take it!", "Now @{g/c:A}A, @{g/c:B}B and @{g/c:C}C are one group."],
    ["Next comes @{e/c:2}A to C.", "B: But they're already connected, @{g/c:B}through B.", "Right. This cable would only make a circle, so we skip it."],
    ["And @{e/c:3}C to D brings in the last village.", "B: Three roads for four villages. And 1 plus 2 plus 4 is 7.", "You can't do it for less. Take the cheapest, never close a circle, and that's all."],
  ],
};

export default C;
