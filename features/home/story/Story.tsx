"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon, Picture, Pill } from "@/components/ui";
import { line, story, type Person } from "@/content/story";
import { storyStage } from "./stage";

const person = (id: Person) => line.find((p) => p.id === id)!;

/**
 * One job with everybody in a different place. On the screen, one scroll plays one phase of a film with its voices
 * (phases.ts): somebody speaks or works, and the next scroll goes through a phone screen to the next person.
 * The line of people at the top never moves and says where each of them is: in each moment a message travels along it
 * from the one who speaks to the one who listens. All of it follows the time of the film (stage.ts).
 *
 * Until the film is here, and for people who save data, pictures tell the same story, moved by the scroll position.
 */
export function Story() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<ReturnType<typeof storyStage> | null>(null);
  const [on, setOn] = useState(false), [filmed, setFilmed] = useState(false);

  function toggle() {
    setOn(!on);
    stage.current?.sound(!on);
  }

  useEffect(() => {
    const s = storyStage(root.current!, () => setFilmed(true));
    stage.current = s;
    return s.stop;
  }, []);

  return (
    <section ref={root} className="od-story" aria-labelledby="story-title">
      <div className="od-story__stage">
        <div className="od-story__scenes">
          <video className="od-story__film" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
          {story.moments.map((m, n) => (
            <figure key={m.picture} className="od-scene" style={{ "--n": n } as CSSProperties}>
              <Picture src={`/story/${m.picture}.webp`} alt={m.alt} small={1000} width={2000} height={1125} sizes="(max-width: 900px) 330px, 100vw" style={{ objectPosition: `${m.focus}% 60%` }} />
              {m.beside ? <span className="od-scene__panel" aria-hidden="true" /> : null}
              <span className="od-scene__place">
                <Icon name="pin" size={20} />
                {m.place}
              </span>
              {m.tags.map(([id, x, y]) => (
                <span key={id} className={`od-tag tone-${person(id).tone}`} data-speaks={id === m.from || undefined} style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
                  {id === m.from ? <Icon name="mic" size={16} /> : null}
                  {person(id).name}
                </span>
              ))}
              {m.card ? (
                <figcaption className="od-scene__card">
                  <Picture src={person(m.card[0]).face} alt="" />
                  <span>
                    <b>{m.card[0] === "mahacharya" ? "MahAcharya Ji" : person(m.card[0]).name}</b>
                    {m.card[1]}
                  </span>
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
        <div className="od-story__text">
          <div className="od-story__top">
            <h2 id="story-title">{story.title}</h2>
            <p className="od-story__room">
              {story.room}
              <b data-done>{story.done}%</b>
              <span className="od-story__bar" aria-hidden="true">
                <i />
              </span>
              {story.saved.map((t) => (
                <span key={t} className="od-story__saved">
                  {t}
                  <span>0</span>
                </span>
              ))}
            </p>
          </div>
          <div className="od-relay" aria-hidden="true">
            <span className="od-relay__path" />
            {line.map((p) => (
              <span key={p.id} className={`od-relay__person tone-${p.tone}`}>
                <Picture src={p.face} alt="" width={200} height={200} />
                {p.name}
                <small data-at={p.id}>{p.at}</small>
              </span>
            ))}
            <span className="od-relay__message">
              <Icon name="arrow" size={20} />
            </span>
          </div>
          <ol className="od-story__words">
            {story.moments.map((m, n) => (
              <li key={m.say} style={{ "--n": n } as CSSProperties}>
                <span className="od-story__who">
                  <Pill tone={person(m.from).tone}>{person(m.from).name}</Pill>
                  <Icon name="arrow" size={22} />
                  <Pill tone={person(m.to).tone}>{person(m.to).name}</Pill>
                </span>
                <b>{m.say}</b>
                <span>{m.note}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="od-story__play" hidden={!filmed}>
          <button type="button" onClick={toggle} aria-pressed={on} aria-label={on ? story.sound.off : story.sound.on}>
            <Icon name={on ? "sound" : "mute"} size={22} />
            <span>{on ? story.sound.off : story.sound.on}</span>
          </button>
          <button type="button" onClick={() => stage.current?.next()} aria-label={story.next}>
            <span>{story.next}</span>
            <Icon name="down" size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
