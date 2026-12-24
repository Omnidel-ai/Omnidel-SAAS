"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, Panel, Pill, Section, SectionHead } from "@/components/ui";
import { acharyaPage } from "@/content/acharyas";

/** Two recorded conversations. The bars are each clip's own loudness; click them to jump. */
export function AcharyaListen() {
  const { title, lead, clips } = acharyaPage.listen;
  const audio = useRef<HTMLAudioElement>(null);
  const [active, setActive] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  useEffect(() => { const a = audio.current; return () => a?.pause(); }, []);

  function play(i: number, from?: number) {
    const a = audio.current;
    if (!a) return;
    if (i === active && playing && from === undefined) return a.pause();
    if (i !== active) { a.src = clips[i].src; setActive(i); setTime(0); }
    if (from !== undefined) a.currentTime = from * clips[i].duration;
    a.play().catch(() => setPlaying(false));
  }

  return (
    <Section>
      <SectionHead title={title} lead={lead} />
      <audio ref={audio} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setTime(0)} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} />
      <div className="od-listen" data-show="cards">
        {clips.map((c, i) => {
          const on = i === active && playing, done = i === active ? time / c.duration : 0;
          return (
            <Panel as="article" key={c.src} tone={i ? "peach" : "sun"}>
              <div className="od-listen__top">
                <button type="button" aria-label={`${on ? "Pause" : "Play"} ${c.title}`} onClick={() => play(i)}>
                  <Icon name={on ? "pause" : "play"} size={28} />
                </button>
                <div className="od-listen__bars" data-wave aria-hidden="true" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); play(i, (e.clientX - r.left) / r.width); }}>
                  {c.peaks.map((p, k) => (
                    <i key={k} style={{ height: `${Math.max(8, p * 100)}%` }} data-done={k / c.peaks.length < done || undefined} />
                  ))}
                </div>
              </div>
              <h3>{c.title}</h3>
              <p>{c.note}</p>
              <Pill tone={i ? "lilac" : "leaf"}>
                {c.lang}, {c.duration} seconds
              </Pill>
            </Panel>
          );
        })}
      </div>
    </Section>
  );
}
