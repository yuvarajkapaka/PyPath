/** What Mithu and Bindu say in the Step 9 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s09-introduction-to-bits-and-tricks": [
    ["Computers count with only two digits, zero and one. Each place is worth double: `1`, `2`, `4`, `8`.", "B?: From right to left? [Yes | No]", "Yes, just like ones, tens and hundreds."],
    ["What makes 13? @{g/h:0}An 8, a @{g/h:1}4 and a @{g/h:3}1.", "B: So those get a one, and @{g/c:0,2}the 2 gets a zero.", "And that's 13, the way a computer sees it."],
    ["And @{g/r:1}6 is a @{g/c:1,1}4 and a @{g/c:1,2}2.", "B: So no 8, and no @{g/h:3}1.", "Now they're one above the other. That's where it gets fun."],
    ["@{g/r:2}`&` is strict. It wants a one @{g/c:0,1}on top, and a one @{g/c:1,1}below.", "B: Only @{g/h:1}the fours have that.", "So everything else becomes zero, and the answer is @{o/l:1}4."],
    ["@{t/k:1}OR keeps a bit if either number has it. @{t/k:2}XOR keeps it only if they're different.", "B: And what's @{t/k:3}this one for?", "It reads the last bit. If it's one, the number is odd. A very quick check!"],
  ],
};

export default C;
