"use client";

import { useState } from "react";
import { Button, Panel, Picture, Section, Title } from "@/components/ui";
import { acharyaPage } from "@/content/acharyas";
import { actions } from "@/content/company";
import { mentor } from "@/content/home";

/** Home: MahAcharya Ji answers the first questions people ask. */
export function Mentor() {
  const [at, setAt] = useState(0);
  return (
    <Section>
      <Panel className="od-mentor" tone="green" data-show="wipe" data-move>
        <div className="od-mentor__text">
          <Title>{mentor.title}</Title>
          <p className="od-lead">{mentor.text}</p>
          <div className="od-mentor__asks" role="group" aria-label="Questions">
            {mentor.qa.map((x, i) => (
              <button key={x.q} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
                {x.q}
              </button>
            ))}
          </div>
          <Button variant="light" {...actions.acharyas} />
        </div>
        <div className="od-mentor__figure">
          <Picture data-drift="0.012" data-par="44" src={acharyaPage.figure} alt="MahAcharya Ji" />
          <div className="od-mentor__answer" aria-live="polite">
            <b>MahAcharya Ji</b>
            <p>{mentor.qa[at].a}</p>
          </div>
        </div>
      </Panel>
    </Section>
  );
}
