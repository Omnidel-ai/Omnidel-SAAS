"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersCalm } from "@/components/motion/frame";
import { Icon, Panel, Picture, Tabs } from "@/components/ui";
import { runs } from "@/content/how-it-works";

const EXAMPLES = runs.map((r, i) => ({ value: i, label: r.lang }));
/** A step that no run has: everything is shown as done. */
const ALL = 99;

/** One spoken sentence on the left, what the agent did with it on the right. Choosing an example plays its steps. */
export function AgentDemo() {
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(ALL);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const { lang, speaker, site, text, reply, steps } = runs[run];

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const play = useCallback((r: number) => {
    clear();
    setRun(r);
    if (prefersCalm()) return setStep(ALL);
    setStep(0);
    runs[r].steps.forEach((_, i) => timers.current.push(setTimeout(() => setStep(i + 1), 350 + i * 480)));
  }, []);
  // Plays when it comes into view, and again each time the reader scrolls back to it.
  const box = useRef<HTMLElement>(null);
  const at = useRef(0);
  at.current = run;
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? play(at.current) : clear()), { threshold: 0.25 });
    seen.observe(box.current!);
    return () => { seen.disconnect(); clear(); };
  }, [play]);

  return (
    <section ref={box} className="od-wrap od-demo" aria-label="The agent at work">
      <Panel tone="sun">
        <Tabs className="od-row" label="Choose an example" options={EXAMPLES} value={run} onChange={play} />
        <p className="od-demo__say" lang={lang === "বাংলা" ? "bn" : undefined}>
          “{text}”
        </p>
        <p className="od-demo__who">
          <span>
            <Icon name="mic" size={24} />
          </span>
          <span>
            <b>{speaker}</b>
            {site}
          </span>
        </p>
      </Panel>
      <Panel tone="green">
        <ol className="od-tints">
          {steps.map((s, i) => (
            <li key={s.label} data-done={i < step || undefined}>
              <span className="od-demo__tick">
                <Icon name="check" size={18} />
              </span>
              <span>
                <b>{s.label}</b>
                {s.detail}
              </span>
              <time>{s.time}</time>
            </li>
          ))}
        </ol>
        <div className="od-demo__reply" data-done={step >= 2 || undefined}>
          <Picture src="/acharyas/mahacharya-avatar.webp" alt="" />
          <p>
            <b>MahAcharya Ji</b>
            {reply}
          </p>
        </div>
      </Panel>
    </section>
  );
}
