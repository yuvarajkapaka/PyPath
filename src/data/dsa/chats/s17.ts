/** What Mithu and Bindu say in the Step 17 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s17-introduction-to-dp": [
    ["@{t/c:0}This call asks for @{t/c:1}f4 and @{t/c:2}f3. And then f4 asks for @{t/c:3}f3 all over again.", "B?: So the red ones are repeats? [Yes | No]", "Yes. Like a friend who asks you the same question all day."],
    ["So let's write the answers down, in a table. The first two we already know: `0` and `1`.", "B: And the question marks?", "We fill them in, from left to right."],
    ["Each new number is the two before it, added up. @{r/c:0}Zero and @{r/c:1}one make @{r/c:2}one.", "B?: So we just look back two boxes? [Yes | No]", "That's all. No asking around."],
    ["@{r/c:1}One and @{r/c:2}one is @{r/c:3}2. Then one and two is @{r/c:4}3.", "B: This is much faster than that tree!", "Because nothing is worked out twice."],
    ["And the last one is `5`. The tree needed 15 calls. We did 4 additions.", "B: And we only ever looked at @{r/c:3}the last @{r/c:4}two boxes.", "So you could even forget the rest. Solve small things once, and build up. That's dynamic programming."],
  ],
};

export default C;
