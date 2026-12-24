import { Icon, Panel, Section, SectionHead } from "@/components/ui";
import { beforeAfter } from "@/content/how-it-works";

/** The same crew without OmniPulse and with it. */
export function BeforeAfter() {
  return (
    <Section>
      <SectionHead title={beforeAfter.title} lead={beforeAfter.lead} />
      <div className="od-change" data-show="cards">
        {(["before", "after"] as const).map((k) => (
          <Panel key={k} tone={k === "before" ? "pale" : "leaf"}>
            <p>{beforeAfter[k].tag}</p>
            <h3>{beforeAfter[k].title}</h3>
            <ul>
              {beforeAfter.rows.map((r) => (
                <li key={r[k]}>
                  <Icon name={k === "before" ? "cross" : "check"} size={24} />
                  {r[k]}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </Section>
  );
}
