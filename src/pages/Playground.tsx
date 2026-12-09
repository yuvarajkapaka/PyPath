import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Workbench } from "@/components/editor/Workbench";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Segmented } from "@/components/ui/Segmented";
import { BLANK_CODE, EXAMPLES } from "@/content/playgroundExamples";
import { usePlayground, type PlaygroundSource } from "@/store/playgroundStore";
import { useProgress, type Snippet } from "@/store/progressStore";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { modKey } from "@/lib/platform";
import { softSpring, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { hasSharedHash, MAX_LINK, readShared, shareLink } from "@/lib/share";

type Pending = { code: string; name: string; stdin?: string; source: PlaygroundSource } | null;

function ago(ts: number) {
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}

const slug = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "") || "main";

export default function Playground() {
  const { code, name, stdin, source, loadKey, setCode, setName, setStdin, load, setSource } = usePlayground();
  const snippets = useProgress((s) => s.snippets);
  const saveSnippet = useProgress((s) => s.saveSnippet);
  const deleteSnippet = useProgress((s) => s.deleteSnippet);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const [tab, setTab] = useState<"examples" | "mine">(source.kind === "snippet" ? "mine" : "examples");
  const [panelOpen, setPanelOpen] = useState(false);
  const [pending, setPending] = useState<Pending>(null);
  const [savedFlash, setSavedFlash] = useState(0);
  const [share, setShare] = useState<{ link: string; copied: boolean } | { tooLong: true } | null>(null);
  const [notice, setNotice] = useState<{ text: string; bad?: boolean } | null>(null);
  const shareInput = useRef<HTMLInputElement>(null);

  const savedSnippet = source.kind === "snippet" ? snippets.find((s) => s.id === source.id) : undefined;
  const example = source.kind === "example" ? EXAMPLES.find((e) => e.id === source.id) : undefined;
  const dirty = savedSnippet
    ? savedSnippet.code !== code || savedSnippet.name !== name
    : example
      ? example.code !== code
      : code.trim() !== BLANK_CODE.trim() && code.trim() !== "";

  const save = useCallback(() => {
    const id = savedSnippet?.id ?? `snip-${Date.now().toString(36)}`;
    const finalName = name.trim() || "Untitled";
    saveSnippet({ id, name: finalName, code, updatedAt: Date.now() });
    if (finalName !== name) setName(finalName);
    setSource({ kind: "snippet", id });
    setTab("mine");
    setSavedFlash((n) => n + 1);
  }, [savedSnippet, name, code, saveSnippet, setName, setSource]);

  // Ctrl/Cmd + S saves.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        save();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save]);

  useEffect(() => {
    if (!savedFlash) return;
    const t = setTimeout(() => setSavedFlash(0), 1600);
    return () => clearTimeout(t);
  }, [savedFlash]);

  /** Opens code, or asks first when that would drop unsaved changes. True if it opened straight away. */
  function open(p: NonNullable<Pending>) {
    if (dirty) {
      setPending(p);
      return false;
    }
    load(p);
    setPending(null);
    if (!desktop) setPanelOpen(false);
    return true;
  }

  // A shared link (/playground#code=…) opens its code here, asking first if that would drop unsaved work.
  const openRef = useRef(open);
  openRef.current = open;
  useEffect(() => {
    async function fromHash() {
      if (!hasSharedHash(location.hash)) return;
      const shared = await readShared(location.hash);
      // Drop the code from the address bar, so a reload doesn't open it again.
      history.replaceState(history.state, "", location.pathname + location.search);
      if (!shared) {
        setNotice({ text: "That share link is damaged or incomplete, so nothing was opened.", bad: true });
        return;
      }
      if (openRef.current({ code: shared.code, name: shared.name, stdin: shared.stdin, source: { kind: "blank" } }))
        setNotice({ text: `Opened "${shared.name}" from a shared link. Save it to keep it in My snippets.` });
    }
    void fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  async function makeLink() {
    const link = await shareLink({ code, name: name.trim() || "Untitled", stdin });
    if (link.length > MAX_LINK) {
      setShare({ tooLong: true });
      return;
    }
    let copied = false;
    try {
      await navigator.clipboard.writeText(link);
      copied = true;
    } catch {
      // No clipboard access (e.g. permissions): the link is shown, selected, to copy by hand.
    }
    setShare({ link, copied });
    requestAnimationFrame(() => shareInput.current?.select());
  }

  function download() {
    const url = URL.createObjectURL(new Blob([code], { type: "text/x-python" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug(name)}.py`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const activeId = source.kind === "blank" ? null : source.id;

  const panel = (
    <div className="glass flex flex-col overflow-hidden rounded-[var(--radius-card)]">
      <div className="border-b border-line p-2">
        <Segmented
          label="Snippet list"
          layoutId="pg-tab"
          value={tab}
          onChange={setTab}
          className="w-full [&>button]:flex-1"
          options={[
            { value: "examples", label: "Examples" },
            {
              value: "mine",
              label: (
                <>
                  My snippets
                  <span className="rounded-full bg-surface-2 px-1.5 font-mono text-[10px] text-muted">{snippets.length}</span>
                </>
              ),
            },
          ]}
        />
      </div>
      <div className="max-h-[22rem] overflow-y-auto p-2 lg:max-h-[calc(100dvh-16rem)]">
        <AnimatePresence mode="wait" initial={false}>
          {tab === "examples" ? (
            <motion.ul
              key="examples"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18 }}
              className="space-y-1"
            >
              {EXAMPLES.map((ex) => (
                <li key={ex.id}>
                  <ListButton
                    active={source.kind === "example" && activeId === ex.id}
                    onClick={() => open({ code: ex.code, name: ex.title, stdin: ex.stdin, source: { kind: "example", id: ex.id } })}
                    title={ex.title}
                    sub={ex.blurb}
                    icon={ex.error ? "bug" : ex.stdin ? "keyboard" : "code"}
                    tone={ex.error ? "danger" : undefined}
                  />
                </li>
              ))}
            </motion.ul>
          ) : (
            <motion.div
              key="mine"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.18 }}
            >
              {snippets.length === 0 ? (
                <div className="px-3 py-8 text-center text-sm text-muted">
                  <Icon name="save" size={24} className="mx-auto mb-2 opacity-60" />
                  Nothing saved yet. Press <b className="text-ink-2">Save</b> (<span className="kbd">{modKey}</span> +{" "}
                  <span className="kbd">S</span>) to keep your code here.
                </div>
              ) : (
                <ul className="space-y-1">
                  <AnimatePresence initial={false}>
                    {snippets.map((s) => (
                      <SnippetRow
                        key={s.id}
                        snippet={s}
                        active={source.kind === "snippet" && activeId === s.id}
                        onOpen={() => open({ code: s.code, name: s.name, source: { kind: "snippet", id: s.id } })}
                        onDelete={() => {
                          deleteSnippet(s.id);
                          if (source.kind === "snippet" && source.id === s.id) setSource({ kind: "blank" });
                        }}
                      />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <Container wide className="pt-8">
      <PageHeader eyebrow="Playground" title="Try anything" subtitle="A free editor for your own experiments. Real Python runs right here in your browser." />

      <div className="grid gap-5 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
        {desktop ? (
          <aside aria-label="Examples and saved snippets" className="sticky top-20">
            {panel}
          </aside>
        ) : (
          <div>
            <Button variant="secondary" className="w-full justify-between" onClick={() => setPanelOpen((o) => !o)} aria-expanded={panelOpen}>
              <span className="inline-flex items-center gap-2">
                <Icon name="book" size={16} /> Examples &amp; my snippets
              </span>
              <motion.span animate={{ rotate: panelOpen ? 180 : 0 }} transition={spring}>
                <Icon name="chevronDown" size={16} />
              </motion.span>
            </Button>
            <AnimatePresence initial={false}>
              {panelOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-3">{panel}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="min-w-0 space-y-3">
          {/* file bar */}
          <div className="flex flex-wrap items-center gap-2">
            <label className="group relative flex min-w-[min(100%,14rem)] flex-1 items-center gap-2 rounded-xl border border-line bg-surface px-3 py-1.5 transition-colors focus-within:border-primary-2/60 hover:border-line-2">
              <Icon name="code" size={15} className="shrink-0 text-muted" />
              <span className="sr-only">Snippet name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value.slice(0, 60))}
                className="min-w-0 flex-1 bg-transparent font-medium text-ink outline-none placeholder:text-muted"
                placeholder="Name your snippet"
                spellCheck={false}
              />
              <AnimatePresence>
                {dirty && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    className="shrink-0 rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent-ink"
                  >
                    {source.kind === "snippet" ? "Edited" : "Not saved"}
                  </motion.span>
                )}
              </AnimatePresence>
            </label>
            <div className="flex items-center gap-1.5">
              <Button onClick={save} variant={dirty ? "primary" : "secondary"} size="md" title={`Save (${modKey} + S)`} className="w-[6.5rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={savedFlash ? "saved" : "save"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Icon name={savedFlash ? "check" : "save"} size={15} />
                    {savedFlash ? "Saved" : "Save"}
                  </motion.span>
                </AnimatePresence>
              </Button>
              <Button
                variant="ghost"
                size="md"
                onClick={() => open({ code: BLANK_CODE, name: "Untitled", source: { kind: "blank" } })}
                title="New file"
                aria-label="New file"
              >
                <Icon name="plus" size={16} />
                <span className="hidden sm:inline">New</span>
              </Button>
              <Button variant="ghost" size="md" onClick={() => void makeLink()} title="Copy a link to this code" aria-label="Share: copy a link to this code">
                <Icon name="share" size={16} />
                <span className="hidden sm:inline">Share</span>
              </Button>
              <Button variant="ghost" size="md" onClick={download} title="Download as a .py file" aria-label="Download as a .py file">
                <Icon name="arrowRight" size={16} className="rotate-90" />
                <span className="hidden sm:inline">.py</span>
              </Button>
            </div>
          </div>

          {/* share link, and the note after opening one */}
          <AnimatePresence>
            {share && (
              <motion.div
                key="share"
                role="status"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={softSpring}
                className="rounded-2xl border border-primary-2/30 bg-primary/[0.07] p-3"
              >
                <div className="flex items-start gap-3">
                  <Icon name={"tooLong" in share ? "info" : share.copied ? "check" : "share"} size={18} className="mt-0.5 shrink-0 text-primary-2" />
                  <p className="min-w-0 flex-1 text-sm text-ink-2">
                    {"tooLong" in share ? (
                      <>This code is too long for a link. Use the <b className="text-ink">.py</b> button to download it and send the file instead.</>
                    ) : (
                      <>
                        <b className="text-ink">{share.copied ? "Link copied." : "Copy this link."}</b> Whoever opens it gets this code (and its Input) in their own
                        Playground. The code lives inside the link: nothing is uploaded.
                      </>
                    )}
                  </p>
                  <button type="button" onClick={() => setShare(null)} aria-label="Close" className="grid size-7 shrink-0 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink">
                    <Icon name="x" size={15} />
                  </button>
                </div>
                {!("tooLong" in share) && (
                  <div className="mt-2 flex gap-2 sm:pl-[1.875rem]">
                    <input
                      ref={shareInput}
                      readOnly
                      value={share.link}
                      aria-label="Share link"
                      onFocus={(e) => e.target.select()}
                      className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-ink-2 outline-none focus:border-primary-2/60"
                    />
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        navigator.clipboard.writeText(share.link).then(
                          () => setShare({ link: share.link, copied: true }),
                          () => shareInput.current?.select(),
                        )
                      }
                    >
                      <Icon name="copy" size={14} /> Copy
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
            {notice && !pending && (
              <motion.div
                key="notice"
                role={notice.bad ? "alert" : "status"}
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={softSpring}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-3",
                  notice.bad ? "border-danger/30 bg-danger/[0.07]" : "border-success/30 bg-success/[0.07]",
                )}
              >
                <Icon name={notice.bad ? "info" : "share"} size={18} className={cn("shrink-0", notice.bad ? "text-danger" : "text-success")} />
                <p className="min-w-0 flex-1 text-sm text-ink-2">{notice.text}</p>
                <button type="button" onClick={() => setNotice(null)} aria-label="Close" className="grid size-7 shrink-0 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink">
                  <Icon name="x" size={15} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* unsaved-changes guard */}
          <AnimatePresence>
            {pending && (
              <motion.div
                role="alertdialog"
                aria-label="Unsaved changes"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={softSpring}
                className="flex flex-wrap items-center gap-3 rounded-2xl border border-accent/30 bg-accent/[0.07] p-3"
              >
                <Icon name="info" size={18} className="shrink-0 text-accent-ink" />
                <p className="min-w-0 flex-1 text-sm text-ink-2">
                  <b className="text-ink">"{name || "Untitled"}"</b> has changes that aren't saved. Open <b className="text-ink">"{pending.name}"</b> anyway?
                </p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => {
                      save();
                      load(pending);
                      setPending(null);
                    }}
                  >
                    Save, then open
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      load(pending);
                      setPending(null);
                    }}
                  >
                    Discard changes
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setPending(null)}>
                    Cancel
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Workbench
            key={loadKey}
            initialCode={code}
            code={code}
            onCodeChange={setCode}
            initialStdin={stdin}
            onStdinChange={setStdin}
            showInput="auto"
            layout="side"
            minLines={16}
            maxLines={desktop ? 28 : 18}
            fileName={`${slug(name)}.py`}
            trackKey="playground"
            emptyOutputText="Press Run to see what your code prints."
            ariaLabel="Playground code editor"
          />
        </div>
      </div>
    </Container>
  );
}

function ListButton({
  active,
  onClick,
  title,
  sub,
  icon,
  tone,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  sub: string;
  icon: "code" | "bug" | "keyboard" | "save";
  tone?: "danger";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={cn(
        "relative flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors",
        active ? "bg-primary/15" : "hover:bg-surface-2",
      )}
    >
      {active && (
        <motion.span
          layoutId="pg-active"
          transition={spring}
          className="absolute inset-y-2 left-0 w-1 rounded-full bg-primary-2"
          aria-hidden="true"
        />
      )}
      <span
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-lg border",
          tone === "danger" ? "border-danger/25 bg-danger/10 text-danger" : "border-line bg-surface-2 text-primary-2",
        )}
      >
        <Icon name={icon} size={15} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-ink">{title}</span>
        <span className="block truncate text-xs text-muted">{sub}</span>
      </span>
    </button>
  );
}

function SnippetRow({
  snippet,
  active,
  onOpen,
  onDelete,
}: {
  snippet: Snippet;
  active: boolean;
  onOpen: () => void;
  onDelete: () => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <motion.li
      layout
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.22 }}
      className="group relative overflow-hidden"
    >
      <ListButton active={active} onClick={onOpen} title={snippet.name} sub={`Saved ${ago(snippet.updatedAt)}`} icon="save" />
      <div className="absolute top-1/2 right-1.5 flex -translate-y-1/2 items-center gap-1">
        {confirm ? (
          <>
            <button
              type="button"
              onClick={onDelete}
              className="rounded-lg bg-danger px-2 py-1 text-xs font-semibold text-white"
              aria-label={`Yes, delete ${snippet.name}`}
            >
              Delete
            </button>
            <button
              type="button"
              onClick={() => setConfirm(false)}
              className="grid size-7 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink"
              aria-label="Keep it"
            >
              <Icon name="x" size={14} />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setConfirm(true);
              clearTimeout(timer.current);
              timer.current = setTimeout(() => setConfirm(false), 4000);
            }}
            className="grid size-7 place-items-center rounded-lg text-muted opacity-100 transition-opacity hover:bg-danger/10 hover:text-danger focus-visible:opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
            aria-label={`Delete ${snippet.name}`}
            title="Delete"
          >
            <Icon name="trash" size={14} />
          </button>
        )}
      </div>
    </motion.li>
  );
}
