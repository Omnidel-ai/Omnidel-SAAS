import { animate, clamp, smooth } from "@/components/motion/frame";
import { isSmall } from "@/config/screens";
import { line, story, type Person } from "@/content/story";
import { phases } from "./phases";

const place = (id: Person) => line.findIndex((p) => p.id === id);
const LAST = story.moments.length - 1;
const moves = story.moments.map((m, n) => n > 0 && m.place !== story.moments[n - 1].place);
const HALF = story.moments.findIndex((m) => m.done);
/** How much of a moment the move to another place takes, on each side of the change. */
const MOVE = 0.2;
/** The last picture moves this far to the right, as a part of its width, to stand beside the words. */
const ASIDE = 0.23;

/**
 * Moves everything in the story: loads the film, and for each frame puts the scenes, the words and the line of people
 * where they belong at that moment. Until the film is here, the scroll position moves the pictures. `onFilm` is called
 * when the film takes over.
 */
export function storyStage(el: HTMLElement, onFilm: () => void) {
  const get = (q: string) => [...el.querySelectorAll<HTMLElement>(q)], one = (q: string) => el.querySelector<HTMLElement>(q)!;
  const stage = one(".od-story__stage"), scenes = get(".od-scene"), words = get(".od-story__words li"), people = get(".od-relay__person");
  const tags = scenes.map((s) => [...s.querySelectorAll<HTMLElement>(".od-tag")]), cards = scenes.map((s) => s.querySelector<HTMLElement>(".od-scene__card"));
  const path = one(".od-relay__path"), message = one(".od-relay__message"), done = one("[data-done]"), room = one(".od-story__bar i"), giver = one("[data-at=giver]");
  /** Out of sight: nothing to draw until the page scrolls. */
  let away = true;
  let at = -1, size = "", bar = 0, beside = 0, dots: number[] = [];

  const panel = one(".od-scene__panel"), places = get(".od-scene__place"), pictures = get(".od-scene > img");
  const film = { v: one(".od-story__film") as HTMLVideoElement, ready: false, url: "" };
  const play = phases(el, stage, film.v);
  const gone = new AbortController();
  /** When to try again to get or to start the film, if the network or the browser said no. */
  let retryAt = 0, trying = false, loaded = false;
  const later = () => { trying = false; retryAt = performance.now() + 1500; };
  /** Fetched whole, so any moment of the film can be shown at once in both directions. */
  async function load() {
    trying = true;
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const v = film.v;
    try {
      const r = await fetch(isSmall() ? story.film.phone : story.film.wide, { signal: gone.signal });
      if (!r.ok) return later();
      film.url = URL.createObjectURL(await r.blob());
    } catch { return later(); }
    if (gone.signal.aborted) return URL.revokeObjectURL(film.url);
    v.onloadeddata = () => {
      v.onloadeddata = null;
      loaded = true;
      begin();
    };
    v.src = film.url;
    v.load();
  }

  /** iPhones draw a moment of a film only after it has once been started. A browser can refuse, for example in a hidden tab. */
  function begin() {
    trying = true;
    film.v.play().then(() => { film.v.pause(); film.v.currentTime = 0; film.ready = true; at = -1; onFilm(); }, later);
  }

  /** The story holds the page only where there is room. On a phone held sideways it is a plain list (styles/story.css). */
  const pinned = () => getComputedStyle(stage).position === "sticky";

  /** Time to get the film. On phones, which may be on mobile data, only once somebody scrolls. */
  const near = (r: DOMRect) => r.bottom > 0 && r.top < window.innerHeight * 2.5 && (!isSmall() || window.scrollY > 0);

  /** Where things stand for this stage size: the faces on the line, and the names above the heads in each picture. */
  function lay() {
    bar = parseFloat(getComputedStyle(el).paddingTop);
    const row = path.parentElement!.getBoundingClientRect();
    const aside = getComputedStyle(panel).display === "none" ? 0 : ASIDE;
    beside = people[0].querySelector("img")!.offsetWidth * 0.86;
    dots = people.map((p) => { const f = p.querySelector("img")!.getBoundingClientRect(); return f.left + f.width / 2 - row.left; });
    scenes.forEach((s, n) => {
      const img = s.querySelector("img")!, w = img.offsetWidth, h = img.offsetHeight, k = Math.max((w * 9) / 16, h), [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
      tags[n].forEach((t, i) => {
        const [, x, y] = story.moments[n].tags[i];
        t.style.left = `${(img.offsetLeft + (w - (k * 16) / 9) * px + (x * k * 16) / 9 + (n === LAST ? aside * w : 0)).toFixed(1)}px`;
        t.style.top = `${(img.offsetTop + (h - k) * py + y * k).toFixed(1)}px`;
      });
    });
  }

  /** The finished state: everything back to what the styles say. */
  function reset() {
    at = -1;
    size = "";
    for (const s of [...scenes, ...words, film.v, ...cards.filter((c) => c !== null), path, message, room, panel, ...places, ...pictures]) for (const k of ["opacity", "z-index", "visibility", "transform", "background-color", "color"]) s.style.removeProperty(k);
    for (const p of people) delete p.dataset.is;
    tags.forEach((l, n) => l.forEach((t, i) => { const [, x, y] = story.moments[n].tags[i]; t.style.left = `${x * 100}%`; t.style.top = `${y * 100}%`; t.style.opacity = ""; }));
    done.textContent = `${story.done}%`;
    giver.textContent = line[0].at;
  }

  const stop = animate(
    (dt, clock) => {
      const r = el.getBoundingClientRect();
      away = r.bottom < 0 || r.top > window.innerHeight;
      if (!pinned()) {
        if (size) reset();
        if (film.ready) play.tick(dt, clock);
        return;
      }
      if (!film.ready && !trying && clock > retryAt && near(r)) {
        if (loaded) begin();
        else void load();
      }
      if (away) { if (film.ready) play.tick(dt, clock); return; }
      const box = stage.getBoundingClientRect(), now = `${box.width}x${box.height}`;
      if (now !== size) { size = now; lay(); at = -1; }
      const to = clamp((box.top - r.top - bar) / Math.max(1, r.height - box.height - bar)) * scenes.length;
      const next = film.ready ? play.tick(dt, clock) : at < 0 ? to : at + (to - at) * (1 - Math.exp(-dt * 8));
      if (at >= 0 && Math.abs(next - at) < 0.0003) return;
      at = next;

      const filmed = film.ready;
      film.v.style.visibility = filmed ? "visible" : "hidden";
      const moved = (n: number) => (moves[n] ? smooth(clamp((at - n + MOVE) / (MOVE * 2))) : 0);
      scenes.forEach((s, n) => {
        const card = cards[n];
        pictures[n].style.visibility = filmed ? "hidden" : "";
        if (filmed) {
          // The film shows the people; the scene keeps only its place, its card and its panel.
          const starts = n === 0 ? 1 : moves[n] ? clamp((at - n - 0.01) / 0.05) : Number(at >= n), ends = n === LAST ? 1 : moves[n + 1] ? clamp((n + 1 - at - 0.01) / 0.05) : Number(at < n + 1);
          s.style.visibility = at > n - 0.2 && at < n + 1 ? "visible" : "hidden";
          s.style.opacity = "1";
          s.style.transform = "none";
          places[n].style.opacity = Math.min(starts, ends).toFixed(2);
          for (const tag of tags[n]) tag.style.opacity = "0";
          if (card) card.style.opacity = Math.min(clamp((at - n - 0.12) / 0.1), clamp((n + 0.94 - at) / 0.08)).toFixed(2);
          return;
        }
        const out = moved(n + 1), t = n === 0 ? 1 : moves[n] ? moved(n) : smooth(clamp((at - n + 0.08) / 0.16));
        s.style.visibility = t <= 0 || out >= 1 || (n < LAST && at > n + 1.3) ? "hidden" : "visible";
        s.style.opacity = moves[n] ? "1" : t.toFixed(3);
        s.style.transform = `translateX(${(((moves[n] ? 1 - t : 0) - out) * 100).toFixed(3)}%)`;
        places[n].style.opacity = "1";
        // Names and cards leave before the people change and return after. Between places they travel with the picture.
        const came = n === 0 || moves[n] ? 1 : clamp((at - n - 0.06) / 0.08), stays = n === LAST || moves[n + 1] ? 1 : clamp((n + 0.92 - at) / 0.06);
        for (const tag of tags[n]) tag.style.opacity = (came * stays).toFixed(2);
        if (card) card.style.opacity = (clamp((at - n - 0.1) / 0.1) * stays).toFixed(2);
      });
      // The last picture moves aside for the words: its windows are too busy to read on.
      const wide = getComputedStyle(panel).display !== "none", p = wide ? (filmed ? smooth(clamp((at - LAST + 0.08) / 0.16)) : 1) : 0;
      panel.style.transform = `translateX(${((p - 1) * 100).toFixed(2)}%)`;
      pictures[LAST].style.transform = p ? `translateX(${(p * ASIDE * 100).toFixed(2)}%)` : "";
      film.v.style.transform = p && filmed ? `translateX(${(p * ASIDE * 100).toFixed(2)}%)` : "";
      words.forEach((w, n) => {
        const d = at - n - 0.5, edge = (n === 0 && d < 0) || (n === LAST && d > 0) ? 0 : Math.abs(d), o = clamp((0.5 - edge) / 0.13);
        w.style.opacity = o.toFixed(3);
        w.style.transform = `translateY(${(edge ? Math.sign(d) * -24 * (1 - o) : 0).toFixed(1)}px)`;
      });

      // The line: the message leaves the speaker, arrives at the listener, and waits there until the next moment.
      const n = Math.min(LAST, Math.floor(at)), m = story.moments[n], from = place(m.from), goal = place(m.to), u = at - n;
      const again = (k: number) => k > 0 && k <= LAST && story.moments[k].from === story.moments[k - 1].from && story.moments[k].to === story.moments[k - 1].to;
      const go = again(n) ? 1 : smooth(clamp((u - 0.16) / 0.46));
      // It stops beside the listener's face, not on it.
      const a = dots[from], b = a + (dots[goal] - Math.sign(goal - from) * beside - a) * go;
      path.style.transform = `translateX(${Math.min(a, b).toFixed(1)}px) scaleX(${Math.max(0.0001, Math.abs(b - a) / 100).toFixed(4)})`;
      path.style.backgroundColor = message.style.backgroundColor = `var(--say-${m.from})`;
      message.style.color = m.from === "giver" ? "var(--white)" : "";
      message.style.transform = `translate(${b.toFixed(1)}px, 0) translate(-50%, -50%) scale(${((again(n) ? 1 : clamp((u - 0.08) / 0.1)) * (again(n + 1) ? 1 : clamp((1 - u) / 0.1))).toFixed(3)})`;
      message.dataset.back = String(goal < from);
      people.forEach((p, i) => { p.dataset.is = i === from ? "from" : i === goal ? (go > 0.85 ? "to" : "next") : "off"; });

      const q = smooth(clamp(filmed ? (at - HALF) / 0.34 : (at - HALF + 0.05) / 0.4)) * story.done;
      done.textContent = `${Math.round(q)}%`;
      giver.textContent = at > LAST ? story.moments[LAST].place : line[0].at;
      room.style.transform = `scaleX(${(q / 100).toFixed(3)})`;
    },
    reset,
    () => away,
  );
  return {
    next: play.next,
    sound: play.sound,
    stop() {
      stop();
      play.stop();
      gone.abort();
      if (!film.url) return;
      // The player lets go of the film first, or the browser reports a missing file.
      film.v.removeAttribute("src");
      film.v.load();
      URL.revokeObjectURL(film.url);
    },
  };
}
