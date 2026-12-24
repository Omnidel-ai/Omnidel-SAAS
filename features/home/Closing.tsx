import { Button, Panel, Phone, Row } from "@/components/ui";
import { actions } from "@/content/company";
import { closing } from "@/content/home";

/** The last panel: from work to purpose. */
export function Closing() {
  return (
    <section className="od-wrap od-last">
      <Panel className="od-closing" tone="lilac" data-move>
        <div className="od-closing__text">
          <h2>
            {closing.title[0]}
            <br />
            {closing.title[1]}
          </h2>
          <p className="od-lead">{closing.lead}</p>
          <Row>
            <Button {...actions.tryAgent} />
            <Button variant="light" {...actions.plans} />
          </Row>
        </div>
        <div className="od-closing__phones" aria-hidden="true">
          <div data-drift="0.014" data-par="60">
            <Phone src="/screens/omnipulse-phone.webp" alt="" />
          </div>
          <div data-drift="0.026" data-par="130">
            <Phone src="/screens/acharya-phone.webp" alt="" />
          </div>
        </div>
      </Panel>
    </section>
  );
}
