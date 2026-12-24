import { Checks, Panel, Phone, Section, Title } from "@/components/ui";
import { acharyaPage } from "@/content/acharyas";

const { app } = acharyaPage;

/** The app the crew talks to. */
export function AcharyaApp() {
  return (
    <Section>
      <Panel className="od-app" tone="green" data-show="wipe">
        <div className="od-app__phone">
          <div data-par="110">
            <Phone src="/screens/acharya-phone.webp" alt="The Acharya app, with MahAcharya’ji first" />
          </div>
        </div>
        <div className="od-app__text">
          <Title>{app.title}</Title>
          <p className="od-lead">{app.text}</p>
          <Checks items={app.points} />
        </div>
      </Panel>
    </Section>
  );
}
