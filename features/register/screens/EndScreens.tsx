import { useState } from "react";
import { Button, ErrorText, Icon, TextButton } from "@/components/ui";
import { INSTANCE_DOMAIN } from "@/config/site";
import { LINKS } from "@/config/routes";
import { notices, PAY_WAYS, TERMS } from "@/content/register";
import { rupees } from "@/lib/format";
import type { Stage } from "../types";
import type { RegistrationFlow } from "../useRegistration";
import { Choices, Screen } from "./Screen";

/** The order on one screen, with the total as the button. */
export function PayScreen({ flow }: { flow: RegistrationFlow }) {
  const { basket: { plan, addOns, total }, catalog, prefix, busy, error, setError, pay, go } = flow;
  const [way, setWay] = useState<string>(PAY_WAYS[0].id);
  const [accepted, setAccepted] = useState(false);
  if (busy)
    return (
      <Screen title="Setting up your OmniDEL" text="This takes less than a minute. Please keep this page open.">
        <span className="od-ask__spin" role="status" aria-label="Working" />
      </Screen>
    );
  if (!plan || !total)
    return (
      <Screen title={catalog.error ? "We could not load the prices" : "One moment"}>
        <ErrorText retry={catalog.reload}>{catalog.error}</ErrorText>
      </Screen>
    );
  const lines: { what: string; is: string; at: Stage }[] = [
    { what: "Modules", is: [plan, ...addOns].map((m) => m.name.split(" · ")[0]).join(" + "), at: "modules" },
    { what: "Address", is: `${prefix}.${INSTANCE_DOMAIN}`, at: "prefix" },
  ];
  return (
    <Screen title={`${rupees(total)} a month`} text="For one person, you. Add your people after you sign in. GST extra. This is a demo: nothing is typed and no money is charged." onSubmit={() => (accepted ? void pay() : setError(TERMS.missing))}>
      <ul className="od-ask__lines">
        {lines.map((l) => (
          <li key={l.what}>
            <span>
              {l.what}
              <b>{l.is}</b>
            </span>
            <TextButton strong aria-label={`Change: ${l.what}`} onClick={() => go(l.at)}>
              Change
            </TextButton>
          </li>
        ))}
      </ul>
      <Choices options={PAY_WAYS.map(({ id, name }) => ({ id, name }))} value={way} onPick={setWay} />
      <label className="od-ask__terms">
        <input type="checkbox" checked={accepted} onChange={(e) => { setAccepted(e.target.checked); setError(null); }} />
        <span>
          I accept the <a href={LINKS.terms} target="_blank" rel="noreferrer">terms of use</a> and the <a href={LINKS.privacy} target="_blank" rel="noreferrer">privacy policy</a>. {TERMS.calls}
        </span>
      </label>
      <ErrorText>{error}</ErrorText>
      <Button block type="submit">
        Pay {rupees(total)}
      </Button>
    </Screen>
  );
}

export function DoneScreen({ flow }: { flow: RegistrationFlow }) {
  const { instance, answers } = flow;
  if (!instance) return null;
  return (
    <Screen title={`${answers.details.businessName.trim() || "Your OmniDEL"} is ready`} text={`Sign in with your number, +91 ${answers.phone}. You are the administrator.`}>
      <a className="od-ask__url" href={instance.url}>
        {instance.url.replace(/^https?:\/\//, "")}
      </a>
      <Button block href={instance.url}>
        Open my OmniDEL <Icon name="arrow" />
      </Button>
      <p className="od-small od-ask__ref">
        Demo payment of {rupees(instance.amountInr)}. Order {instance.orderId.slice(0, 8)}.
      </p>
    </Screen>
  );
}

/** A message in place of a question: sign-up is closed, or a paid order is with our team. */
export function NoticeScreen({ kind, flow }: { kind: "closed" | "waiting"; flow: RegistrationFlow }) {
  const { title, text, action } = notices[kind];
  return (
    <Screen title={title} text={text}>
      {kind === "waiting" ? <p className="od-ask__url">{`${flow.prefix}.${INSTANCE_DOMAIN}`}</p> : null}
      <Button block {...action} />
    </Screen>
  );
}
