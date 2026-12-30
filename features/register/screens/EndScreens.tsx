import { useState } from "react";
import { Button, ErrorText, Icon, TextButton } from "@/components/ui";
import { INSTANCE_DOMAIN } from "@/config/site";
import { LINKS } from "@/config/routes";
import { ADULT, HAD_TRIAL, notices, TERMS, TRIAL } from "@/content/register";
import { dayInWords, rupees } from "@/lib/format";
import type { Stage } from "../types";
import type { RegistrationFlow } from "../useRegistration";
import { Screen } from "./Screen";

/** What they chose on one screen, what it costs after the free days, and the start. */
export function StartScreen({ flow }: { flow: RegistrationFlow }) {
  const { basket: { plan, addOns, total }, catalog, prefix, busy, error, setError, start, go, freeTrial } = flow;
  const [adult, setAdult] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const missing = !adult ? ADULT.missing : !accepted ? TERMS.missing : null;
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
    <Screen title={freeTrial ? TRIAL.title : HAD_TRIAL.startTitle(rupees(total))} text={freeTrial ? TRIAL.text(rupees(total)) : HAD_TRIAL.startText} onSubmit={() => (missing === null ? void start() : setError(missing))}>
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
      {freeTrial ? <p className="od-small">{TRIAL.after}</p> : null}
      <label className="od-ask__terms">
        <input type="checkbox" checked={adult} onChange={(e) => { setAdult(e.target.checked); setError(null); }} />
        <span>{ADULT.label}</span>
      </label>
      <label className="od-ask__terms">
        <input type="checkbox" checked={accepted} onChange={(e) => { setAccepted(e.target.checked); setError(null); }} />
        <span>
          I accept the <a href={LINKS.terms} target="_blank" rel="noreferrer">terms of use</a> and the <a href={LINKS.privacy} target="_blank" rel="noreferrer">privacy policy</a>. {TERMS.calls}
        </span>
      </label>
      <ErrorText>{error}</ErrorText>
      <Button block type="submit">
        {freeTrial ? TRIAL.button : HAD_TRIAL.button}
      </Button>
    </Screen>
  );
}

export function DoneScreen({ flow }: { flow: RegistrationFlow }) {
  const { instance, answers, freeTrial } = flow;
  if (!instance) return null;
  return (
    <Screen title={`${answers.details.businessName.trim() || "Your OmniDEL"} is ready`} text={`Sign in with your number, +91 ${answers.phone}. You are the administrator.${freeTrial ? "" : ` ${HAD_TRIAL.done}`}`}>
      <a className="od-ask__url" href={instance.url}>
        {instance.url.replace(/^https?:\/\//, "")}
      </a>
      <Button block href={instance.url}>
        Open my OmniDEL <Icon name="arrow" />
      </Button>
      {instance.trialLastDay ? <p className="od-small od-ask__ref">{TRIAL.until(dayInWords(instance.trialLastDay))}</p> : null}
    </Screen>
  );
}

/** Right after the phone check, before any question: this number has no free trial any more. */
export function HadTrialScreen({ flow }: { flow: RegistrationFlow }) {
  return (
    <Screen title={HAD_TRIAL.title} text={HAD_TRIAL.text} onSubmit={flow.goOn}>
      <Button block type="submit">
        {HAD_TRIAL.go}
      </Button>
      <p className="od-small od-ask__write">
        {HAD_TRIAL.more} <a href={LINKS.signup}>{HAD_TRIAL.write}</a>
      </p>
    </Screen>
  );
}

/** A message in place of a question: sign-up is closed, or our team finishes the instance. */
export function NoticeScreen({ kind, flow }: { kind: "closed" | "waiting"; flow: RegistrationFlow }) {
  const { title, text, action } = notices[kind];
  return (
    <Screen title={title} text={text}>
      {kind === "waiting" ? <p className="od-ask__url">{`${flow.prefix}.${INSTANCE_DOMAIN}`}</p> : null}
      <Button block {...action} />
    </Screen>
  );
}
