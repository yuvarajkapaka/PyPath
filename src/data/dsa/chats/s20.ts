/** What Mithu and Bindu say in the Step 20 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "primer-s20": [
    ["Which numbers up to `30` are prime? We start by trusting all of them. Except `1`.", "B: Why not 1?", "A prime can be divided by exactly two numbers: one, and itself. For 1, that's the same number."],
    ["`2` is prime. So every second number after it is out: `4`, `6`, `8`, and so on.", "B: Because 2 divides all of them.", "Half the grid, gone in one go."],
    ["Next, `3`. We cross out its multiples, but we start at `9`.", "B: Why not at 6?", "6 is already gone. 2 took care of it."],
    ["@{g/c:0,3}4 is crossed out, so skip it. `5` is next, and we start at `25`.", "B?: And after 5? [We can stop | Try 6 | Try 7]", "6 times 6 is 36, and that's past 30. So we can stop."],
    ["Everything still standing is prime: `2`, `3`, `5`, `7`, and on to `29`.", "B: And we never divided anything!", "Not once. We only counted in steps, and crossed out. This trick is over two thousand years old."],
  ],
};

export default C;
