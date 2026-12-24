import { Button, ErrorText, Icon, Loading, TextButton } from "@/components/ui";
import { INSTANCE_DOMAIN } from "@/config/site";
import { modules as words } from "@/content/modules";
import { QUESTIONS, STATES, TEAM_SIZES, TRADES } from "@/content/register";
import { rupees } from "@/lib/format";
import { ADDRESS_MAX } from "@/lib/validation";
import type { Billing } from "@/types/catalog";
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
  if (id === "billing") return <BillingScreen question={question} flow={flow} />;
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
  if (id === "state")
    return (
      <Screen {...question} onSubmit={() => answer(id)}>
        <select data-field className="od-input" aria-labelledby="ask-title" autoComplete="address-level1" value={value} onChange={(e) => (e.target.value ? pick(e.target.value) : undefined)}>
          <option value="">Choose your state</option>
          {STATES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <ErrorText>{error}</ErrorText>
        {value ? <Button block type="submit">Continue</Button> : null}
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
  const { modules, change, answer, error, setError, missing, catalog: { catalog, error: away, reload }, basket: { total } } = flow;
  const flip = (slug: string) => { change({ modules: modules.includes(slug) ? modules.filter((m) => m !== slug) : [...modules, slug] }); setError(null); };
  return (
    <Screen {...question} onSubmit={() => answer("modules", { modules })}>
      {missing ? (
        <p className="od-note" role="status">
          {words.find((m) => m.id === missing)?.name ?? "That module"} is not for sale yet. These are ready today.
        </p>
      ) : null}
      {away ? <ErrorText retry={reload}>{away}</ErrorText> : null}
      {catalog ? (
        <div className="od-ask__modules">
          {catalog.plans.map((p) => (
            <button key={p.slug} type="button" aria-pressed={modules.includes(p.slug)} onClick={() => flip(p.slug)}>
              <i className="od-ring" aria-hidden="true">
                <Icon name="check" size={18} />
              </i>
              <span>
                <b>{p.name}</b>
                {words.find((m) => m.id === p.slug)?.for}
              </span>
              <strong>
                {rupees(p.priceInrMonthly)}
                <small>a month</small>
              </strong>
            </button>
          ))}
        </div>
      ) : away ? null : (
        <Loading>Loading…</Loading>
      )}
      <ErrorText>{error}</ErrorText>
      <Button block type="submit" disabled={!catalog}>
        Continue{total ? `, ${rupees(total.monthly)} a month` : ""}
      </Button>
    </Screen>
  );
}

function BillingScreen({ question, flow }: { question: Question; flow: RegistrationFlow }) {
  const { answers, answer, catalog: { catalog }, basket: { total } } = flow;
  const monthly = total?.monthly ?? 0, percent = catalog?.yearlyDiscountPercent ?? 0, year = Math.round(monthly * 12 * (100 - percent)) / 100;
  return (
    <Screen {...question}>
      <Choices
        options={[
          { id: "monthly", name: "Every month", about: `${rupees(monthly)} a month` },
          { id: "yearly", name: `Once a year, save ${percent}%`, about: `${rupees(year)} a year, ${rupees(Math.round((year / 12) * 100) / 100)} a month` },
        ]}
        value={answers.billing}
        onPick={(id) => answer("billing", { billing: id as Billing })}
      />
    </Screen>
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
