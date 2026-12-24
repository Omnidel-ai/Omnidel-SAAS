import { Button, Headline, Panel, Phone, Picture, Row } from "@/components/ui";
import { actions } from "@/content/company";
import { hero, people } from "@/content/home";

/** The first screen: the order giver’s computer between the contractor’s phone and the karigar’s. */
export function Hero() {
  return (
    <section className="od-hero">
      <Headline lines={hero.title} />
      <p className="od-lead">{hero.lead}</p>
      <div className="od-hero__cast" data-move>
        <Panel className="od-hero__side" tone="sun">
          <HeroName {...people.contractor} />
          <div className="od-hero__phone" data-drift="0.012" data-sy="-62">
            <Phone src="/screens/omnipulse-phone.webp" alt="OmniPulse on a phone: a project board and its tasks" first />
          </div>
        </Panel>
        <Panel className="od-hero__mid" tone="green">
          <HeroName {...people.giver} />
          <Picture data-drift="0.007" data-sx="-290" src="/screens/omnidel-board.webp" alt="OmniDEL on a computer: the task board for Flat 4B, New Town" width={1920} height={912} first />
        </Panel>
        <Row className="od-hero__go">
          <Button {...actions.tryAgent} />
          <Button variant="light" {...actions.howItWorks} />
        </Row>
        <Panel className="od-hero__side" tone="lilac">
          <HeroName {...people.karigar} />
          <div className="od-hero__phone" data-drift="0.012" data-sy="-62">
            <Phone src="/screens/acharya-phone.webp" alt="The Acharya app: Your Acharyas, with MahAcharya’ji first" first />
          </div>
        </Panel>
      </div>
    </section>
  );
}

function HeroName({ name, text }: { name: string; text: string }) {
  return (
    <p className="od-hero__name">
      <b>{name}</b>
      {text}
    </p>
  );
}
