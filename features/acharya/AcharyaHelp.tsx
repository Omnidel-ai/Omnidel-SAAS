"use client";

import { useState } from "react";
import { Panel, Section, SectionHead, StatusPill, Tabs } from "@/components/ui";
import { acharyaPage } from "@/content/acharyas";
import type { Tone } from "@/types/ui";

const { title, items } = acharyaPage.capabilities;
const KINDS = items.map((x, i) => ({ value: i, label: x.nav }));
/** The languages stand on green, so that their coloured tags show. */
const TONES: Tone[] = ["leaf", "lilac", "sun", "leaf", "lilac", "green"];

/** What an Acharya can do: pick one kind of help and see an example of it. */
export function AcharyaHelp() {
  const [at, setAt] = useState(0);
  const item = items[at];
  return (
    <Section id="help">
      <SectionHead title={title} />
      <div className="od-help">
        <Tabs className="od-swipe" label="Kinds of help" options={KINDS} value={at} onChange={setAt} />
        <Panel tone={TONES[at]} aria-live="polite">
          <div key={item.key} className="od-help__in">
            <h3>{item.title}</h3>
            <p>{item.lead}</p>
          </div>
          {"mock" in item && item.mock ? (
            <div key={`${item.key}-mock`} className="od-help__card od-help__in">
              <b>{item.mock.head}</b>
              {item.mock.rows.map((r) => (
                <p key={r.text}>
                  <span>{r.tag}</span>
                  <span>{r.text}</span>
                  {r.status ? <StatusPill>{r.status}</StatusPill> : null}
                </p>
              ))}
            </div>
          ) : (
            <ul key={`${item.key}-langs`} className="od-help__langs od-tints od-help__in">
              {("langs" in item && item.langs ? item.langs : []).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </Section>
  );
}
