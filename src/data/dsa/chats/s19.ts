/** What Mithu and Bindu say in the Step 19 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s19-hashing-in-strings-theory": [
    ["Turn letters into numbers: @{s/c:0}A is 1, @{s/c:1}B is 2, @{s/c:2}C is 3. Read them as one number, and you get @{v/v:h}123.", "B?: So a word becomes a number? [Yes | No]", "Yes. And comparing two numbers is quick."],
    ["Now slide the window. @{s/c:0}The A leaves, everyone shifts, and @{s/c:3}the D comes in. We get @{v/v:h}234.", "B: We didn't read B and C again!", "That's the trick. It's called a rolling hash."],
    ["Once more. @{s/c:1}The B leaves, and @{s/c:4}an A comes in: @{v/v:h}341.", "B: Always the same little sum.", "Yes, even if the window were a thousand letters long."],
    ["Where is B, C, D? We know its number is 234. So compare that with @{t/v:0}each @{t/v:1}window.", "B: @{t/v:1}Here it is! It starts at index 1.", "Then check the letters once, just to be sure."],
    ["Real programs use a bigger base, and keep the number small with mod.", "B?: Can two words get the same number? [Sometimes | Never]", "Sometimes, yes. @{n/t}So when the numbers match, check the letters too."],
  ],
  "primer-s19": [
    ["For each spot, we ask: how much of the start do we see again, just before here? @{s/c:1}One letter matches, so @{l/c:1}write a 1.", "B?: And @{l/c:0}the first one? [Always zero | One]", "Always zero. One letter alone has nothing to repeat."],
    ["Now @{s/c:2}a B. We hoped for @{s/c:1}an A. No match.", "B: And if we try @{s/c:0}the very first letter?", "That's an A as well. So nothing repeats here, and @{l/c:2}it's zero."],
    ["The next two match the start again: @{s/c:3}an A, and @{s/c:4}another A.", "B: So @{l/c:3}1, and then @{l/c:4}2.", "Each match builds on the one before."],
    ["@{s/c:5}One more A. But after two, we needed @{s/c:2}a B.", "B?: So we start again from zero? [No | Yes]", "No! @{l/c:1}The table says one letter still fits. We carry on from there, and @{l/c:5}get a 2."],
    ["And @{s/c:6}this B matches @{s/c:2}that B. So the last one is @{l/c:6}3.", "B: A, A, B at the start, and A, A, B at the end!", "Yes. And when a search fails, this table tells you how far to fall back. You never start over."],
  ],
};

export default C;
