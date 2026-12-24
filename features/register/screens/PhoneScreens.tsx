import { Button, ErrorText, TextButton } from "@/components/ui";
import { digits, isMobile } from "@/lib/validation";
import type { RegistrationFlow } from "../useRegistration";
import { AnswerField } from "./AnswerField";
import { Screen } from "./Screen";

export function PhoneScreen({ flow }: { flow: RegistrationFlow }) {
  const { answers, change, busy, error, setError, sendCode } = flow;
  return (
    <Screen title="What is your mobile number?" text="We send a code to check it is you. You will sign in with this number." onSubmit={() => void sendCode()}>
      <AnswerField good={isMobile(answers.phone)} before="+91" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={answers.phone} onChange={(e) => { change({ phone: digits(e.target.value) }); setError(null); }} />
      <ErrorText>{error}</ErrorText>
      <Button block type="submit" disabled={busy}>
        {busy ? "Sending…" : "Send code"}
      </Button>
    </Screen>
  );
}

/** The code is checked as soon as its last digit is there. */
export function CodeScreen({ flow }: { flow: RegistrationFlow }) {
  const { answers, code, setCode, codeRight, busy, error, setError, resendIn, sendCode, verify, goBack } = flow;
  return (
    <Screen title="Enter the code" text={`We sent 6 digits to +91 ${answers.phone}.`} onSubmit={() => void verify(code)}>
      <AnswerField good={codeRight} className="od-ask__code" inputMode="numeric" autoComplete="one-time-code" enterKeyHint="done" maxLength={6} value={code} readOnly={busy} onChange={(e) => { const typed = digits(e.target.value); setCode(typed); setError(null); if (typed.length === 6) void verify(typed); }} />
      <ErrorText>{error}</ErrorText>
      <Button block type="submit" disabled={busy || code.length < 6}>
        {codeRight ? "That is right" : busy ? "Checking…" : "Continue"}
      </Button>
      <div className="od-ask__more">
        <TextButton disabled={busy || resendIn > 0} onClick={() => void sendCode()}>
          {resendIn > 0 ? `Send again in ${resendIn}s` : "Send again"}
        </TextButton>
        <TextButton onClick={goBack}>Change the number</TextButton>
      </div>
    </Screen>
  );
}
