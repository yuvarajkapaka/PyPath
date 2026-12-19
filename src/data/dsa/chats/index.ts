import type { ConceptContent } from "../content-types";
import { withChat, type Chats } from "../../../content/chat.ts";

/**
 * What Mithu and Bindu say in the DSA scenes: src/data/dsa/chats/sNN.ts, keyed by concept id or "primer-sNN".
 * The format is explained in src/content/chat.ts; `npm run check:talks` wants a chat for every scene.
 */
const files = import.meta.glob<{ default: Chats }>("./s*.ts");

/** Adds the buddies' lines to a concept. Without them (say, offline) Mithu reads the captions instead. */
export async function addChat(content: ConceptContent, step: number): Promise<ConceptContent> {
  if (content.visual?.kind !== "scene") return content;
  const load = files[`./s${String(step).padStart(2, "0")}.ts`];
  const chats = await load?.().catch(() => null);
  return chats ? { ...content, visual: withChat(content.visual, chats.default[content.id]) } : content;
}
