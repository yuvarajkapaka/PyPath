/** What Mithu and Bindu say in the Step 18 scenes. See src/content/chat.ts for the format. */
import type { Chats } from "../../../content/chat.ts";

const C: Chats = {
  "s18-bit-prerequisites-for-trie-problems": [
    ["XOR gives a one where two bits are different. So the best partner for 5 is its opposite.", "B: Opposites attract?", "Here they do! We'll go bit by bit, from @{x/c:0}the left."],
    ["@{x/c:0}The first bit of 5 is zero, so we want a one. @{c/v:1}10 and @{c/v:2}12 both have it.", "B: And @{c/v:0}3 is out.", "This bit is worth 8, so it matters the most."],
    ["@{x/c:1}The next bit is a one. So now we want a zero.", "B: @{c/v:1}10 has it, and @{c/v:2}12 doesn't.", "So 10 wins, and @{v/v:ans}the answer grows by 4."],
    ["The last two bits are opposites as well, so we get @{v/v:ans}all ones. That's 15.", "B?: What if 12 had better bits at the end? [It wouldn't help | 12 would win]", "It wouldn't help. One high bit beats all the lower ones together. That's why we start on the left."],
  ],
  "primer-s18": [
    ["A trie is a tree of letters. Your phone can use one to guess the word you're typing. Now there's only @{g/c:•}the root.", "B: No words at all?", "Not yet. Let's add some."],
    ["Add the word car, one letter at a time: @{g/c:c}C, @{g/c:a}A, @{g/c:r}R.", "B: And what's the star?", "@{g/c:r}It says: a word ends here."],
    ["Now cat. We already have @{g/c:c}C and @{g/c:a}A.", "B: So we only add @{g/c:t}the T!", "Yes. Words that start the same share the same path."],
    ["Is cat in there? Follow @{g/c:c}C, @{g/c:a}A, @{g/c:t}T. And the T has a star. Yes!", "B?: And with a million words? [Still three steps | A million steps]", "Still three steps. It depends on your word, not on how many there are."],
    ["Does anything start with C, A? @{g/c:c}We can @{g/c:a}walk there, so @{t/v:0}yes.", "B?: And is it a word by itself? [No | Yes]", "@{g/c:a}There's no star here, so @{t/v:1}no. The star makes all the difference."],
  ],
};

export default C;
