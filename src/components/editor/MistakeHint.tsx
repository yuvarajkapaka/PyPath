import { SpokenText } from "@/components/talk/SpokenText";
import { Icon } from "@/components/ui/Icon";
import { useNarrator } from "@/lib/speech/speaker";
import { cn } from "@/lib/cn";

/**
 * "Likely cause" under a wrong answer: what kind of mistake it looks like (src/python/mistakes.py),
 * with a button that reads it out and lights the words up as they're said.
 */
export function MistakeHint({ text, className }: { text: string; className?: string }) {
  const narrator = useNarrator();
  const speaking = narrator.text === text;
  return (
    <div className={cn("flex gap-2.5 rounded-xl border border-accent/35 bg-accent/[0.08] px-3 py-2.5 text-sm", className)}>
      <Icon name="bulb" size={17} className="mt-0.5 shrink-0 text-accent-ink" />
      <p className="min-w-0 flex-1 text-ink-2">
        <span className="font-semibold text-ink">Likely cause: </span>
        <SpokenText text={text} range={speaking ? narrator.range : null} token={speaking ? narrator.token : null} />
      </p>
      <button
        type="button"
        onClick={() => (speaking ? narrator.stop() : narrator.say(text))}
        aria-label={speaking ? "Stop reading" : "Read the likely cause aloud"}
        aria-pressed={speaking}
        className="-my-1 -mr-1 grid size-8 shrink-0 place-items-center self-start rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-ink"
      >
        <Icon name={speaking ? "stop" : "volume"} size={16} />
      </button>
    </div>
  );
}
