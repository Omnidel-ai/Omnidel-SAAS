import { Icon, Panel, Picture, Section, Title } from "@/components/ui";
import { acharyas } from "@/content/acharyas";
import { india } from "@/content/home";

/** The heights of a drawn sound wave, in percent. */
const WAVE = Array.from({ length: 26 }, (_, k) => Math.round(22 + 78 * Math.abs(Math.sin(k * 0.8) * 0.6 + Math.sin(k * 0.33) * 0.4)));

/** What customers can do: their own Acharyas, more crews, any language. */
export function India() {
  return (
    <Section>
      <Title center>{india.title}</Title>
      <div className="od-india od-rail" data-show="cards">
        <Panel className="od-india__wide" tone="peach">
          <div>
            <h3>{india.create.title}</h3>
            <p>{india.create.text}</p>
          </div>
          <div className="od-india__faces">
            {acharyas.slice(0, 4).map((a) => (
              <Picture key={a.name} src={a.photo} alt="" />
            ))}
            <span>
              <Icon name="plus" size={26} />
              {india.create.own}
            </span>
          </div>
        </Panel>
        <Panel tone="sun">
          <div className="od-dots" data-show="pop" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n}>
                {Array.from({ length: n }, (_, k) => (
                  <i key={k} />
                ))}
              </span>
            ))}
            <Icon name="plus" size={34} />
          </div>
          <div>
            <h3>{india.grow.title}</h3>
            <p>{india.grow.text}</p>
          </div>
        </Panel>
        <Panel tone="leaf">
          <div className="od-wave" data-wave aria-hidden="true">
            {WAVE.map((h, k) => (
              <i key={k} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div>
            <h3>{india.speak.title}</h3>
            <p>{india.speak.text}</p>
          </div>
        </Panel>
      </div>
    </Section>
  );
}
