/** What Mithu and Bindu say in the Step 6 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "primer-s06": [
    ["Let's peel off the outer brackets. We count how deep we are, starting from zero. @{s/c:0}This one opens a new part.", "B?: So it's an outer one. Skip it? [Yes | No]", "Skip it. And now the `depth` is `1`."],
    ["Inside, we keep everything. The `depth` goes up to 2, and back to 1.", "B: Open, close, open, close.", "And they all go into @{o/l:0}the pile we keep."],
    ["@{s/c:5}This one takes the `depth` back to zero.", "B: So it closes the outer pair. Skip that too!", "Right. The first part is peeled."],
    ["@{s/c:6}The second part works the same way, and @{o/l:0}this is what's left.", "B?: And all we used was one number? [Yes | No]", "One little counter. With only one kind of bracket, you don't need a stack."],
  ],
};

export default C;
