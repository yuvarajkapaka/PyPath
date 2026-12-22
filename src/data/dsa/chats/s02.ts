/** What Mithu and Bindu say in the Step 2 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "primer-s02": [
    ["Imagine sorting cards in your hand. The first card, @{a/c:0}5, is fine on its own.", "B: One card is always sorted!", "True! Now we add the others, one by one."],
    ["Take the `2`. It's smaller than 5, so @{a/c:1}5 moves over and makes room.", "B: That's one shift.", "And the first two cards are in order."],
    ["Now the `4`. It slides past 5, and stops.", "B?: Because @{a/c:0}2 is smaller? [Yes | No]", "Yes. No need to look any further left."],
    ["And the `1`. It's smaller than all of them.", "B: So it has to go all the way to the front.", "Three shifts, for just one card. That's the slow case."],
    ["@{a/c:2}3 slides in after the 2, and we're done.", "B: @{v/v:shifts}Seven shifts in all.", "Nearly sorted cards are very quick. Cards in reverse order are slow, n squared. Merge sort fixes that."],
  ],
};

export default C;
