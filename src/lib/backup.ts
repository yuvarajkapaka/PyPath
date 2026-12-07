/**
 * Progress backup: everything PyPath keeps in this browser (lessons, XP, badges, DSA track and
 * review queue, notes, saved code, playground, settings) lives in localStorage under "pypath-*"
 * keys. A backup is those keys as one JSON file; restoring writes them back and reloads the page,
 * so every store starts again from the restored data.
 */

const PREFIX = "pypath-";
const APP = "pypath";
const FORMAT = 1;

interface BackupFile {
  app: typeof APP;
  format: number;
  exportedAt: string;
  data: Record<string, string>;
}

function pypathKeys(): string[] {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k?.startsWith(PREFIX)) keys.push(k);
  }
  return keys.sort();
}

/** True when there's something worth backing up. */
export function hasSavedData(): boolean {
  return pypathKeys().length > 0;
}

export function makeBackup(): BackupFile {
  const data: Record<string, string> = {};
  for (const k of pypathKeys()) data[k] = localStorage.getItem(k) ?? "";
  return { app: APP, format: FORMAT, exportedAt: new Date().toISOString(), data };
}

/** Save the backup as a .json download. */
export function downloadBackup() {
  const backup = makeBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pypath-backup-${backup.exportedAt.slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Read and check a backup file. Throws an Error with a plain-English message if it isn't one. */
export function parseBackup(text: string): BackupFile {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("That file isn't a PyPath backup (it isn't valid JSON).");
  }
  const b = parsed as Partial<BackupFile> | null;
  if (!b || b.app !== APP || typeof b.data !== "object" || b.data === null) {
    throw new Error("That file isn't a PyPath backup.");
  }
  if (typeof b.format !== "number" || b.format > FORMAT) {
    throw new Error("This backup was made by a newer version of PyPath. Reload the page to update, then try again.");
  }
  const entries = Object.entries(b.data);
  if (!entries.length) throw new Error("This backup is empty.");
  for (const [k, v] of entries) {
    if (!k.startsWith(PREFIX) || typeof v !== "string") throw new Error("This backup is damaged and can't be restored.");
    try {
      JSON.parse(v);
    } catch {
      throw new Error("This backup is damaged and can't be restored.");
    }
  }
  return b as BackupFile;
}

/** Replace this browser's PyPath data with the backup's, then reload. */
export function restoreBackup(backup: BackupFile) {
  for (const k of pypathKeys()) localStorage.removeItem(k);
  for (const [k, v] of Object.entries(backup.data)) localStorage.setItem(k, v);
  window.location.reload();
}

/** A short summary of a backup for the confirm step, e.g. "12 lessons done · 840 XP · saved 7 Dec 2026". */
export function describeBackup(backup: BackupFile): string {
  const parts: string[] = [];
  try {
    const s = JSON.parse(backup.data[`${PREFIX}progress`] ?? "{}").state ?? {};
    const lessons = Object.keys(s.completed ?? {}).length;
    parts.push(`${lessons} lesson${lessons === 1 ? "" : "s"} done`);
    if (typeof s.xp === "number") parts.push(`${s.xp} XP`);
  } catch {
    // Already checked by parseBackup; a summary is optional anyway.
  }
  const d = new Date(backup.exportedAt);
  if (!Number.isNaN(d.getTime())) parts.push(`saved ${d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}`);
  return parts.join(" · ");
}
