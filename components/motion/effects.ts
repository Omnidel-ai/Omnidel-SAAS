import { clamp, easeOut, follow, type Point } from "./frame";

/** What every effect gets for a frame. `mouse` is null without a mouse; `pointer` is also a finger. */
export interface Frame {
  dt: number;
  now: number;
  height: number;
  wide: boolean;
  mouse: Point | null;
  pointer: Point | null;
}

/** One kind of motion. `frame` moves its elements; `still` puts them in their finished state. */
export interface Effect {
  frame(f: Frame): void;
  still(): void;
}

/** Finds an effect's elements on the page. To add a kind of motion, write one of these and add it to EFFECTS. */
type MakeEffect = (root: HTMLElement) => Effect;

const all = (root: HTMLElement, query: string) => [...root.querySelectorAll<HTMLElement>(query)];
const shift = (el: HTMLElement, s: Point) => { el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`; };
/** How far an element has come into view: 0 at the bottom edge, 1 once it is `span` screens up. The page's end counts as arrived. */
const arrived = (el: HTMLElement, height: number, span: number) => clamp((height * 0.98 - el.getBoundingClientRect().top) / (height * span));

/** data-drift, data-par, data-sx, data-sy: following the cursor, the scroll, or the first screen of scrolling. */
const drift: MakeEffect = (root) => {
  const num = (el: HTMLElement, name: string) => Number(el.getAttribute(name) ?? 0);
  const items = all(root, "[data-drift],[data-par],[data-sx],[data-sy]").map((el) => ({
    el,
    host: (el.closest("[data-move]") ?? el.parentElement) as HTMLElement,
    k: num(el, "data-drift"), par: num(el, "data-par"), sx: num(el, "data-sx"), sy: num(el, "data-sy"),
    s: { x: 0, y: 0 },
  }));
  return {
    frame({ dt, height, wide, mouse }) {
      for (const m of items) {
        const r = m.host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > height + 200) continue;
        let x = 0, y = 0;
        if (m.k && mouse && mouse.y > r.top - 80 && mouse.y < r.bottom + 80) { x = (mouse.x - r.left - r.width / 2) * m.k; y = (mouse.y - r.top - r.height / 2) * m.k; }
        if (m.par) y += clamp((r.top + r.height / 2 - height / 2) / height, -1, 1) * m.par * (wide ? 1 : 0.5);
        if (wide && (m.sx || m.sy)) { const q = clamp(window.scrollY / (height * 0.75)); x += q * m.sx; y += q * m.sy; }
        if (follow(m.s, x, y, dt)) shift(m.el, m.s);
      }
    },
    still() { for (const m of items) m.el.style.translate = ""; },
  };
};

/** Main buttons lean a little towards the cursor. */
const pull: MakeEffect = (root) => {
  const items = all(root, "main a.od-btn").map((el) => ({ el, s: { x: 0, y: 0 } }));
  return {
    frame({ dt, mouse }) {
      for (const m of items) {
        let x = 0, y = 0;
        if (mouse) {
          const r = m.el.getBoundingClientRect(), dx = mouse.x - (r.left + r.width / 2 - m.s.x), dy = mouse.y - (r.top + r.height / 2 - m.s.y);
          if (Math.abs(dx) < r.width / 2 + 36 && Math.abs(dy) < r.height / 2 + 36) { x = clamp(dx * 0.14, -9, 9); y = clamp(dy * 0.2, -7, 7); }
        }
        if (follow(m.s, x, y, dt, 11)) shift(m.el, m.s);
      }
    },
    still() { for (const m of items) m.el.style.translate = ""; },
  };
};

const leaves = (e: Element) => [...e.querySelectorAll<HTMLElement>("i")];
/** What each data-show does to its pieces. `set` gets how far a piece has come, 0 to 1; `lag` is how long the last piece waits. */
const SHOW: Record<string, { pick: (e: HTMLElement) => HTMLElement[]; set: (s: CSSStyleDeclaration, q: number) => void; lag: number }> = {
  cards: { pick: (e) => [...e.children] as HTMLElement[], set: (s, q) => { s.opacity = String(q); s.translate = `0 ${((1 - q) * 70).toFixed(1)}px`; }, lag: 0.5 },
  pop: { pick: leaves, set: (s, q) => { s.opacity = String(q); s.translate = `0 ${((1 - q) * 18).toFixed(1)}px`; }, lag: 0.7 },
  grow: { pick: leaves, set: (s, q) => { s.scale = `1 ${q.toFixed(3)}`; }, lag: 0.5 },
  wipe: { pick: (e) => [e], set: (s, q) => { s.clipPath = q < 1 ? `inset(${((1 - q) * 14).toFixed(2)}% ${((1 - q) * 7).toFixed(2)}% 0 ${((1 - q) * 7).toFixed(2)}% round var(--r-panel))` : ""; }, lag: 0 },
};

/** data-show: builds up as it scrolls into view, and back down when scrolling up. */
const show: MakeEffect = (root) => {
  const items = all(root, "[data-show]").map((el) => { const how = SHOW[el.dataset.show!]; return { el, how, bits: how.pick(el), s: { x: arrived(el, window.innerHeight, 0.42), y: 0 }, drawn: -1 }; });
  return {
    frame({ dt, height }) {
      for (const c of items) {
        follow(c.s, arrived(c.el, height, 0.42), 0, dt, 9);
        const q = c.s.x > 0.998 ? 1 : c.s.x < 0.002 ? 0 : c.s.x;
        if (q === c.drawn) continue;
        c.drawn = q;
        const many = c.bits.length > 1, lag = many ? c.how.lag : 0, wait = many ? lag / (c.bits.length - 1) : 0;
        c.bits.forEach((b, i) => c.how.set(b.style, easeOut(clamp((q - i * wait) / (1 - lag)))));
      }
    },
    still() { for (const c of items) for (const b of c.bits) b.style.opacity = b.style.translate = b.style.scale = b.style.clipPath = ""; },
  };
};

/** data-count: a number that counts up to its own text. */
const count: MakeEffect = (root) => {
  const items = all(root, "[data-count]").map((el) => {
    const node = el.firstChild as Text, end = node.data, [, pre, n] = /^(\D*)([\d.]+)$/.exec(end)!;
    return { el, node, end, pre, n: Number(n), places: (n.split(".")[1] ?? "").length, s: { x: arrived(el, window.innerHeight, 0.5), y: 0 } };
  });
  return {
    frame({ dt, height }) {
      for (const c of items) {
        follow(c.s, arrived(c.el, height, 0.5), 0, dt, 9);
        const text = c.s.x > 0.995 ? c.end : c.pre + (c.n * easeOut(c.s.x)).toFixed(c.places);
        if (c.node.data !== text) c.node.data = text;
      }
    },
    still() { for (const c of items) c.node.data = c.end; },
  };
};

/** data-stairs: the steps rise one after another. */
const stairs: MakeEffect = (root) => {
  const items = all(root, "[data-stairs]").map((el) => ({ el, steps: [...el.children] as HTMLElement[], s: { x: 0, y: 0 } }));
  return {
    frame({ dt, height, wide }) {
      for (const c of items) {
        const r = c.el.getBoundingClientRect();
        if (r.top > height + 50 || r.bottom < 0) continue;
        follow(c.s, clamp((height - r.top) / Math.min(r.height * 0.95, height * 0.8)), 0, dt, 9);
        c.steps.forEach((s, i) => { s.style.translate = wide ? `0 ${(Math.pow(1 - clamp((c.s.x - 0.12 - i * 0.13) / 0.34), 3) * 102).toFixed(2)}%` : ""; });
      }
    },
    still() { for (const c of items) for (const s of c.steps) s.style.translate = ""; },
  };
};

/** data-split: the before and after slider follows the cursor, or the scroll. */
const split: MakeEffect = (root) => {
  const items = all(root, "[data-split]").map((el) => ({ el, s: { x: 50, y: 0 } }));
  return {
    frame({ dt, height, pointer: p }) {
      for (const c of items) {
        const r = c.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > height) continue;
        const on = p !== null && p.x > r.left && p.x < r.right && p.y > r.top - 20 && p.y < r.bottom + 20;
        const to = on ? clamp((p.x - r.left) / r.width, 0.08, 0.92) : clamp(0.86 - ((height - r.top) / height) * 0.62, 0.24, 0.86);
        if (follow(c.s, to * 100, 0, dt, on ? 14 : 6)) c.el.style.setProperty("--s", `${c.s.x.toFixed(2)}%`);
      }
    },
    still() { for (const c of items) c.el.style.removeProperty("--s"); },
  };
};

/** data-wave: the bars of a sound wave move near the cursor or the finger. */
const wave: MakeEffect = (root) => {
  const items = all(root, "[data-wave]").map((el) => ({ el, bars: [...el.children] as HTMLElement[], a: 0, x: 0 }));
  return {
    frame({ dt, now, pointer: p }) {
      for (const w of items) {
        const r = w.el.getBoundingClientRect(), box = w.el.parentElement!.getBoundingClientRect(), on = p !== null && p.x > box.left && p.x < box.right && p.y > box.top && p.y < box.bottom;
        if (!on && w.a < 0.01) { if (w.a) { w.a = 0; w.bars.forEach((b) => { b.style.scale = ""; }); } continue; }
        w.a += ((on ? 1 : 0) - w.a) * (1 - Math.exp(-dt * 7));
        if (on) w.x = p.x;
        const step = r.width / w.bars.length;
        w.bars.forEach((b, i) => { const d = (r.left + (i + 0.5) * step - w.x) / 90; b.style.scale = `1 ${(1 - w.a * Math.exp(-d * d) * (0.38 + 0.3 * Math.sin(now / 130 + i))).toFixed(3)}`; });
      }
    },
    still() { for (const w of items) w.bars.forEach((b) => { b.style.scale = ""; }); },
  };
};

const EFFECTS: MakeEffect[] = [drift, pull, show, count, stairs, split, wave];

export const makeEffects = (root: HTMLElement) => EFFECTS.map((make) => make(root));
