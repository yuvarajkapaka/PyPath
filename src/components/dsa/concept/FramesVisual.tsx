import { useMemo } from "react";
import type { FramesConceptVisual } from "@/data/dsa/content-types";
import type { SceneVisual as Scene } from "@/content/visual";
import { SceneVisual } from "@/components/visual/SceneVisual";

/**
 * A pre-scripted row animation (cells, highlights, dimmed cells, pointers), shown with the same
 * player as the scene visuals: each frame becomes one "row" panel.
 */
export function FramesVisual({ visual }: { visual: FramesConceptVisual }) {
  const scene = useMemo<Scene>(
    () => ({
      kind: "scene",
      title: visual.title,
      frames: visual.frames.map((f) => ({
        caption: f.caption,
        panels: [{ kind: "row", id: "row", cells: f.cells, hi: f.highlight, dim: f.dim, pointers: f.pointers }],
      })),
    }),
    [visual],
  );
  return <SceneVisual visual={scene} tone="dsa" />;
}
