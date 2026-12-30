import { Button, ErrorText, Icon, Loading, TextButton } from "@/components/ui";
import { INSTANCE_DOMAIN } from "@/config/site";
import { modules as words } from "@/content/modules";
import { QUESTIONS, STATES, TEAM_SIZES, TRADES } from "@/content/register";
import { rupees } from "@/lib/format";
import { ADDRESS_MAX } from "@/lib/validation";
import { problemWith } from "../rules";
import type { Details, QuestionId } from "../types";
import { useAddressCheck } from "../useAddressCheck";
import type { RegistrationFlow } from "../useRegistration";
import { AnswerField } from "./AnswerField";
import { Choices, Screen } from "./Screen";

/** What each typed answer needs from the phone's keyboard. */
const TYPED: Partial<Record<keyof Details, React.ComponentProps<"input">>> = {
  ownerName: { autoComplete: "name", autoCapitalize: "words", placeholder: "Asha Roy" },
  businessName: { autoComplete: "organization", autoCapitalize: "words", placeholder: "Roy Interiors" },
  city: { autoComplete: "address-level2", autoCapitalize: "words", placeholder: "Kolkata" },
  email: { type: "email", autoComplete: "email", autoCapitalize: "none", placeholder: "asha@example.com" },
  gstin: { autoCapitalize: "characters", maxLength: 15, placeholder: "19ABCDE1234F1Z5" },
};
const TAPPED: Partial<Record<keyof Details, readonly string[]>> = { trade: TRADES, teamSize: TEAM_SIZES };

/** The screen for one question. */
export function QuestionScreen({ id, flow }: { id: QuestionId; flow: RegistrationFlow }) {
  const question = QUESTIONS.find((q) => q.id === id)!;
  if (id === "modules") return <ModulesScreen question={question} flow={flow} />;
  if (id === "prefix") return <AddressScreen question={question} flow={flow} />;
  return <DetailScreen id={id} question={question} flow={flow} />;
}

type Question = (typeof QUESTIONS)[number];

function DetailScreen({ id, question, flow }: { id: keyof Details; question: Question; flow: RegistrationFlow }) {
  const { answers, setDetail, answer, error } = flow, value = answers.details[id];
  const pick = (picked: string) => answer(id, { details: { ...answers.details, [id]: picked } });

  const options = TAPPED[id];
  if (options)
    return (
      <Screen {...question}>
        <Choices options={options.map((o) => ({ id: o, name: o }))} value={value} onPick={pick} />
      </Screen>
    );
  // It goes on with the button, never by itself: with the arrow keys a list says each state it passes.
  if (id === "state")
    return (
      <Screen {...question} onSubmit={() => answer(id)}>
        <select data-field className="od-input" aria-labelledby="ask-title" autoComplete="address-level1" value={value} onChange={(e) => setDetail(id, e.target.value)}>
          <option value="">Choose your state</option>
          {STATES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <ErrorText>{error}</ErrorText>
        <Button block type="submit">
          Continue
        </Button>
      </Screen>
    );
  const optional = id === "gstin";
  return (
    <Screen {...question} onSubmit={() => answer(id)}>
      <AnswerField {...TYPED[id]} good={value.trim() !== "" && problemWith(id, answers) === null} value={value} onChange={(e) => setDetail(id, optional ? e.target.value.toUpperCase().trim() : e.target.value)} />
      <ErrorText>{error}</ErrorText>
      <Button block type="submit">
        {optional && value === "" ? "I do not have one" : "Continue"}
      </Button>
    </Screen>
  );
}

function ModulesScreen({ question, flow }: { question: Question; flow: RegistrationFlow }) {
  const { modules, change, answer, error, setError, missing, sale, catalog: { error: away, reload }, basket: { total } } = flow;
  const flip = (slug: string) => { change({ modules: modules.includes(slug) ? modules.filter((m) => m !== slug) : [...modules, slug] }); setError(null); };
  return (
    <Screen {...question} onSubmit={() => answer("modules", { modules })}>
      {missing ? (
        <p className="od-note" role="status">
          {words.find((m) => m.id === missing)?.name ?? "That module"} is not for sale yet. This is ready today.
        </p>
      ) : null}
      {away ? <ErrorText retry={reload}>{away}</ErrorText> : null}
      {sale ? (
        <div className="od-ask__modules">
          <ModuleButton slug={sale.plan.slug} name={sale.plan.name} monthly={sale.plan.priceInrMonthly} always />
          {sale.addOns.map((a) => (
            <ModuleButton key={a.module} slug={a.module} name={a.name} monthly={a.priceInrMonthly} on={modules.includes(a.module)} onFlip={() => flip(a.module)} />
          ))}
        </div>
      ) : away ? null : (
        <Loading>Loading…</Loading>
      )}
      <ErrorText>{error}</ErrorText>
      <Button block type="submit" disabled={!sale}>
        Continue{total ? `, ${rupees(total)} a month` : ""}
      </Button>
    </Screen>
  );
}

/** One module with its price for each person. The plan is always in, so it cannot be taken out. */
function ModuleButton({ slug, name, monthly, always = false, on = always, onFlip }: { slug: string; name: string; monthly: number; always?: boolean; on?: boolean; onFlip?: () => void }) {
  return (
    <button type="button" aria-pressed={on} disabled={always} onClick={onFlip}>
      <i className="od-ring" aria-hidden="true">
        <Icon name="check" size={18} />
      </i>
      <span>
        <b>{name.split(" · ")[0]}</b>
        {words.find((m) => m.id === slug)?.for}
      </span>
      <strong>
        {rupees(monthly)}
        <small>a month</small>
      </strong>
    </button>
  );
}

function AddressScreen({ question, flow }: { question: Question; flow: RegistrationFlow }) {
  const { prefix, change, answer, error, setError } = flow;
  const check = useAddressCheck(prefix);
  const problem = error ?? (check.state === "bad" || check.state === "failed" ? check.text : null);
  const type = (value: string) => { change({ prefix: value }); setError(null); };
  return (
    <Screen {...question} onSubmit={() => { if (check.state === "ok" && !error) answer("prefix", { prefix }); }}>
      <AnswerField good={check.state === "ok" && !error} after={`.${INSTANCE_DOMAIN}`} aria-describedby="address-status" aria-invalid={check.state === "bad"} autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={ADDRESS_MAX} value={prefix} onChange={(e) => type(e.target.value.toLowerCase().trim())} />
      <p id="address-status" className="od-ask__status" aria-live="polite">
        {problem ? (
          <>
            <span className="od-error">{problem}</span>
            {check.suggestion ? (
              <TextButton strong onClick={() => type(check.suggestion!)}>
                Use {check.suggestion}
              </TextButton>
            ) : null}
          </>
        ) : check.state === "ok" ? (
          <span className="od-ask__good">This address is free</span>
        ) : (
          <span className="od-small">{check.state === "checking" ? "Checking…" : "Letters and numbers, starting with a letter."}</span>
        )}
      </p>
      <Button block type="submit" disabled={check.state !== "ok" || error !== null}>
        Continue
      </Button>
    </Screen>
  );
}
