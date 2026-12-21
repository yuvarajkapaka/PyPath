/**
 * The little of the browser that the stores and cloud sync touch, for tests that run in Node:
 * localStorage (zustand persist), window and document events, and navigator.onLine.
 */

class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  getItem(key: string) {
    return this.map.get(key) ?? null;
  }
  key(i: number) {
    return [...this.map.keys()][i] ?? null;
  }
  removeItem(key: string) {
    this.map.delete(key);
  }
  setItem(key: string, value: string) {
    this.map.set(key, String(value));
  }
}

const g = globalThis as Record<string, unknown>;
const storage = new MemoryStorage();
// Node 24 has its own localStorage getter (unusable without a file), so plain assignment isn't enough.
Object.defineProperty(globalThis, "localStorage", { configurable: true, value: storage });
// zustand's persist reads window.localStorage.
g.window ??= Object.assign(new EventTarget(), { localStorage: storage, location: { reload() {} } });
g.document ??= Object.assign(new EventTarget(), { visibilityState: "visible" });
Object.defineProperty(globalThis.navigator, "onLine", { configurable: true, get: () => true });
