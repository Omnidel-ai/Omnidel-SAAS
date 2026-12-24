import type { CSSProperties } from "react";
import { Icon, type IconName, Section, SectionHead } from "@/components/ui";
import { journey } from "@/content/how-it-works";

const ICONS: IconName[] = ["user", "book", "sync", "mic", "team"];

/** From sign-up to a working crew: the steps as a staircase, or a stack of cards on phones. */
export function Journey() {
  return (
    <Section>
      <SectionHead title={journey.title} lead={journey.lead} />
      <ol className="od-stairs" data-stairs>
        {journey.steps.map((s, i) => (
          <li key={s.title} style={{ "--up": `${i * 52}px`, "--n": i } as CSSProperties}>
            <Icon name={ICONS[i]} size={28} />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
