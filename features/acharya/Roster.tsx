import { Icon, Picture, Section, SectionHead } from "@/components/ui";
import { acharyaPage, acharyas } from "@/content/acharyas";

const { roster } = acharyaPage;

/** The other Acharyas, and the one a customer creates. */
export function Roster() {
  return (
    <Section>
      <SectionHead title={roster.title} lead={roster.lead} />
      <div className="od-roster" data-show="cards">
        {acharyas.map((a) => (
          <figure key={a.name} style={{ background: a.bg, color: a.fg }}>
            <div>
              <Picture src={a.photo} alt="" />
            </div>
            <figcaption>
              <b>{a.name}</b>
              {a.field}
            </figcaption>
          </figure>
        ))}
        <div className="od-roster__own">
          <span>
            <Icon name="plus" size={30} />
          </span>
          <div>
            <h3>{roster.own.title}</h3>
            <p>{roster.own.text}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
