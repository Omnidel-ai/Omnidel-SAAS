"use client";

import Link from "next/link";
import { Button, Checks, Icon, Panel } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { MODULE_TONE } from "@/content/modules";
import { pricingCopy } from "@/content/pricing";
import { classes, rupees } from "@/lib/format";
import type { Offer } from "./offers";
import { usePlan } from "./usePlan";

const { every } = pricingCopy;

/** Choose modules on one side, see one price and one button on the other. */
export function PlanBuilder({ offers }: { offers: Offer[] }) {
  const { has, flip, total, link } = usePlan(offers);
  return (
    <div className="od-plan">
      <div className="od-plan__modules" role="group" aria-label="Modules">
        {offers.map((o) => {
          const on = has(o);
          return (
            <button key={o.id} type="button" className={classes("od-plan__module", `tone-${on ? MODULE_TONE[o.id] : "pale"}`)} aria-pressed={on} disabled={o.always} onClick={() => flip(o.id)}>
              <i className="od-ring" aria-hidden="true">
                <Icon name="check" size={20} />
              </i>
              <span>
                <b>{o.name}</b>
                {o.for}
              </span>
              <em>{o.always ? rupees(o.monthly) : `+ ${rupees(o.monthly)}`}</em>
            </button>
          );
        })}
        <Link className="od-plan__more" href={ROUTES.products}>
          {pricingCopy.more}
        </Link>
      </div>

      <Panel className="od-plan__total" tone="leaf">
        <div aria-live="polite">
          <p className="od-plan__price">
            <b>{rupees(total)}</b> {pricingCopy.unit}
          </p>
          <p>{pricingCopy.tax}</p>
        </div>
        {link ? (
          <Button block href={link}>
            Get started
          </Button>
        ) : null}
        <Checks items={every} />
      </Panel>
    </div>
  );
}
