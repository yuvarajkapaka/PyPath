/**
 * Share playground code as a link. The code travels inside the URL's #fragment (deflate + base64url),
 * so nothing is uploaded: the fragment never reaches a server.
 */
export interface SharedCode {
  code: string;
  name: string;
  stdin?: string;
}

const PREFIX = "#code=";
/** Links longer than this get unwieldy in chat apps; past it we suggest downloading the .py instead. */
export const MAX_LINK = 8000;

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(stream));
  return new Uint8Array(await out.arrayBuffer());
}

function toBase64Url(bytes: Uint8Array) {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(s: string) {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

export async function shareLink(data: SharedCode, base = `${location.origin}/playground`): Promise<string> {
  const payload: SharedCode = { code: data.code, name: data.name };
  if (data.stdin) payload.stdin = data.stdin;
  const packed = await pipe(new TextEncoder().encode(JSON.stringify(payload)), new CompressionStream("deflate-raw"));
  return base + PREFIX + toBase64Url(packed);
}

/** Reads a shared snippet from a location hash; null if there isn't one or it's damaged. */
export async function readShared(hash: string): Promise<SharedCode | null> {
  // A sane link is a few KB; refuse giant ones rather than inflate them.
  if (!hash.startsWith(PREFIX) || hash.length > 200_000) return null;
  try {
    const raw = await pipe(fromBase64Url(hash.slice(PREFIX.length)), new DecompressionStream("deflate-raw"));
    const d = JSON.parse(new TextDecoder().decode(raw)) as Partial<SharedCode>;
    if (typeof d.code !== "string") return null;
    return {
      code: d.code.slice(0, 100_000),
      name: (typeof d.name === "string" && d.name.trim() ? d.name : "Shared code").slice(0, 60),
      stdin: typeof d.stdin === "string" ? d.stdin.slice(0, 20_000) : undefined,
    };
  } catch {
    return null;
  }
}

export const hasSharedHash = (hash: string) => hash.startsWith(PREFIX);
