/** What Mithu and Bindu say in the Step 4 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s04-basic-hashing": [
    ["We need two numbers that add up to `7`. And we'll remember everything we've `seen`.", "B: @{s/k:0}That's empty.", "Because we haven't met anyone yet."],
    ["First, a `2`. To make 7, it needs a @{v/v:need}5.", "B?: Have we seen a 5? [Not yet | Yes]", "Not yet. So remember the @{s/k:0}2, and walk on."],
    ["Now a `5`. It needs a @{v/v:need}2.", "B: We've seen a @{s/k:0}2!", "That's our pair. And we didn't go back to look. The set just told us."],
    ["Without the set, you'd compare each number with all the others.", "B: Like asking everyone at a wedding if they know each other.", "With it, one walk is enough. @{n/t}Remember what you've seen, then ask. This whole step is built on that."],
  ],
  "primer-s04": [
    ["Which stretches add up to 3? We keep a running total, the `prefix`, and note every total we've `seen`.", "B: Why is @{s/k:0}zero already in there?", "Because before the first number, the total is zero. You'll soon see why it matters."],
    ["Add the first number, and the `prefix` is @{v/v:prefix}1.", "B: And what do we look for?", "@{s/k:0}An older total that's 3 less. That would be minus two, and we've never seen it."],
    ["Now the `prefix` is @{v/v:prefix}3. Three less is zero.", "B: And we've @{s/k:0}seen zero!", "So everything after that point adds up to three: @{a/c:0}1 and @{a/c:1}2. That's one stretch."],
    ["The total is @{v/v:prefix}4. Three less is @{s/k:1}1, and we've seen that too.", "B: So the part after it, @{a/c:1}2 and @{a/c:2}1, makes three.", "You've got it. That's two stretches."],
    ["The total is @{v/v:prefix}6. Three less is @{s/k:2}3. Seen it!", "B: So @{v/v:count}three stretches, and we only walked once.", "No loop inside a loop. The notebook does the remembering."],
  ],
};

export default C;
