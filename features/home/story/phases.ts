import { smooth } from "@/components/motion/frame";
import { story } from "@/content/story";

/**
 * One scroll, one phase. While the story is on the screen, a scroll, a swipe or a key does not move the page: it plays
 * the next phase of the film at its own speed, with its own sound, and the film then waits. Scrolling up goes back a
 * phase. After the last phase, and before the first, the page scrolls on as usual.
 */
const { path, from, rest, speed } = story.film;
const LAST = story.moments.length - 1;

/** Where a second of the film is in the story, in moments. */
export function momentAt(s: number) {
  const i = path.findIndex(([, t]) => t > s);
  if (i < 1) return path[i < 0 ? path.length - 1 : 0][0];
  const [a, t0] = path[i - 1], [b, t1] = path[i];
  return a + ((b - a) * (s - t0)) / (t1 - t0);
}

export function phases(el: HTMLElement, stage: HTMLElement, v: HTMLVideoElement) {
  let active = false, leaving = false, sound = false, asked = false;
  let step = -1, mode: "still" | "play" | "back" = "still", side: "above" | "below" = "above";
  let time = 0, back = { from: 0, to: 0, q: 0, takes: 0 };
  let a = 0, b = 1, lastY = -1, movedAt = 0;
  // What the hand is doing: one long push of a wheel or a trackpad is one scroll, however many events it sends.
  let inputAt = -1e9, touchAt = -1e9, wheelAt = -1e9, stepAt = -1e9, tail = 0, same = 0, lastD = 0, touchY = 0, used = true;

  const jump = (y: number) => window.scrollTo({ top: y, behavior: "instant" });
  const hold = () => a + ((b - a) * (step + 0.5)) / (LAST + 1);
  const still = () => { mode = "still"; v.pause(); };

  function measure() {
    const r = el.getBoundingClientRect(), pad = parseFloat(getComputedStyle(el).paddingTop), top = parseFloat(getComputedStyle(stage).top) || 0;
    a = window.scrollY + r.top + pad - top;
    b = a + r.height - pad - stage.offsetHeight;
  }

  /** Runs the film back to the start of a phase, then plays it. */
  function replay(n: number) {
    step = n;
    v.pause();
    back = { from: v.currentTime, to: from[n], q: 0, takes: Math.min(0.8, 0.25 + Math.abs(v.currentTime - from[n]) * 0.12) };
    time = v.currentTime;
    mode = "back";
  }

  function go(n: number) {
    stepAt = performance.now();
    if (n < 0) return leave(-1);
    if (n > LAST) return leave(1);
    if (n <= step || v.currentTime > from[n] + 0.3) return replay(n);
    if (n > step + 1 && n > 0) v.currentTime = rest[n - 1];
    step = n;
    mode = "play";
  }

  function leave(dir: 1 | -1) {
    still();
    active = false;
    leaving = true;
    side = dir > 0 ? "below" : "above";
    const y = dir > 0 ? b : a;
    jump(y);
    window.scrollTo({ top: y + dir * window.innerHeight * 0.75, behavior: "smooth" });
  }

  /** The menu lies over the page: what happens there is not for the story. */
  const covered = () => document.querySelector("dialog[open]") !== null;

  function wheel(e: WheelEvent) {
    if (covered()) return;
    const now = performance.now(), d = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1), gap = now - wheelAt;
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    inputAt = wheelAt = now;
    same = Math.abs(d - lastD) < 1 ? same + 1 : 0;
    // A new push: after a pause, or clearly stronger than the push that is running out, or a wheel that keeps turning.
    const fresh = gap > 160 || (d > tail * 1.8 + 12 && now - stepAt > 450) || (same > 2 && d >= 40 && now - stepAt > 1100);
    tail = gap > 160 ? d : Math.max(d, tail * 0.85);
    lastD = d;
    if (!active) return;
    if (e.cancelable) e.preventDefault();
    if (fresh && d >= 4 && now - stepAt > 300) go(step + Math.sign(e.deltaY));
  }
  function touchstart(e: TouchEvent) { touchY = e.touches[0].clientY; used = !active; touchAt = performance.now(); }
  function touchmove(e: TouchEvent) {
    if (covered()) return;
    touchAt = performance.now();
    if (!active || e.touches.length > 1) return;
    if (e.cancelable) e.preventDefault();
    const d = touchY - e.touches[0].clientY;
    if (used || Math.abs(d) < 36) return;
    used = true;
    go(step + Math.sign(d));
  }
  const touchend = () => { touchAt = performance.now(); };
  function key(e: KeyboardEvent) {
    const on = e.target as HTMLElement;
    if (covered()) return;
    if (e.metaKey || e.ctrlKey || e.altKey || on.closest?.("input, textarea, select, [contenteditable]")) return;
    if (e.key === "Home" || e.key === "End") { free(); return; }
    const down = e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey), up = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey);
    if ((!down && !up) || (e.key === " " && on.closest?.("button, a"))) return;
    inputAt = performance.now();
    if (!active) return;
    e.preventDefault();
    if (!e.repeat) go(step + (down ? 1 : -1));
  }
  /** A link or a jump to another part of the page passes the story without stopping. */
  function free() { if (active) still(); active = false; leaving = true; }
  const click = (e: MouseEvent) => { if ((e.target as HTMLElement).closest?.('a[href*="#"]')) free(); };
  const hidden = () => { if (document.hidden) v.pause(); };

  window.addEventListener("wheel", wheel, { passive: false });
  window.addEventListener("touchstart", touchstart, { passive: true });
  window.addEventListener("touchmove", touchmove, { passive: false });
  window.addEventListener("touchend", touchend, { passive: true });
  window.addEventListener("keydown", key);
  document.addEventListener("click", click);
  document.addEventListener("visibilitychange", hidden);

  /** Where the page is, and whether the story holds it. */
  function follow(now: number) {
    measure();
    const y = window.scrollY, inside = y > a + 1 && y < b - 1;
    if (Math.abs(y - lastY) > 0.5) { movedAt = now; lastY = y; }
    const settled = now - movedAt > 150, recent = now - inputAt < 500 || now - touchAt < 1600;
    if (!inside) {
      if (active) { still(); active = false; }
      leaving = false;
      side = y <= a + 1 ? "above" : "below";
      step = side === "above" ? -1 : LAST;
      // Passed by a link: show the end when the page comes back up, and the start from above.
      if (side === "below" && v.currentTime < rest[LAST] - 0.1 && !v.seeking) v.currentTime = rest[LAST];
      if (side === "above" && v.currentTime > 0.05 && !v.seeking && stage.getBoundingClientRect().top > window.innerHeight) v.currentTime = 0;
      return;
    }
    if (leaving) { if (!settled) return; leaving = false; }
    const here = Math.min(LAST, Math.floor(((y - a) / (b - a)) * (LAST + 1)));
    if (!active) {
      if (!recent && !settled) return;
      active = true;
      used = true;
      stepAt = now;
      if (!recent) { step = here - 1; go(here); }
      else if (side === "below") { step = LAST; still(); }
      else { step = -1; go(0); }
      jump(hold());
    } else if (settled && !recent && Math.abs(y - hold()) > (b - a) / (LAST + 1)) {
      go(here);
      jump(hold());
    } else if ((settled && Math.abs(y - hold()) > 2) || y > b - 80 || y < a + 20) jump(hold());
  }

  function run(dt: number) {
    if (mode === "back") {
      back.q = Math.min(1, back.q + dt / back.takes);
      time = back.from + (back.to - back.from) * smooth(back.q);
      if (!v.seeking) { v.currentTime = time; if (back.q >= 1) mode = "play"; }
      return;
    }
    time = v.currentTime;
    if (mode !== "play") return;
    if (time >= rest[step] - 0.02) return still();
    // A scroll during a phase ends that phase quickly and goes on to the next.
    const skip = step > 0 && time < rest[step - 1] - 0.1, rate = skip ? 5 : speed.findLast(([t]) => t <= time + 0.01)![1];
    if (v.playbackRate !== rate) v.playbackRate = rate;
    v.muted = !sound || skip;
    if (v.paused && !asked && !document.hidden) {
      asked = true;
      v.play().catch(() => { sound = false; }).finally(() => { asked = false; });
    }
  }

  return {
    /** Called for each frame of the page once the film is here; gives the place in the story, in moments. */
    tick(dt: number, now: number) {
      follow(now);
      run(dt);
      return momentAt(time);
    },
    next() { if (active) go(step + 1); },
    sound(on: boolean) {
      sound = on;
      v.muted = !on;
      // Inside the click, so that the browser lets the film be heard; the phase starts again from its first word.
      if (on && active) { void v.play().catch(() => {}); replay(step); }
    },
    stop() {
      still();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchstart);
      window.removeEventListener("touchmove", touchmove);
      window.removeEventListener("touchend", touchend);
      window.removeEventListener("keydown", key);
      document.removeEventListener("click", click);
      document.removeEventListener("visibilitychange", hidden);
    },
  };
}
