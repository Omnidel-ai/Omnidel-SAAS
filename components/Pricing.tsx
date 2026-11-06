"use client";

import Link from "next/link";
import { useState } from "react";
import { comingSoon, plans, pricingCopy, SEATS, type AddOnId, type Billing, type PlanId } from "@/content/site";
import { orderToQuery, orderTotal } from "@/lib/order";
import { motion } from "motion/react";
import { Icon } from "./Icon";
import { Reveal, Stagger, useItemVariants } from "./Motion";

/** Rupees, with paise only when there are any: ₹499 or ₹399.20. */
const rupees = (n: number) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

export function Pricing({ showAddOns = true }: { showAddOns?: boolean }) {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [plan, setPlan] = useState<PlanId>("omnipulse");
  const [chosen, setChosen] = useState<AddOnId[]>([]);
  const order = { plan, billing, addOns: chosen.filter((id) => id !== plan) };
  const total = orderTotal(order);
  const toggle = (id: AddOnId) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const planName = plans.find((p) => p.id === plan)?.name;
  const item = useItemVariants(32);

  return (
    <>
      <Reveal className="od-price-head">
        <span className="od-eyebrow">{pricingCopy.eyebrow}</span>
        <h2 className="od-display">
          {pricingCopy.title[0]}
          <em>{pricingCopy.title[1]}</em>
          <span className="od-nowrap">{pricingCopy.title[2]}</span>
        </h2>
        <p className="od-lead">{pricingCopy.lead}</p>
      </Reveal>
      <div style={{ display: "flex", justifyContent: "center", margin: "-8px 0 44px" }}>
        <div className="od-switch" role="group" aria-label="Billing period">
          <button type="button" className="lbl" aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")}>
            Monthly
          </button>
          <button
            type="button"
            className="od-switch__track"
            role="switch"
            aria-checked={billing === "yearly"}
            aria-label="Bill yearly"
            onClick={() => setBilling((b) => (b === "yearly" ? "monthly" : "yearly"))}
          />
          <button type="button" className="lbl" aria-pressed={billing === "yearly"} onClick={() => setBilling("yearly")}>
            Yearly
          </button>
          <span className="od-save">{pricingCopy.yearlySave}</span>
        </div>
      </div>

      <Stagger className="od-plans2">
        {plans.map((p) => {
          const on = p.id === plan;
          return (
            <motion.article key={p.id} variants={item} className={`od-plan od-plan2${p.built ? " od-plan--featured od-plan2--featured" : ""}`}>
              <div className="od-plan2__tab">{p.tab}</div>
              <div className="od-plan2__body">
                <span className="od-plan2__icon">
                  <Icon name={p.icon} />
                </span>
                <div>
                  <h3 className="od-plan2__name">{p.name}</h3>
                  <p className="od-plan2__for">{p.for}</p>
                </div>
                <div className="od-plan2__price">
                  <sup>₹</sup>
                  <motion.span data-price key={billing} initial={{ opacity: 0, transform: "translateY(12px)" }} animate={{ opacity: 1, transform: "translateY(0px)" }} transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}>{p.price[billing].toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(p.price[billing]) ? 0 : 2 })}</motion.span>
                  <small>/ month</small>
                </div>
                <p className="od-plan2__note">{billing === "yearly" ? "Billed yearly, 20% off" : "Billed monthly"} · {SEATS} seats · includes MahAcharya · GST extra</p>
                {showAddOns ? (
                  <button type="button" className={`od-btn ${on ? "od-btn--primary" : "od-btn--ink"} od-btn--block`} aria-pressed={on} onClick={() => setPlan(p.id)}>
                    {on ? `✓ ${p.name} chosen` : `Choose ${p.name}`}
                  </button>
                ) : (
                  <Link className="od-btn od-btn--ink od-btn--block" href={`/register?${orderToQuery({ plan: p.id, billing, addOns: [] })}`}>
                    Choose {p.name}
                  </Link>
                )}
                {p.built ? null : <p className="od-small od-plan2__soon">{comingSoon}.</p>}
                <ul className="od-arrows">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className="od-plan2__foot">
                  <Icon name="lock" className="od-lock" />
                  {pricingCopy.loginNote}
                </p>
              </div>
            </motion.article>
          );
        })}
      </Stagger>

      <div className="od-enterprise">
        <div>
          <span className="od-eyebrow">{pricingCopy.enterprise.eyebrow}</span>
          <p className="od-body" style={{ marginTop: 4, color: "var(--ink)" }}>
            {pricingCopy.enterprise.text}
          </p>
        </div>
        <a className="od-btn od-btn--secondary od-btn--sm" href="mailto:ram.badrinathan@jvl.run?subject=OmniDEL%20enterprise">
          {pricingCopy.enterprise.cta}
        </a>
      </div>

      {showAddOns ? (
        <>
          <div className="od-head" style={{ marginTop: 96 }}>
            <span className="od-eyebrow">Add-ons</span>
            <h2 className="od-display" style={{ fontSize: 40 }}>
              {pricingCopy.addOnsTitle}
            </h2>
            <p className="od-lead">{pricingCopy.addOnsLead}</p>
          </div>
          <Stagger className="od-addons">
            {plans.map((a) => {
              const included = a.id === plan;
              const on = included || chosen.includes(a.id);
              return (
                <motion.article key={a.id} variants={item} className="od-addon od-addon--slim" role="checkbox" aria-checked={on}>
                  <div className="od-addon__top">
                    <span className="od-addon__icon" style={{ background: "var(--green-wash)", color: "var(--green-deep)" }}>
                      <Icon name={a.icon} />
                    </span>
                    <span className="od-addon__price">
                      {included ? "Included" : <>+{rupees(a.price.monthly)}<small> /mo</small></>}
                    </span>
                  </div>
                  <div>
                    <h3 className="od-h3">{a.name}</h3>
                    <p className="od-small" style={{ marginTop: 4 }}>
                      {a.built ? a.for : `${a.for} Coming soon.`}
                    </p>
                  </div>
                  <button className="od-addon__btn" type="button" disabled={included} onClick={() => toggle(a.id)}>
                    {included ? "✓ In your plan" : on ? "✓ Added" : "+ Add to plan"}
                  </button>
                </motion.article>
              );
            })}
          </Stagger>
          <div className="od-summary" aria-live="polite">
            <div>
              <div className="od-summary__items">
                <b>{planName}</b>
                {order.addOns.map((id) => ` · ${plans.find((a) => a.id === id)?.name}`)}
              </div>
              <div className="od-summary__total">
                <span className="od-num" key={total.charge}>{rupees(total.charge)}</span>{" "}
                <small>{billing === "yearly" ? `a year (${rupees(total.perMonth)} a month)` : "a month"}</small>
              </div>
            </div>
            <Link className="od-btn od-btn--on-dark" href={`/register?${orderToQuery(order)}`}>
              Continue to sign up
            </Link>
          </div>
        </>
      ) : null}
    </>
  );
}
