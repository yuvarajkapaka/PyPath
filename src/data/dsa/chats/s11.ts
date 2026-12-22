/** What Mithu and Bindu say in the Step 11 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s11-theory": [
    ["Find the longest stretch with at most one zero. Think of a window that can stretch, from @{a/c:0}left to @{a/c:3}right.", "B?: It has @{a/c:1}one zero inside. Is that allowed? [Yes, one is fine | No]", "One is fine. Four items, so `best` is `4`."],
    ["We stretch to the right, and in comes @{a/c:4}another zero.", "B: That's @{v/v:zeros}two zeros! Too many.", "The window is broken. So we stop stretching, and fix it."],
    ["Now pull in the left side. Drop the @{a/c:0}1. Still broken. @{a/c:1}Drop the zero. Fixed!", "B?: So we don't start all over again? [Never | Yes]", "Never. @{a/c:2}The left side only moves forward."],
    ["Stretch again, up to @{a/c:5}the end. That's four items.", "B: The same as before, so `best` stays.", "Right. A tie doesn't change anything."],
    ["Both ends only ever move to the right. So each item comes in once, and leaves at most once.", "B: So it's quick, even with a loop inside a loop?", "Yes! Count the moves, not the loops."],
  ],
};

export default C;
