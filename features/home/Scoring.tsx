import { Panel, Section, Title } from "@/components/ui";
import { scoring } from "@/content/home";

/** The Acharya’s score and the pay that follows from it. */
export function Scoring() {
  return (
    <Section>
      <Panel className="od-score" data-show="wipe" data-move>
        <div className="od-score__text tone-lilac">
          <Title>{scoring.title}</Title>
          <p className="od-lead">{scoring.text}</p>
        </div>
        <div className="od-score__cards tone-green">
          <div data-drift="0.02">
            <b data-count>{scoring.score}</b>
            {scoring.task}
          </div>
          <div data-drift="0.035">
            <b data-count>{scoring.pay}</b>
            {scoring.who}
          </div>
        </div>
      </Panel>
    </Section>
  );
}
