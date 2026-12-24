export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
/** Starts fast and arrives slowly. */
export const easeOut = (q: number) => 1 - Math.pow(1 - q, 3);
/** Starts and arrives slowly. */
export const smooth = (t: number) => t * t * (3 - 2 * t);

export interface Point {
  x: number;
  y: number;
}

/** Moves s towards the target; true while it is still moving. */
export function follow(s: Point, tx: number, ty: number, dt: number, speed = 8) {
  const k = 1 - Math.exp(-dt * speed), dx = tx - s.x, dy = ty - s.y;
  s.x += dx * k;
  s.y += dy * k;
  return Math.abs(dx) + Math.abs(dy) > 0.05;
}

const CALM = "(prefers-reduced-motion: reduce)";
/** True when this person asked their device for less motion. */
export const prefersCalm = () => window.matchMedia(CALM).matches;

/** What can set the page in motion. After the last of these, everything has arrived within REST milliseconds. */
const WAKE = ["scroll", "resize", "pointermove", "pointerdown", "pointerup", "load"] as const;
const REST = 2000;

/**
 * Runs cb every frame while motion is allowed; still() puts the page back to its finished state. While `rests` says so, it
 * stops when nothing has happened for a while, and starts again with the next scroll or touch: a phone that lies still uses
 * no battery.
 */
export function animate(cb: (dt: number, now: number) => void, still: () => void, rests: () => boolean) {
  const calm = window.matchMedia(CALM);
  let raf = 0, last = 0, wokenAt = 0;
  const tick = (now: number) => {
    cb(Math.min(0.032, (now - last) / 1000), now);
    last = now;
    raf = now - wokenAt > REST && rests() ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => {
    wokenAt = performance.now();
    if (raf || calm.matches) return;
    last = wokenAt;
    raf = requestAnimationFrame(tick);
  };
  const set = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (calm.matches) still();
    else wake();
  };
  calm.addEventListener("change", set);
  for (const e of WAKE) window.addEventListener(e, wake, { passive: true });
  set();
  return () => { cancelAnimationFrame(raf); for (const e of WAKE) window.removeEventListener(e, wake); calm.removeEventListener("change", set); still(); };
}
