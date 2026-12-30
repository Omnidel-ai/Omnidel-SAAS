"use client";

import { Brand } from "@/components/layout/Brand";
import { Icon } from "@/components/ui";
import { isPreview } from "@/config/site";
import { notices } from "@/content/register";
import { Preview } from "./Preview";
import { DoneScreen, HadTrialScreen, NoticeScreen, StartScreen } from "./screens/EndScreens";
import { CodeScreen, PhoneScreen } from "./screens/PhoneScreens";
import { QuestionScreen } from "./screens/QuestionScreen";
import { useRegistration } from "./useRegistration";

/** Sign-up, one question on a screen, from the mobile number to a working instance. */
export function SignUp() {
  const flow = useRegistration();
  const { stage, back, goBack, progress, busy } = flow;
  // A platform from before this answer existed says nothing; then sign-up is open.
  const closed = flow.catalog.catalog?.open === false;
  const mayGoBack = stage !== "phone" && stage !== "done" && stage !== "waiting" && !(stage === "start" && busy);
  return (
    <div className="od-sign">
      <div className="od-sign__main">
        <header className="od-sign__top">
          {mayGoBack ? (
            <button type="button" className="od-sign__back" aria-label="Back" onClick={goBack}>
              <Icon name="back" size={24} />
            </button>
          ) : null}
          <Brand />
        </header>
        <div className="od-sign__bar" role="progressbar" aria-label="Sign-up" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <i style={{ transform: `scaleX(${progress.toFixed(3)})` }} />
        </div>
        <main id="main" key={stage} data-back={back || undefined}>
          {closed && !isPreview ? (
            <NoticeScreen kind="closed" flow={flow} />
          ) : stage === "phone" ? (
            <PhoneScreen flow={flow} />
          ) : stage === "otp" ? (
            <CodeScreen flow={flow} />
          ) : stage === "again" ? (
            <HadTrialScreen flow={flow} />
          ) : stage === "start" ? (
            <StartScreen key={String(busy)} flow={flow} />
          ) : stage === "done" ? (
            <DoneScreen flow={flow} />
          ) : stage === "waiting" ? (
            <NoticeScreen kind="waiting" flow={flow} />
          ) : (
            <QuestionScreen id={stage} flow={flow} />
          )}
          {closed && isPreview && stage === "phone" ? <p className="od-note">{notices.preview}</p> : null}
        </main>
      </div>
      <Preview flow={flow} />
    </div>
  );
}
