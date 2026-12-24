import { INSTANCE_DOMAIN } from "@/config/site";
import { StatusPill } from "@/components/ui";
import type { RegistrationFlow } from "./useRegistration";

const MENU = ["Home", "Teams", "Projects", "Tasks", "Kaarigars"];

/** On wide screens: the customer's OmniDEL, taking shape from their answers. A picture only; screen readers skip it. */
export function Preview({ flow }: { flow: RegistrationFlow }) {
  const { answers: { details }, basket: { plan, addOns }, prefix, stage } = flow;
  const business = details.businessName.trim(), first = details.ownerName.trim().split(/\s+/)[0];
  const modules = [plan, ...addOns].filter((m) => m !== null).map((m) => m.name.split(" · ")[0]);
  return (
    <aside className="od-preview" aria-hidden="true" data-ready={stage === "done" || undefined}>
      <div className="od-preview__window">
        <p className="od-preview__address">
          <Fresh>{`${prefix || "your-name"}.${INSTANCE_DOMAIN}`}</Fresh>
        </p>
        <div className="od-preview__body">
          <div className="od-preview__menu">
            <p>
              <i>{(business || "O")[0].toUpperCase()}</i>
              <Fresh>{business || "Your business"}</Fresh>
            </p>
            {MENU.map((m, i) => (
              <span key={m} data-on={i === 0 || undefined}>
                {m}
              </span>
            ))}
          </div>
          <div className="od-preview__page">
            <h2>
              <Fresh>{first ? `Hello, ${first}` : "Hello"}</Fresh>
            </h2>
            <div className="od-preview__pills od-tints">
              {modules.map((m) => (
                <Fresh key={m}>{m}</Fresh>
              ))}
              <span>MahAcharya</span>
            </div>
            <div className="od-preview__rows">
              {(["Done", "Doing", "Planned"] as const).map((status, k) => (
                <p key={status}>
                  Task {k + 1}
                  <small>Project A</small>
                  <StatusPill>{status}</StatusPill>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** A word that comes in softly each time it changes. */
function Fresh({ children }: { children: string }) {
  return (
    <span key={children} className="od-preview__word">
      {children}
    </span>
  );
}
