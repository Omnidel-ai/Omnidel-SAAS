"use client";

import { useRef, useState } from "react";
import { Button, Headline, Icon, Panel, Picture, Row } from "@/components/ui";
import { acharyaPage as page } from "@/content/acharyas";

/** MahAcharya Ji, full length. When he introduces himself, a lip-synced video lies over his head and shoulders. */
export function AcharyaHero() {
  const video = useRef<HTMLVideoElement>(null);
  const [speaking, setSpeaking] = useState(false);
  const [line, setLine] = useState(-1);
  const rest = () => { setSpeaking(false); setLine(-1); };

  function hear() {
    const v = video.current;
    if (!v) return;
    if (speaking) { v.pause(); return rest(); }
    v.currentTime = 0;
    v.play().then(() => setSpeaking(true), rest);
  }
  const caption = () => setLine(page.intro.cues.findLastIndex((c) => (video.current?.currentTime ?? 0) >= c - 0.05));

  return (
    <section className="od-wrap od-ahero">
      <Panel tone="lilac" data-speaking={speaking || undefined}>
        <div className="od-ahero__text">
          <Headline lines={[page.hello, page.name]} />
          <p className="od-lead">{page.lead}</p>
          <Row>
            <Button aria-pressed={speaking} onClick={hear}>
              <Icon name={speaking ? "pause" : "play"} />
              {speaking ? "Stop" : "Hear Acharya Ji"}
            </Button>
            <Button variant="light" {...page.cta} />
          </Row>
        </div>
        <div className="od-ahero__stage">
          <div className="od-ahero__person" data-par="50">
            <Picture className="od-ahero__body" src={page.figure} alt="MahAcharya Ji" width={360} height={1004} first />
            <Picture className="od-ahero__lower" src={page.figure} alt="" width={360} height={1004} first />
            <video ref={video} className="od-ahero__talk" preload="metadata" playsInline onTimeUpdate={caption} onEnded={rest}>
              <source src={page.intro.video.replace(/\.mp4$/, ".webm")} type="video/webm" />
              <source src={page.intro.video} type="video/mp4" />
            </video>
          </div>
          {line >= 0 && speaking ? (
            <p key={line} className="od-ahero__caption" aria-live="polite">
              {page.intro.lines[line]}
            </p>
          ) : null}
        </div>
      </Panel>
    </section>
  );
}
