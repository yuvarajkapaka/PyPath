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
