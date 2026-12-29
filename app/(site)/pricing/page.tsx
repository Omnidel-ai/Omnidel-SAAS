import type { Metadata } from "next";
import { connection } from "next/server";
import { Button, PageHead, Panel, Section, Title } from "@/components/ui";
import { actions } from "@/content/company";
import { faq, pricingCopy } from "@/content/pricing";
import { Faq } from "@/features/pricing/Faq";
import { offersFrom } from "@/features/pricing/offers";
import { PlanBuilder } from "@/features/pricing/PlanBuilder";
import { getCatalog } from "@/lib/server/catalog";

export const metadata: Metadata = {
  title: "Pricing",
  description: "One price for each person: OmniPulse, with MahAcharya in it, and the modules you add.",
};

/** Made for each visit, with prices from the platform that are at most a few minutes old. */
export default async function PricingPage() {
  await connection();
  const catalog = await getCatalog();
  const offers = catalog ? offersFrom(catalog) : [];
  return (
    <>
      <PageHead title={pricingCopy.title} lead={pricingCopy.lead} />
      {offers.length > 0 ? (
        <div className="od-wrap">
          <PlanBuilder offers={offers} />
        </div>
      ) : (
        <Section>
          <Panel className="od-strip" tone="pale" role="status">
            <div>
              <h2>{pricingCopy.away.title}</h2>
              <p>{pricingCopy.away.lead}</p>
            </div>
            <Button {...actions.demo} />
          </Panel>
        </Section>
      )}
      <Section className="od-last">
        <Panel className="od-questions" tone="peach">
          <Title>{pricingCopy.questions}</Title>
          <Faq items={faq} />
        </Panel>
      </Section>
    </>
  );
}
