/** What Mithu and Bindu say in the Step 14 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s14-introduction-to-bst": [
    ["This tree has a rule: smaller on the left, bigger on the right. We're looking for 6, and we start @{t/c:0}at 8.", "B: 6 is smaller, so go left.", "Yes. And forget everything @{t/c:2}on the right."],
    ["Now we're at `3`. Left or right?", "B: 6 is bigger, so right!", "And we skipped @{t/c:2}that whole side with a single question."],
    ["There's the `6`. We only looked at three nodes.", "B: And @{t/c:2}10 and @{t/c:3}1 were never touched.", "It's like finding a word in a dictionary. Every look throws a part away."],
    ["And here's a little gift. Walk it left, node, right.", "B: @{r/c:0}1, @{r/c:1}3, @{r/c:2}6, @{r/c:3}8, @{r/c:4}10. They came out sorted!", "Always, in a search tree. Many problems in this step use just that."],
  ],
};

export default C;
