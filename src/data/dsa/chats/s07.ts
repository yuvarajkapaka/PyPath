/** What Mithu and Bindu say in the Step 7 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s07-learn-all-patterns-of-subsequences-theory": [
    ["At every number, you have two choices. Take it, or leave it. We start at @{a/c:0}the first one.", "B: Like a buffet. Do I want this, or not?", "Just like that. Line 4 takes it, and line 5 leaves it."],
    ["@{a/c:0}Take the 1, @{a/c:1}take the 2. That's already 3.", "B: But we wanted two. That's too much!", "So whatever we do with @{a/c:2}the last one, this road gives us zero."],
    ["Go back a bit. @{a/c:0}Take the 1, @{a/c:1}skip the 2, and take the last @{a/c:2}1.", "B: One and one make two!", "So @{st/i:3}this road returns one. One good answer found."],
    ["The other good road skips both ones, and takes only @{a/c:1}the 2.", "B: So two roads work.", "And line 6 adds them up on the way back: @{o/l:2}2 in all."],
    ["One tree, three kinds of question. @{f/s:0}Want all the answers? Save each path. @{f/s:1}Want any one? Stop at the first.", "B: And @{f/s:2}how many? That's what we just did!", "Yes. Learn this one shape, and the whole step gets easier."],
  ],
  "primer-s07": [
    ["How many ways can you pack a bag with 1, 2 and 3? Start with @{t/c:0}an empty bag.", "B?: And for each thing, I take it or leave it? [Yes | No]", "Yes. @{t/c:1}On this side we take it, and @{t/c:2}on this side we leave it."],
    ["@{t/c:1}We take the 1. Now, what about the 2?", "B: Two choices again. @{t/c:3}Take, or @{t/c:4}leave.", "The same question, one level down."],
    ["@{t/c:3}Take the 2, and @{t/c:7}take the 3. The bag is full: 1, 2 and 3.", "B: That's one way to pack. Write it down!", "Done. And now we go one step back."],
    ["@{t/c:7}Take the 3 out again. That's the undo. @{t/c:8}Then try leaving it.", "B: So now the bag has just 1 and 2.", "That little undo is called backtracking. Forget it, and your bag becomes a mess."],
    ["Try every road, and you reach eight ends, @{t/c:7}from the full bag @{t/c:14}to the empty one.", "B: Two choices, three times. Two times two times two!", "And each end is one subset. None missed, and none twice."],
  ],
};

export default C;
