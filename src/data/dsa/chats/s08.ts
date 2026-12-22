/** What Mithu and Bindu say in the Step 8 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s08-introduction-to-singly-linkedlist": [
    ["A linked list is a treasure hunt. `head` is the first clue: the node with `10`.", "B: And the arrow leads to the next clue?", "Yes. Each node knows its own value, and who comes next. Nothing else."],
    ["Move `cur` along the arrow, and we're at `20`.", "B?: Can't I just ask for the second one? [No, follow the arrows | Yes]", "No. There are no numbers on these doors. You follow the arrows."],
    ["One more step, and we're at `30`.", "B?: Is that the end? [Yes | No]", "Look at its arrow. It points to @{c/none}nothing. So yes, it's the last one."],
    ["`cur` is now `None`. The hunt is over.", "B: So the hundredth node takes about a hundred steps?", "It does. That's the price. What you get in return is easy adding and removing."],
  ],
  "s08-deletion-in-linked-list": [
    ["We want to remove @{c/c:1}20. So we need two fingers: `cur` on it, and `prev` just before it.", "B?: Why the one before? [Its arrow must change | It's faster]", "Because its arrow is the one we have to change."],
    ["Now @{c/c:0}10 skips over, and points to @{c/c:2}30.", "B: But @{c/c:1}20 is still there!", "Yes, but nobody points at it any more. It's off the guest list."],
    ["And that's the result: `10`, then `30`.", "B?: We never moved anything? [Right, nothing | Everything shifted]", "Nothing moved. One arrow changed, and it was gone."],
  ],
  "s08-insertion-in-linked-list": [
    ["We want to put a 25 after @{c/c:1}the 20. So walk to the node before the gap.", "B?: Not the one after? [Stop just before | The one after]", "No. You can't go backwards here, so stop just before it."],
    ["Careful with the order! First, @{n/s:0}the new node takes hold of @{n/s:2}30.", "B: Why first?", "If @{c/c:1}20 lets go before that, the rest of the list floats away. Nobody would know where @{c/c:2}30 is."],
    ["Now @{c/c:1}20 points to @{c/c:2}25, and the chain is whole again.", "B?: Two arrows, and that's it? [Yes | No]", "Two arrows. In a normal list, everyone after it would have to shuffle along."],
  ],
  "s08-introduction-to-doubly-ll": [
    ["Here, every node holds hands on both sides: with the next one, and with the one before.", "B?: And @{c/c:0}the first one? Who's before it? [Nobody | The last one]", "Nobody. So its `prev` is empty."],
    ["Stand on `2`. Look back, and you see `1`. Look ahead, and you see `3`.", "B: So now I can go backwards!", "That's the whole point of it."],
    ["And `tail` marks the last one. Start there, and you can walk all the way back.", "B?: Like the back button in a browser? [Yes | No]", "Exactly. Back, and forward."],
  ],
  "s08-deletion-in-doubly-ll": [
    ["Let's take out `2`. @{c/c:0}Both @{c/c:2}neighbours are holding its hands.", "B?: So we have to fix both sides? [Yes, both | Just one]", "Both. That's the only tricky bit."],
    ["First side: @{c/c:0}1 now reaches over to @{f/s:2}3.", "B: So going forward already works?", "It does. But @{c/c:2}3 still thinks that 2 is behind it."],
    ["So fix the other side. @{c/c:2}3 now points back to @{c/c:0}1.", "B: But @{c/c:1}2 is still holding on to them!", "That doesn't matter. Nobody is holding on to 2."],
    ["`1` and `3`, hand in hand, in both directions.", "B: And we didn't have to walk to find the one before!", "That's what the extra arrow buys you."],
  ],
  "s08-insertion-in-dll": [
    ["`4` and `6` are neighbours. A new one, 5, wants to stand between them.", "B: That's four hands to sort out!", "Yes. Two for the new one, and one from each neighbour."],
    ["@{n/s:1}The new node goes first. It reaches out to @{c/c:0}a, and to @{c/c:1}b.", "B: But they don't know it's there yet.", "Right. The old list still works, so nothing can get lost."],
    ["Now @{c/c:0}a and @{c/c:2}b turn around and take its hands.", "B: 4, `5`, 6. And 6, `5`, 4!", "New node first, neighbours second. Keep that order, and you're safe."],
  ],
};

export default C;
