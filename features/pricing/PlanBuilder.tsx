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

/** Choose modules on one side, see one price and one button on the other. No price is shown twice. */
export function PlanBuilder({ offers, discountPercent }: { offers: Offer[]; discountPercent: number }) {
  const { billing, setBilling, chosen, has, flip, price, total, link } = usePlan(offers, discountPercent);
  const seats = chosen[0]?.seats ?? offers[0].seats;
  const yearly = billing === "yearly";
  return (
    <div className="od-plan">
      <div className="od-plan__modules" role="group" aria-label="Modules">
        {offers.map((o) => {
          const on = has(o.id);
          return (
            <button key={o.id} type="button" className={classes("od-plan__module", `tone-${on ? MODULE_TONE[o.id] : "pale"}`)} aria-pressed={on} onClick={() => flip(o.id)}>
              <i className="od-ring" aria-hidden="true">
                <Icon name="check" size={20} />
              </i>
              <span>
                <b>{o.name}</b>
                {o.for}
              </span>
              {/* The only module chosen is the total itself, so its price is not repeated here. */}
              {on && chosen.length === 1 ? null : <em>{on ? rupees(price(o)) : `+ ${rupees(price(o))}`}</em>}
            </button>
          );
        })}
        <Link className="od-plan__more" href={ROUTES.products}>
          {pricingCopy.more}
        </Link>
      </div>

      <Panel className="od-plan__total" tone="leaf">
        <div className="od-billing" role="group" aria-label="Billing period" data-yearly={yearly || undefined}>
          <button type="button" aria-pressed={!yearly} onClick={() => setBilling("monthly")}>
            Monthly
          </button>
          <button type="button" aria-pressed={yearly} onClick={() => setBilling("yearly")}>
            Yearly, save {discountPercent}%
          </button>
        </div>
        <div aria-live="polite">
          <p className="od-plan__price">
            <b>{rupees(total.perMonth)}</b> a month
          </p>
          <p>{!link ? pricingCopy.none : yearly ? `${rupees(total.charge)} paid once a year. GST extra.` : "GST extra."}</p>
        </div>
        {link ? (
          <Button block href={link}>
            Get started
          </Button>
        ) : (
          <Button block disabled>
            Get started
          </Button>
        )}
        <Checks items={[seats === null ? "As many people as you like" : `${seats} people`, ...every]} />
      </Panel>
    </div>
  );
}
