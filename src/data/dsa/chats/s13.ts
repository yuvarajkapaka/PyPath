/** What Mithu and Bindu say in the Step 13 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s13-introduction": [
    ["This tree hangs upside down, with the root at the top. That's @{t/c:0}1.", "B: And what's the row below it?", "The same tree, written as a list. The root is @{r/c:0}index 0."],
    ["The root has two children: @{t/c:1}2 on the left, and @{t/c:2}3 on the right.", "B: Like a family tree!", "Just like that. But here, a parent has at most two."],
    ["2 has children of its own, @{t/c:3}4 and @{t/c:4}5.", "B?: And @{t/c:2}3 has none? [Yes, it's a leaf | No]", "None. So it's a @{t/c:2}leaf. The ends of a tree are its leaves."],
    ["Now walk the tree: left side first, then the node, then the right side. So @{t/c:3}4, then @{t/c:1}2, then @{t/c:4}5.", "B: Then @{t/c:0}1, and last @{t/c:2}3.", "That's called inorder. The small numbers show when each one is visited."],
  ],
};

export default C;
