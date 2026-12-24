"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isSmall } from "@/config/screens";
import { makeEffects, type Effect } from "./effects";
import { animate, type Point } from "./frame";

/**
 * All scroll and cursor motion on the site, in one frame loop. Sections opt in with data attributes:
 *   data-show="cards|pop|grow|wipe"  builds up as it scrolls into view, and back down when scrolling up
 *   data-count                       a number that counts up to its own text the same way
 *   data-par="60"                    drifts by this many px while its parent crosses the screen
 *   data-sx / data-sy="-60"          moves by this many px over the first screen of scrolling
 *   data-drift="0.012"               follows the cursor a little, inside the nearest data-move
 *   data-stairs, data-split, data-wave   the staircase, the before/after slider, the sound wave (cursor or finger)
 * Scroll effects follow the scroll position in both directions; nothing plays only once. Everything eases, nothing bounces.
 * With reduced motion, pages show their finished state. Each effect is one small object in effects.ts.
 */
function start(root: HTMLElement) {
  let mouse: Point | null = null, pointer: Point | null = null, effects: Effect[] | null = null;
  const onMove = (e: PointerEvent) => { pointer = { x: e.clientX, y: e.clientY }; if (e.pointerType === "mouse") mouse = pointer; };
  const onLeave = () => { mouse = pointer = null; };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  // A finger that is lifted is gone; the page took it over when it scrolls.
  const onUp = (e: PointerEvent) => { if (e.pointerType !== "mouse") pointer = null; };
  window.addEventListener("pointerdown", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);

  const stop = animate(
    (dt, now) => {
      effects ??= makeEffects(root);
      const frame = { dt, now, height: window.innerHeight, wide: !isSmall(), mouse, pointer };
      for (const e of effects) e.frame(frame);
    },
    () => {
      effects?.forEach((e) => e.still());
      effects = null;
    },
    () => true,
  );
  return () => {
    stop();
    for (const e of ["pointermove", "pointerdown"] as const) window.removeEventListener(e, onMove);
    for (const e of ["pointerup", "pointercancel"] as const) window.removeEventListener(e, onUp);
    document.removeEventListener("pointerleave", onLeave);
  };
}

/** SiteShell has it once. It finds the moving parts again each time another page opens. */
export function MotionRoot() {
  const page = usePathname();
  useEffect(() => start(document.querySelector<HTMLElement>(".od")!), [page]);
  return null;
}
