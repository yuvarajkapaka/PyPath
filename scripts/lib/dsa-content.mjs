// Loads every DSA content file (src/data/dsa/content/sNN/<id>.ts) together with its roadmap item.
import { existsSync, readdirSync } from "node:fs";

const ROOT = new URL("../../src/data/dsa/content/", import.meta.url);

export function contentFiles() {
  const out = [];
  if (!existsSync(ROOT)) return out;
  for (const dir of readdirSync(ROOT, { withFileTypes: true })) {
    if (!dir.isDirectory() || !/^s\d\d$/.test(dir.name)) continue;
    for (const f of readdirSync(new URL(`${dir.name}/`, ROOT))) {
      if (f.endsWith(".ts")) out.push({ dir: dir.name, id: f.slice(0, -3), url: new URL(`${dir.name}/${f}`, ROOT) });
    }
  }
  return out;
}

/** What the buddies say over the DSA scenes: concept or primer id → lines per frame (src/data/dsa/chats/sNN.ts). */
export async function loadDsaChats() {
  const dir = new URL("../../src/data/dsa/chats/", import.meta.url);
  const out = [];
  for (const f of readdirSync(dir).filter((n) => /^s\d\d\.ts$/.test(n)))
    for (const [id, chat] of Object.entries((await import(new URL(f, dir).href)).default)) out.push({ id, chat, step: f.slice(0, 3) });
  return out;
}

/** The step primers (src/data/dsa/primers/sNN.ts). */
export async function loadPrimers() {
  const dir = new URL("../../src/data/dsa/primers/", import.meta.url);
  const files = readdirSync(dir).filter((n) => /^s\d\d\.ts$/.test(n));
  return Promise.all(files.map(async (f) => ({ file: f, content: (await import(new URL(f, dir).href)).default })));
}

export async function loadAllContent() {
  const { DSA_ITEMS } = await import("../../src/data/dsa/index.ts");
  const byId = new Map(DSA_ITEMS.map((it) => [it.id, it]));
  const out = [];
  for (const f of contentFiles()) {
    const item = byId.get(f.id);
    const content = (await import(f.url.href)).default;
    out.push({ item, content, file: f });
  }
  out.sort((a, b) => (a.item?.step ?? 99) - (b.item?.step ?? 99) || (a.item?.index ?? 0) - (b.item?.index ?? 0));
  return out;
}
