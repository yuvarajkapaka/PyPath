/** What Mithu and Bindu say in the Step 5 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "primer-s05": [
    ["Find the first 7. We search between @{a/c:0}low and @{a/c:7}high, and we start in the middle, @{a/c:3}here.", "B: Why does high sit at @{a/c:7}the end, past the last number?", "Because maybe nothing is big enough. Then that's the answer."],
    ["@{a/c:3}The middle was a 7. Good, but is it the first one?", "B: Maybe not. There could be another one before it.", "So we keep it, and @{a/c:4}throw away everything after it."],
    ["This time the middle was a @{a/c:1}3. Too small.", "B: So everything up to there is out.", "Yes, and @{a/c:2}low jumps just past it."],
    ["And @{a/c:2}5 was too small as well. Now low and high stand @{a/c:3}on the same spot.", "B: So there's nothing left to check. It's index 3!", "The very first 7."],
    ["Every look threw away half of what was left.", "B: Like guessing a number: higher, or lower!", "Exactly that game. With a million numbers, you need about twenty looks."],
  ],
};

export default C;
