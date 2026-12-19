import type { DsaContent } from "../content-types";
import { addChat } from "../chats";

/**
 * Lazy loaders for every content file: src/data/dsa/content/sNN/<id>.ts (default export).
 * An item whose file exists here is "ready"; `npm run check:roadmap` keeps the roadmap's status in sync.
 */
const files = import.meta.glob<{ default: DsaContent }>("./s*/*.ts");

const byId = new Map<string, () => Promise<{ default: DsaContent }>>();
for (const [path, load] of Object.entries(files)) {
  const id = /\/([^/]+)\.ts$/.exec(path)?.[1];
  if (id) byId.set(id, load);
}

export function hasContent(id: string): boolean {
  return byId.has(id);
}

export async function loadContent(id: string): Promise<DsaContent | null> {
  const load = byId.get(id);
  if (!load) return null;
  const content = (await load()).default;
  return content.kind === "concept" ? addChat(content, Number(id.slice(1, 3))) : content;
}
